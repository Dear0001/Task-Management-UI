# BugZapper UI — Feature Overview

## Project Overview
BugZapper is a web application for managing companies, projects, tasks, bug reports, recruitment posts, and user workflows. It provides authenticated user experiences, company collaboration, task tracking, feedback history, and notification support.

## Technology Stack
- Next.js 14
- React 18
- Tailwind CSS
- Redux Toolkit
- NextAuth.js
- React Hook Form + Zod
- SWR
- React Toastify
- Socket.io client
- OneSignal
- Date-fns
- React Calendar

## Core Capabilities
### Authentication & User Flow
- Local login and registration
- Google login
- Email verification flow after registration
- Forgot password and reset password
- Session-aware layout and auth-protected workspace routing

### User Profile & Settings
- User detail page
- Profile editing
- Avatar upload
- Personal information update
- Password change flow
- Work experience management

### Dashboard
- Summary cards for:
  - companies involved
  - projects involved
  - tasks involved
  - bug reports
- Company list table
- Recent project and task summaries

### News Feed
- Public feed of posts
- Recruitment posts listing
- Public phase updates
- Sidebar panels with top companies and latest recruitment posts

### Company Management
- Create a company
- Join a company by invite code
- Search companies
- View company details
- Invite and manage members
- Role-based controls for admins and project managers
- Create projects and recruitment forms within a company
- Edit company information

### Workspace Management
- Task management section
- Report management section
- Application listing and filtering
- Pagination for application results
- Task and report detail support

### Feedback & History
- Feedback history page
- Detailed history cards
- View past feedback and history entries

### Notifications
- Navbar notification menu
- Unread notification badge
- Periodic refresh of notification data

## Navigation Structure
- `/auth/login`
- `/auth/register`
- `/auth/verify`
- `/auth/forgotPassword`
- `/auth/newPassword`
- `/newfeed`
- `/dashboard`
- `/company`
- `/company/company-detail/[companyId]`
- `/task`
- `/report`
- `/application`
- `/history`
- `/setting`
- `/userprofile`
- `/userprofile/[userId]`

## Main UI Components
- `AppShell.jsx` — application shell with sidebar and navbar
- `Navbar.jsx` — top navbar with user and notification menus
- `Sidebar.jsx` — main workspace navigation and company links
- `CreateCompany.jsx` — company creation UI
- `JoinCompanyByCode.jsx` — join company via code
- `CreateProject.jsx` — project creation
- `CreateRecruitmentForm.jsx` — recruitment form creation
- `CreateTask.jsx` — task creation
- `EditCompany.jsx` — edit company details
- `TaskCard.jsx` — task display card
- `ReportForm.jsx` — bug report submission
- `NotificationComponent.jsx` — notification list
- `CompanyCard.jsx` — company card preview

## Service & API Organization
- `Dashboard.service.js`
- `CompanyService.js`
- `project.service.js`
- `phase.service.js`
- `Task.Service.js`
- `Notification.service.js`
- `historyService.js`
- `newfeed.service.js`
- `apply.service.js`
- `User.service.js`

## Role-Based Access
- Company admin role
- Project manager role
- Member role
- Conditional UI actions based on role
- Role helpers used in `src/utils/roleUtils`

## Layout and Routing
- Global layout in `src/app/layout.js`
- Auth provider and store initialization
- Auth-enabled workspace layout in `src/app/(workspace)/layout.js`
- App shell layout with fixed sidebar and navbar

## Notes
- The app combines server and client components for route pages and data fetching.
- The sidebar navigation includes direct pages plus a dynamic "My Company" expandable menu.
- Notifications and user info are loaded via SWR for timely updates.

This document captures the main features and structure of the BugZapper UI application. If you want, I can also add a `CONTRIBUTING.md` or a more detailed architecture diagram next.