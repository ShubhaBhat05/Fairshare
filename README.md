# Fairshare
### Automated Expense Splitter and Group Bill Settlement Web Tool

**Fairshare** is a full-stack web application that simplifies shared expense management among groups. It enables users to create groups, record expenses, split bills, track balances, manage repayments and view expense summaries through a centralized platform.

## Overview

Managing shared expenses among friends, roommates, travel groups or students often involves manually calculating contributions, tracking debts and coordinating repayments. Fairshare streamlines this process through automated expense splitting, balance tracking, settlement suggestions and expense management.

The platform supports registered users and guest participants, multiple splitting methods, payment tracking, notifications, financial reports and an AI-powered expense assistant.

## Features

- **User Authentication:** Secure registration, login and profile management.
- **Group Management:** Create groups, manage members, invite users and add guest participants.
- **Expense Management:** Add, edit, delete and view shared expenses with descriptions, categories and dates.
- **Flexible Expense Splitting:** Divide expenses equally, by custom amounts or by percentage.
- **Balance Tracking:** Calculate individual contributions, outstanding amounts and receivable balances.
- **Settlement Optimization:** Generate simplified repayment suggestions to reduce the number of transactions.
- **Payment Tracking:** Report payments, support partial repayments, confirm payments and handle disputes.
- **Notifications:** Receive group invitations, expense updates, settlement notifications and payment confirmations.
- **AI Expense Assistant:** Ask natural-language questions about expenses, group spending, balances and settlements.
- **Expense Analytics:** View spending summaries, category breakdowns, member-wise expenses and monthly trends.
- **PDF Reports:** Generate downloadable group expense and settlement reports.
- **Group Administration:** Manage group members, invitations, guest participants and group settings.
- **Admin Dashboard:** Provide platform-level user management and administrative monitoring.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| UI & Styling | Tailwind CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Database Migrations | Alembic |
| Authentication | JWT |
| Real-Time Communication | WebSockets |
| Charts & Analytics | Recharts |
| AI Integration | LLM API |
| Version Control | Git, GitHub |

## System Architecture

Fairshare follows a client-server architecture consisting of three primary layers:

- **Frontend:** Provides the user interface, application navigation, forms, dashboards, expense views and interactive features.
- **Backend:** Handles authentication, business logic, APIs, expense calculations, settlements, notifications and AI integration.
- **Database:** Stores users, groups, memberships, expenses, splits, settlements, notifications and related records.

```mermaid
flowchart TD
    A[React Frontend] --> B[FastAPI Backend]
    B --> C[(PostgreSQL)]
    B --> D[Expense and Balance Engine]
    B --> E[Settlement Engine]
    B --> F[Notification Services]
    B --> G[AI Expense Assistant]
```

## Core Modules

| Module | Description |
|---|---|
| Authentication | User registration, login and access control |
| Groups | Group creation, membership and invitations |
| Expenses | Expense recording, editing and history |
| Splitting | Equal, custom and percentage-based splits |
| Balances | Individual debts, receivables and net balances |
| Settlements | Repayment suggestions, payment reporting and confirmation |
| Notifications | In-app and email notifications |
| AI Assistant | Conversational expense and balance assistance |
| Analytics | Spending trends and financial summaries |
| Reports | Expense and settlement report generation |
| Administration | Group and platform management |

## Expense Splitting & Settlement

Fairshare supports three expense distribution methods:

- **Equal Split:** Divides expenses equally among selected participants.
- **Custom Split:** Allows participants to be assigned specific amounts.
- **Percentage Split:** Distributes expenses according to specified percentages.

The balance engine calculates how much each participant has paid and owes. The settlement engine uses these balances to generate optimized repayment suggestions.

Payments are recorded within the application after users make repayments externally. Payment reports can be partially confirmed, fully confirmed or disputed. Only confirmed settlements update the final financial balances.

## AI Expense Assistant

The AI Expense Assistant enables users to interact with their financial information through natural-language queries.

Users can ask questions about:

- Group and individual expenses.
- Monthly spending.
- Expense categories.
- Outstanding balances.
- Members who owe or are owed money.
- Pending and confirmed settlements.
- Expense summaries.

The assistant retrieves authorized information through the backend and provides conversational explanations. It does not directly modify expenses, confirm payments or execute financial transactions.

## Database Design

Fairshare uses PostgreSQL to maintain relational and consistent financial data.

The primary entities include:

- Users
- Groups
- Group Participants
- Invitations
- Expenses
- Expense Payers
- Expense Splits
- Settlements
- Settlement Payments
- Notifications
- Activity Records

The database supports registered users and guest participants through a unified participant structure, ensuring consistent expense and settlement calculations.

Financial amounts are stored using appropriate decimal data types to maintain calculation accuracy.

## Security

- Secure authentication and authorization.
- Password hashing.
- Protected API endpoints.
- Group-based access control.
- Server-side data validation.
- Financial calculation integrity.
- Secure payment confirmation workflows.
- Controlled access to AI-retrieved financial data.
- Protection against unauthorized expense and settlement modifications.

## Application Workflow

1. Users register or sign in.
2. Users create groups and invite members.
3. Members accept invitations or are added as guests.
4. Group members record shared expenses.
5. Expenses are divided using the selected splitting method.
6. Balances are calculated automatically.
7. Settlement suggestions are generated.
8. Users report repayments made externally.
9. Receivers confirm or dispute reported payments.
10. Updated balances, notifications and reports are available to group members.

## Project Structure

```text
Fairshare/
├── frontend/
│   └── React application
├── backend/
│   └── FastAPI application
├── database/
│   └── Database design and migrations
├── docs/
│   └── Project documentation
└── README.md
```

## Deployment

Fairshare is designed to be deployed as a web application with independently hosted frontend, backend API and PostgreSQL database services.

The deployment architecture supports secure API communication, environment-based configuration, HTTPS and scalable application services.

## Project Information

| | |
|---|---|
| Project Name | Fairshare |
| Project Title | Automated Expense Splitter and Group Bill Settlement Web Tool |
| Project Type | Full-Stack Web Application |
| Domain | Expense Management |
| Frontend | React and TypeScript |
| Backend | FastAPI |
| Database | PostgreSQL |
| AI Feature | AI Expense Assistant |

---

<p align="center">
  <b>Fairshare — Smart Bill Settlement & Expense Engine.</b>
</p>
