---
title: PopKey Digital Locker System - Project Documentation
author: Development Team
date: April 2026
---

# PopKey Digital Locker Management System
**Technical Project Documentation & Architecture Guide**

## 1. Project Overview
PopKey is a premium, secure, and intuitive digital locker management ecosystem designed to service major Malls, Hotels, and Corporate Offices. The platform provides seamless reservation handling for users and comprehensive CRUD grid controls for high-level Administrators.

The application leverages a decoupled architecture utilizing a structural React.js frontend tied defensively to a secure RESTful backend API infrastructure.

---

## 2. Core Features & Capabilities

### 2.1 Role-Based Access Control (RBAC)
- **User Scope**: Standard clients can view available lockers, calculate duration rules, and book smart locker storage.
- **Admin Scope**: Global visibility. Administrators can forcibly create, mutate, disable, or delete lockers within the core grid.
- **Hardened Interception**: Implemented an automated JWT (JSON Web Token) refresh protocol. If an active session token expires, a global background `fetchWithAuth` interceptor seamlessly triggers `/api/auth/refresh/` and re-executes the queued payload without interrupting the user UI.

### 2.2 Global Locker Inventory (CRUD)
- **Create**: Administrators dynamically deploy new modular locker nodes directly to the database.
- **Read**: Live rendering matrix polling `/api/lockers/` to display active versus reserved capacities.
- **Update**: Modal wrappers allowing strict modifications (disabling hardware nodes conditionally).
- **Delete**: Safe-lock destructive endpoints to permanently wipe lockers from existence.

### 2.3 Comprehensive Reservation Engine
- **Active Booking Logic**: Users assign start/stop chronologies that map heavily to daily operational costs.
- **Deep Inspection**: Clicking an active reservation probes `/api/reservations/{id}/` to decode exactly who, where, and when the hardware is structurally bound.
- **Force Release Model**: Active "Release" functionality bypassing standard decay bounds, cleanly terminating reservations (`PUT /api/reservations/{id}/release/`) with graceful UI re-rendering.

### 2.4 High-End UI/UX Ecosystem
- **Glassmorphism Design**: Deep translucent layered aesthetic applied globally across modular components.
- **Branding**: Immersive "PopKey Red" design arrays mapped dynamically across interactive elements and hover animations.
- **Deep Modal Navigation**: Developed the "About Us" global tree natively scaling over 75+ uniquely fetched dynamic images outlining specific operational zones for Malls, Hotels, and Offices.

---

## 3. Technical Architecture

### 3.1 Frontend Stack
- **Library**: `React.js`
- **Styling**: Vanilla CSS (Modular `.css` assignments, grid variables, no generic tailwind overhead).
- **State Management**: Asynchronous nested callbacks tying DOM elements strictly to endpoint responses.
- **Proxy**: Dev server runs on typical Vite/CRA structures proxying `/api` queries to bypass CORS limitations locally.

### 3.2 Backend API Mapping
*All secured endpoints heavily utilize `Authorization: Bearer <token>` passing via global API wrappers.*

| Endpoint | Method | Component Bound | Action |
| --- | --- | --- | --- |
| `/api/auth/login/` | POST | Login.jsx | Authenticate and retrieve JWT payload |
| `/api/auth/register/` | POST | Register.jsx | Seed new users/administrators |
| `/api/auth/refresh/` | POST | api.js | Automated token expiry renewal swap |
| `/api/lockers/` | GET | Home.jsx | Fetch massive locker inventory arrays |
| `/api/lockers/` | POST | Home.jsx | Append new locker to tracking |
| `/api/lockers/{id}/` | PUT | Home.jsx | Mutate existing locker states |
| `/api/lockers/{id}/` | DELETE | Home.jsx | Purge locker from network |
| `/api/reservations/` | POST | Home.jsx | Assign user to hardware duration |
| `/api/reservations/{id}/` | GET | Home.jsx | Pull detailed assignment receipt |
| `/api/reservations/{id}/release/` | PUT | Home.jsx | Force unbind reservation immediately |

---

## 4. Security & Error Handling
- **Defensive Parsing**: Global DOM protection guarding JSON parsers against volatile HTML fallbacks (404/500 screens).
- **Sanitized Exits**: Forced token purging routing dead sessions gracefully back to the login overlay.
- **Graceful Failure**: All non-200 OK responses elegantly decompose into localized screen toasts (snackbars) alerting users rather than breaking logical threads.
