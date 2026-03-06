# My Personal Vault

A comprehensive full-stack web application for managing personal information, financial documents, and identity proofs. Built with Next.js on the frontend, Golang on the backend, and MongoDB for data persistence.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Security Considerations](#security-considerations)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

My Personal Vault provides a secure and centralized platform for users to store, manage, and generate reports of their personal and financial information. The application supports role-based access control with separate views for regular users and administrators.

## ✨ Features

### User Features
- **Authentication & Authorization**
  - User registration and secure login
  - JWT-based authentication
  - **Multi-Factor Authentication (MFA):** A 6-digit OTP is emailed to the user after login or registration; the user must verify it to complete authentication (OTP expires in 5 minutes)
  - 15-minute idle timeout with auto-logout
  
- **Personal Information Management**
  - Profile management (name, contact details, address)
  - Date of birth and demographic information
  
- **Financial & Identity Document Management**
  - PAN (Permanent Account Number)
  - Aadhaar
  - PRAN (Pension Account Number)
  - Bank accounts (multiple accounts support)
  - Mutual funds
  - Passports
  - IRCTC credentials
  - Email accounts
  - Miscellaneous records

- **Reporting**
  - Export personal details to Word documents (landscape orientation)
  - Comprehensive report generation

### Admin Features
- View all registered users
- Admin dashboard for user management
- User activity monitoring

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 16.1.1 (App Router)
- **UI Library:** React 19.2.3
- **State Management:** Redux Toolkit 2.11.2
- **Data Fetching:** TanStack React Query 5.90.16
- **HTTP Client:** Axios 1.13.2
- **Document Generation:** docx 9.5.1 (landscape orientation)
- **File Save:** file-saver 2.0.5
- **Sanitization:** DOMPurify 3.3.1
- **Icons:** FontAwesome 7.1.0
- **Email (MFA):** Nodemailer
- **Styling:** CSS Modules
- **Compiler:** React Compiler (Babel plugin 1.0.0)
- **PWA:** Web App Manifest with app icons

### Backend
- **Language:** Golang
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)

### Development Tools
- **Linting:** ESLint 9 with Next.js config
- **Package Manager:** npm

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
- **npm** or **yarn** or **pnpm**
- **Golang** (v1.20 or higher) - for backend
- **MongoDB** (v5.0 or higher)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/paachary/personal-vault-frontend.git
cd personal-vault-frontend
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Setup Backend

Refer to the backend repository documentation for Golang server setup instructions.

### 4. Setup MongoDB

1. Install and start MongoDB service
2. Create a database for the application
3. Configure connection string in backend

## ⚙️ Configuration

### Frontend Configuration

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_BACKEND_SERVER_NAME=localhost
NEXT_PUBLIC_BACKEND_SERVER_PORT=8080
```

**Note:** Environment variables for the backend connection should be set in `.env.local`. The `next.config.mjs` file contains Next.js configuration (React Compiler is enabled).

### Backend Configuration

Configure the following in your Golang backend:

Create a `.env` file in the project root with the following variables:

```env
# MongoDB connection
MONGO_DB_HOST=localhost
MONGO_DB_PORT=27017
MONGO_DB_NAME=your_database_name
MONGO_COLLECTION_NAME=your_collection_name
MONGO_MFA_COLLECTION_NAME=another-collection-name

# JWT secret key
ACCESS_TOKEN_SECRET=your_jwt_secret_key

# AES-256-GCM encryption key (must be a 64-character hex string representing 32 bytes)
CREDENTIAL_ENCRYPTION_KEY=your_64_char_hex_key
```

> **Note:** You can generate a valid `CREDENTIAL_ENCRYPTION_KEY` with:
> ```bash
> openssl rand -hex 32
> ```

### Email (MFA) Configuration

Multi-Factor Authentication (MFA) requires an email service. Add the following variables to your `.env.local`:

```env
# Email server settings (e.g., SMTP)
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your_email@example.com
EMAIL_PASSWORD=your_email_password
EMAIL_FROM_NAME=My Personal Vault
EMAIL_FROM=your_email@example.com
```

## 🏃 Running the Application

### Development Mode

1. **Start MongoDB:**
```bash
mongod
```

2. **Start Backend Server:**
```bash
cd backend
go run main.go
```

3. **Start Frontend Development Server:**
```bash
npm run dev
```

The application will be available at `http://localhost:3006`

### Production Build

```bash
# Build the application
npm run build

# Start production server
npm start
```

The production server will be available at `http://localhost:3007`

### Available Scripts

- `npm run dev` - Start development server on port 3006
- `npm run build` - Create production build
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
personal-vault-frontend/
├── app/                      # Next.js App Router
│   ├── layout.js            # Root layout with providers & viewport config
│   ├── page.js              # Home/Dashboard page
│   ├── manifest.json        # PWA Web App Manifest
│   ├── apple-icon.png       # Apple touch icon
│   ├── login/               # Login page
│   ├── register/            # Registration page
│   ├── verify-mfa/          # MFA/OTP verification page
│   ├── personal-details/    # User dashboard
│   ├── reports/             # User reports
│   ├── admin/               # Admin pages
│   ├── user/                # User profile & password pages
│   └── reports-admin/       # Admin reports
│
├── components/              # Reusable React components
│   ├── auth/               # Authentication components
│   ├── common/             # Common UI components
│   │   ├── accordion/      # Accordion component
│   │   ├── button/         # Button components
│   │   ├── card/           # Card layouts
│   │   ├── container/      # Layout containers
│   │   ├── form/           # Form components
│   │   ├── grid/           # Grid layouts
│   │   ├── input/          # Input components
│   │   └── modal/          # Modal dialogs
│   ├── data-fetching.js/   # Data fetching wrapper components (directory named with .js extension)
│   │   ├── page.js         # Personal details fetcher (regular users)
│   │   └── all-users-data.js # All-users fetcher (admin)
│   ├── error/              # Error page components
│   ├── header/             # Navigation headers
│   ├── layout/             # Layout components (carousel, table, etc.)
│   ├── navigation/         # Navigation components
│   ├── personal-details/   # Personal details section components
│   │   ├── IRCTC/          # IRCTC credentials UI
│   │   ├── aadhaar/        # Aadhaar UI
│   │   ├── banks/          # Bank accounts UI
│   │   ├── emails/         # Email accounts UI
│   │   ├── misc/           # Miscellaneous records UI
│   │   ├── mutual-funds/   # Mutual funds UI
│   │   ├── pan/            # PAN card UI
│   │   ├── passports/      # Passports UI
│   │   ├── pran/           # PRAN UI
│   │   └── users/          # User info UI
│   ├── providers/          # Redux & React Query providers
│   ├── report/             # Report generation components
│   ├── timeout/            # Idle timeout handler
│   └── user/               # User-related components
│
├── hooks/                   # Custom React hooks
│   ├── hooks.js            # Redux hooks
│   ├── useComponentMap.js  # Component mapping hook
│   ├── useDataComponent.js # Data component hook
│   ├── useEntityMutation.js # Generic mutation hook
│   ├── useMutliDetails.js  # Multi-detail fetch hook
│   ├── usePKDetails.js     # Primary-key detail hook
│   ├── usePersonalDetailsData.js # Personal details fetch hook
│   ├── useReportsData.js   # Reports data hook
│   └── useUserData.js      # User data hook
│
├── lib/                     # Server actions & utilities
│   ├── Api.js              # Axios API client
│   ├── actions.js          # Generic server actions
│   ├── actions/            # Entity-specific actions
│   │   ├── user.js         # User operations (login, register, MFA trigger)
│   │   ├── mfa.js          # MFA code verification
│   │   ├── banks.js        # Bank CRUD
│   │   ├── pan.js          # PAN operations
│   │   ├── aadhaar.js      # Aadhaar operations
│   │   ├── emails.js       # Email operations
│   │   ├── irctc.js        # IRCTC operations
│   │   ├── misc.js         # Misc operations
│   │   ├── mutual-funds.js # Mutual fund operations
│   │   ├── passports.js    # Passport operations
│   │   ├── personal-details.js # Personal details operations
│   │   └── pran.js         # PRAN operations
│   ├── email/              # Email utilities
│   │   └── mfa-utils.js    # Nodemailer-based MFA email sender
│   ├── export-to-word.js   # Word document generation (landscape)
│   └── queryClient.js      # React Query configuration
│
├── store/                   # Redux store
│   ├── index.js            # Store configuration
│   ├── auth.js             # Authentication state
│   ├── details.js          # Personal details state
│   └── common.js           # Common UI state
│
├── util/                    # Utility functions
│   ├── schema.js           # Data schema definitions
│   ├── sort-data.js        # Array/object sorting utilities
│   ├── sorting-rules.js    # Per-entity sorting rules
│   ├── util.js             # General utilities
│   ├── validate-date.js    # Date validation
│   ├── validate-email.js   # Email validation
│   ├── validate-inputs.js  # Input validation
│   ├── validate-object.js  # Object utilities
│   ├── validate-password.js # Password validation
│   ├── validate-text.js    # Text validation & transformation
│   └── validate-userid.js  # User ID validation
│
├── public/                  # Static assets (favicon, PWA icons, images)
├── .gitignore              # Git ignore rules
├── eslint.config.mjs       # ESLint configuration
├── jsconfig.json           # JavaScript configuration
├── next.config.mjs         # Next.js configuration
├── package.json            # Dependencies & scripts
└── README.md               # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /login` - User login (triggers MFA OTP email)
- `POST /register-user` - User registration (triggers MFA OTP email)
- `POST /request-mfa` - Request a new MFA/OTP code
- `POST /verify-mfa` - Verify the submitted MFA/OTP code

### User Operations
- `GET /` - Get personal details (requires authentication)
- `GET /all-users` - Get all users (admin only)
- `PUT /user-details` - Update user details
- `PUT /user-password` - Update user password

### Entity Management
- `POST /{entity}` - Create new entity record
- `PUT /{entity}` - Update entity record
- `DELETE /{entity}` - Delete entity record

**Entities:** `pan`, `aadhaar`, `pran`, `banks`, `emails`, `mutual-funds`, `passports`, `irctc`, `misc`

## 🔒 Security Considerations

### Current Implementation
- JWT-based authentication
- Bearer token authorization
- **Multi-Factor Authentication (MFA):** 6-digit OTP sent via email on every login and registration; expires after 5 minutes
- Password length validation (8-20 characters)
- Idle timeout (15 minutes)
- Input sanitization

## 📄 License

This project is private and proprietary. All rights reserved.

## 👥 Authors

- **Paachary** - [GitHub Profile](https://github.com/paachary)

## 📧 Support

For support, please open an issue in the GitHub repository or contact the maintainers.

---

**Note:** This is a personal project for managing sensitive information. Ensure proper security measures are implemented before deploying to production.
