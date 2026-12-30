# Jodoh Together

**Two people, one wedding plan.** A mobile wedding-planning application for Malaysian couples and wedding vendors.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-111827?style=flat&logo=expo)
![Firebase](https://img.shields.io/badge/Firebase-Realtime_Database-FFCA28?style=flat&logo=firebase)

**Developer:** Irfan Raziq · Final-year project, Universiti Teknologi MARA (UiTM) · 2026

This is a portfolio showcase. A separate release-development project is being prepared; the app has not been published to app stores.

## The problem

Wedding planning is often spread across chat messages, spreadsheets and vendor enquiries. Couples need one source of truth for tasks, spending and dates, while vendors need a way to manage booking requests without treating an unconfirmed enquiry as a reservation.

## Interface

### Personalized Home experiences

<p align="center">
<img src="images/linked-couple-home.png" width="235" alt="Linked couple Home with shared wedding countdown and animated bride and groom">
<img src="images/bridal-home.png" width="235" alt="Bride's animated Home preview">
<img src="images/groom-home.png" width="235" alt="Solo groom Hafiz Home with animated flower market">
</p>
<p align="center">Linked partners · Solo bride · Solo groom</p>

### Shared wedding planning

<p align="center">
<img src="images/checklist.png" width="235" alt="Shared wedding checklist">
<img src="images/budget.png" width="235" alt="Shared budget and payments">
<img src="images/calendar.png" width="235" alt="Wedding calendar and upcoming task">
</p>
<p align="center">Shared tasks · Budget tracking · Wedding calendar</p>

### Vendor marketplace and business dashboard

<p align="center">
<img src="images/vendor-browse-with-photos.png" width="235" alt="Couple vendor search with cover photos, filters, package prices and budget-fit indicators">
<img src="images/vendor-home.png" width="235" alt="Vendor home with published listing, active packages and incoming booking request">
</p>
<p align="center">Couple-side vendor search · Vendor-side business Home</p>

All eight screenshots were captured directly from the native Android app running on a Medium Phone emulator (1080 × 2400). The local test environment uses fictional accounts, vendors, invite codes and wedding data.


## What I built

- **Partner collaboration:** link accounts to one wedding plan, assign tasks and share progress.
- **Wedding budgeting:** category allocations, expense tracking, payment review and vendor price estimates based on guest count.
- **Scheduling:** shared calendar with event, task and payment dates.
- **Vendor workflows:** browse and shortlist listings, request a booking, hold a slot and confirm or decline a request.
- **Personalized UX:** original animated Home scenes, interactive walkthroughs and reduced-motion considerations.

## Architecture

~~~mermaid
flowchart LR
  A["Couple mobile app<br/>React Native / Expo"] --> C["Firebase Authentication"]
  B["Vendor mobile interface"] --> C
  A --> D["Firebase Realtime Database"]
  B --> D
  C -. "Authenticated identity" .-> D
  A --> E["Booking / notification services"]
  B --> E
  E --> D
  D --> F["Shared checklist, calendar<br/>and budget"]
~~~

The future publication version has separate Firebase and Expo projects. Infrastructure identifiers, private configuration and backend implementation are omitted from this showcase.

### Booking lifecycle

1. A couple submits a request. It does not create a confirmed expense.
2. The vendor reviews availability and may hold a date provisionally.
3. On confirmation, the booking becomes a calendar entry and a matching budget expense.
4. Synchronization and reload checks verify that the confirmed booking is not duplicated.

## Selected implementation: vendor price estimation

[examples/vendorPricing.ts](examples/vendorPricing.ts) is a framework-independent excerpt from the project. It converts per-person and per-table rates into estimates, respects minimum guest/table requirements, and returns an unknown price instead of inventing a total when necessary information is missing.

For example, RM25 per guest × 200 guests = RM5,000. A per-table price cannot be estimated without table capacity.

Run the included focused tests with Node.js 22.14+:

    node --experimental-strip-types --test tests/vendor-pricing.test.mjs

## Verification

The completed FYP functionality checklist covered 39 Android emulator scenarios across couple, vendor and shared booking flows. The final checklist run reported all 39 passed. The publication project's later isolation pass verified 33 focused tests, TypeScript compilation, local web UI, and Android/iOS JavaScript bundles. These are development checks, not production availability or real-world user metrics.

**Status:** Selected code and screenshots only; the full FYP and active release repositories remain private.
