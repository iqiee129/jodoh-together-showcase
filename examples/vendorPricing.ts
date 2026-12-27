export type PricingUnit = "package" | "per_person" | "per_table" | "per_hour" | "unknown";

export type BookingPrice = {
    minPrice: number | null;
    maxPrice: number | null;
    priceUnit: PricingUnit;
    tableCapacity: number | null;
    minimumGuests: number | null;
    minimumTables: number | null;
};

const normalized = (value: string) => value.replace(/\s+/g, " ").trim().toLowerCase();

// Quotes must be present in this vendor's extracted source, not another vendor's page.
export function isGroundedQuote(quote: unknown, source: string): quote is string {
    return typeof quote === "string" && normalized(quote).length >= 8 &&
        normalized(source).includes(normalized(quote));
}

export function hasUnitEvidence(unit: PricingUnit, quote: unknown, source: string): boolean {
    if (!isGroundedQuote(quote, source)) return false;
    const text = normalized(quote);
    switch (unit) {
        case "per_table": return /(?:per|one|each|a) table|\/\s*table/.test(text);
        case "per_person": return /per (?:person|pax|guest|head)|\/\s*(?:pax|person)|seorang/.test(text);
        case "per_hour": return /per hour|\/\s*hour|sejam/.test(text);
        // The word "package" and a number alone do not establish a whole-booking price.
        case "package": return !/per (?:table|person|pax|guest|head|hour)|(?:one|each|a) table|\/\s*(?:table|pax|person|hour)/.test(text) && /(?:total|fixed|flat|whole|entire|all.inclusive)\s+(?:booking\s+|wedding\s+)?(?:package\s+)?(?:price|cost|rate)|(?:price|cost)\s+(?:for|of)\s+(?:the\s+)?(?:whole|entire)\s+(?:package|event|booking)/.test(text);
        default: return false;
    }
}

export function getBookingQuantities(price: BookingPrice, guests: number | null) {
    const validGuests = guests !== null && Number.isFinite(guests) && guests > 0;
    const billableGuests = validGuests ? Math.max(Math.ceil(guests), price.minimumGuests ?? 0) : null;
    const tables = billableGuests !== null && price.tableCapacity !== null && price.tableCapacity > 0
        ? Math.max(Math.ceil(billableGuests / price.tableCapacity), price.minimumTables ?? 0)
        : null;
    return { billableGuests, tables };
}

export function calculateBookingPrice(price: BookingPrice, guests: number | null) {
    const { billableGuests, tables } = getBookingQuantities(price, guests);
    let quantity: number | null = null;
    if (price.priceUnit === "per_person") {
        // A minimum table count cannot be converted to guests without table capacity.
        quantity = price.minimumTables !== null && price.tableCapacity === null ? null : billableGuests;
        if (quantity !== null && price.minimumTables !== null && price.tableCapacity !== null) {
            quantity = Math.max(quantity, price.minimumTables * price.tableCapacity);
        }
    } else if (price.priceUnit === "per_table") {
        quantity = tables;
    } else if (price.priceUnit === "package") {
        // Fixed packages with per-table minimums or unmet guest minimums need clarification.
        quantity = price.minimumTables !== null ||
            (price.minimumGuests !== null && (!guests || guests < price.minimumGuests)) ? null : 1;
    }
    const cost = (value: number | null) => {
        if (quantity === null || value === null || !Number.isFinite(value) || value <= 0) return null;
        const total = value * quantity;
        return Number.isFinite(total) ? Math.round(total * 100) / 100 : null;
    };
    return { min: cost(price.minPrice), max: cost(price.maxPrice) };
}
