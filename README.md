# Startup Benefits Platform

A full-stack platform for startup founders to discover and claim exclusive SaaS deals.

## Tech Stack

### Frontend
-   **Framework:** Next.js 14 (App Router)
-   **Styling:** Tailwind CSS
-   **Animations:** Framer Motion
-   **Language:** TypeScript
-   **Icons:** Lucide React

### Backend
-   **Runtime:** Node.js
-   **Framework:** Express.js
-   **Database:** MongoDB + Mongoose
-   **Auth:** JWT (JSON Web Tokens)

## Project Structure

```bash
/
├── Client/         # Next.js Frontend
│   ├── app/        # App Router pages (Home, Deals, Dashboard, Auth)
│   ├── components/ # Reusable UI components (Navbar, DealCard, Button)
│   └── lib/        # Utilities
│
└── Server/         # Express Backend
    ├── models/     # Mongoose Models (User, Deal)
    ├── routes/     # API Routes (Auth, Deals)
    └── config/     # DB Setup
```

## Features

1.  **Landing Page:** Premium design with reliable animations.
2.  **Authentication:** Secure Login & Registration flows.
3.  **Deals Listing:** Filterable list of deals with locked/unlocked states.
4.  **Deal Details:** In-depth view of deal terms and conditions.
5.  **User Dashboard:** Track claimed deals and user profile.

## Setup Instructions

1.  **Backend:**
    ```bash
    cd Server
    npm install
    npm run seed # Import initial data
    npm run dev  # Start server on port 5000
    ```

2.  **Frontend:**
    ```bash
    cd Client
    npm install
    npm run dev  # Start client on port 3000
    ```

## End-to-End Flow

1.  **Visitor** lands on the homepage and sees the value proposition.
2.  **Visitor** browses deals but sees restricted deals are "Locked".
3.  **Visitor** registers for an account. **Note:** New accounts are "Unverified" by default.
4.  **User** logs in. They can see their Verification Status in the Dashboard.
5.  **User** claims a public deal.
    *   *Constraint Check:* If user attempts to claim a **Locked** deal without verification, the request is denied (403 Forbidden).
6.  **User** is redirected to Dashboard where the claim is recorded.
7.  **User** copies the discount code and redeems it on the partner site.

## Notes & Limitations

-   **Verification Logic:** To strictly meet the assignment constraint *"Unverified users must not be able to claim locked deals"*, all new users default to `isVerified: false`.
    -   In a production app, this would be set to `true` via email link.
    -   For this assignment, you can manually toggle this in MongoDB or use the provided seed data which resets it.
-   **Security:** JWTs are stored in `localStorage` for this assignment iteration.
-   **Animations:** Uses Framer Motion for high-quality transitions.

## Future Improvements

-   Implement real Email Service (SendGrid/Resend) for OTP verification.
-   Add "Admin" role to manage deals via UI (Partially implemented: Add Deal page exists).
"# startup-benefits-platform" 
