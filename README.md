# CampusPulse – Smart Campus Issue Resolution System

**Report. Track. Resolve.**

CampusPulse is a system that manages campus issues and is built with the MERN stack. CampusPulse was created to help students report problems on campus and to allow administrators to manage and resolve these problems easily.

Students frequently encounter problems like Wi‑Fi signals, broken classroom equipment, leaking water pipes and other infrastructure faults. Reporting these problems and finding out whether anyone is working on them can be hard.

CampusPulse gathers the process into a single platform. Students can report problems, see issues logged by others and monitor the status of their reports. Administrators can view all reported problems, manage them and update their status as they get solved.

## Why I Built CampusPulse

I wanted to build something that solves a problem that students truly face in their college life.

Than depending on informal chats or handwritten complaints, CampusPulse offers a shared platform where every reported issue can be recorded and tracked.

The goal is simple: to make campus maintenance more organized and to give students visibility into the problems they report.

## Features

### Student Portal

- **Student Registration and Login:** Students can create an account and log in securely.

- **Report New Issue:** Students can submit an issue by giving its title, description, category, location and severity.

- **All Issues:** Students can view all issues reported by anyone on campus.

- **My Reports:** Students can view the issues they have submitted.

- **Issue Tracking:** Students can check whether their reported issues are pending, in progress or resolved.

- **Dashboard:** The dashboard shows issue statistics, an overview of issue statuses and recently submitted reports.

### Admin Portal

- **Admin Login:** Administrators log in with an account that has role‑based access.

- **View All Issues:** Administrators can view all issues submitted by students.

- **Filter Issues:** Administrators can filter issues by their status.

- **Manage Issue Status:** Administrators can change an issue’s status from Pending to In Progress or Resolved.

- **Dashboard Overview:** The admin dashboard lets administrators monitor the situation of campus issues.

### Database Integration

All issue records are stored in MongoDB. When an administrator changes an issue’s status, the change is saved in the database. Appears on the student portal after the data is refreshed.

This keeps both portals linked to the source of information.

## Technology Used

I used React.js and JavaScript for the frontend, with Vite as the development environment. The backend is built with Node.js and Express.js, while MongoDB stores user accounts and reported issues.

Mongoose handles communication between the backend and database. For authentication, I use JSON Web Tokens (JWT) and bcryptjs hashes passwords.

MongoDB Compass helps inspect and manage the database during development.

## How the Application Works

CampusPulse serves two user types: students and administrators.

A student first creates an account. Logs in. After logging in, the student can submit a campus issue. The backend validates the submitted information, identifies the logged‑in student. Stores the issue in MongoDB.

After submission, the issue appears in the All Issues section. The student can also see it in My Reports, where only their own submissions are shown.

The administrator logs in through the portal and views issues submitted by students. After reviewing an issue, the administrator can update its status.

For example, when an administrator marks a Wi‑Fi complaint as Resolved, the backend updates that record in MongoDB. The updated status then shows in the portal and in the student portal after data is refreshed.

## Project Structure

The project is organized into two folders: `frontend` and `backend`.

The frontend contains the React application, which includes pages, reusable components, context providers and API services.

The backend contains the Express server, database configuration, Mongoose models, API routes, controllers and authentication middleware.

```text

CampusPulse/

│

├── frontend/

│   ├── src/

│   │   ├── components/

│   │   │   ├── layout/

│   │   │   ├── dashboard/

```

│   │   │   └── issues/

│   │   │

│   │   ├── pages/

│   │   ├── context/

│   │   ├── services/

│   │   ├── App.jsx

│   │   └── main.jsx

│   │

│   └── package.json

│

├── backend/

│   ├── config/

│   ├── controllers/

│   ├── middleware/

│   ├── models/

│   ├── routes/

│   ├── utils/

│   ├── seedAdmin.js

│   ├── server.js

│   └── package.json

│

├──.gitignore

└── README.md

## Database Design

CampusPulse keeps its data in MongoDB, holding records about users and campus issues.

The User collection holds account details like name, email, hashed password and role. The role tells the backend whether a user is a student or an administrator.

The Issue collection contains every reported problem, with fields such as title, description, category, location, severity and current status.

Each issue is linked to the student who created it via the `reportedBy` field. This link lets the app list all campus issues. Also show only a single students reports when necessary.

Timestamps are saved so that newer issues appear before ones.

## Authentication and Security

Authentication and access control are key to CampusPulse.

Passwords are hashed with bcryptjs before being saved in the database. JWT tokens verify users when they hit protected routes.

The app also applies role‑based authorization to distinguish student and administrator rights.

For instance, a student can report an issue. Cannot change its status to Resolved. Only a logged‑in administrator can do that via the backend API.

The backend checks submitted data. Figures out who owns an issue by using the authenticated user’s ID, not an ID sent from the frontend.

## Getting Started

### Prerequisites

Ensure that Node.js, npm and MongoDB are installed. You may also use MongoDB Atlas of a local MongoDB server.

### Clone the Repository

```bash

git clone YOUR_GITHUB_REPOSITORY_URL

cd CampusPulse

```

### Install Frontend Dependencies

```bash

cd frontend

npm install

```

### Install Backend Dependencies

Open another terminal. Navigate to the backend folder.

```bash

cd backend

npm install

```

### Configure Environment Variables

Create a `.env` file inside the `backend` folder.

```env

PORT=8000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secure_jwt_secret

JWT_EXPIRES_IN=7d

ADMIN_NAME=CampusPulse Administrator

ADMIN_EMAIL=your_admin_email

ADMIN_PASSWORD=your_admin_password

```

Replace the placeholder values with your credentials.

Make sure the `.env` file is included in `.gitignore`. Never upload database credentials, passwords or JWT secrets to GitHub.

### Create the Admin Account

After configuring the environment variables, run the admin seed script from the backend directory.

```bash

npm run seed:admin

```

### Start the Backend

```bash

npm run dev

```

The backend will run at:

`http://localhost:8000`

### Start the Frontend

Open another terminal. Navigate to the frontend directory.

```bash

npm run dev

```

Open the URL provided by Vite, usually:

`http://localhost:5173`

## API Overview

The backend uses REST APIs to connect the React frontend with MongoDB.

Authentication routes handle student registration, student login, admin login and retrieving the authenticated user.

Issue routes handle submitting issues, retrieving all issues, fetching a students own reports and retrieving dashboard information.

The admin issue management routes allow administrators to view all reports and update the status of an issue.

All protected operations use the existing JWT authentication system, with role checks for administrator-only functionality.

## Testing

During development, the application should be tested using both student and administrator accounts.

One important test is to create two student accounts and submit issues from each account. Both students should see every reported issue in the All Issues section, while the My Reports section should show the reports that the logged‑in student has submitted.

Another important test is to log in as an administrator, change an issues status to Resolved and verify that the updated status is stored in MongoDB Compass and appears on the student portal after refreshing the data.

The production frontend build and backend startup must also be checked before the submission.

## Development Approach

I worked on CampusPulse by developing and integrating frontend and backend functionality step by step.

The frontend gives students and administrators a user interface. The backend manages authentication, authorization, database operations and issue management.

CodeZero helped with selected implementation tasks. The changes it generated were merged into the existing project. Must be verified by real application testing before the final submission.

Throughout development, the focus was to keep the existing interface unchanged while linking it to a backend and database.

## Future Improvements

Several features could make CampusPulse more useful.

I would add a system so students can back issues that affect many people. An automated priority calculation could also help administrators spot problems by looking at severity, upvotes and how long an issue has stayed unresolved.

Other possible improvements are email notifications, image attachments, department‑wise issue assignment and real‑time status updates.

##

CampusPulse began with an idea: students should have an easier way to report campus problems and know what happens after they submit them.

By bringing students and administrators onto one platform, CampusPulse makes issue reporting transparent and campus maintenance more organized.

Working on this project gave experience with full‑stack development, REST API integration, MongoDB, authentication, authorization and connecting frontend features with backend operations.


##Admin Panel
<img width="1917" height="970" alt="image" src="https://github.com/user-attachments/assets/f2cbeec8-3499-451b-9981-31f74099be0f" />
<img width="1917" height="962" alt="image" src="https://github.com/user-attachments/assets/1906bc2b-5129-4e73-9a9b-04e36770394a" />

##User Panel
<img width="1917" height="973" alt="image" src="https://github.com/user-attachments/assets/a0eb253b-1d7e-4a9d-8826-22f34678d684" />
<img width="1917" height="968" alt="image" src="https://github.com/user-attachments/assets/010c44d1-b7b9-4003-8471-9ea5ef6dc7f5" />
<img width="1917" height="972" alt="image" src="https://github.com/user-attachments/assets/a7d604fd-738e-482c-b81e-be52cde3e7dc" />
<img width="1915" height="967" alt="image" src="https://github.com/user-attachments/assets/930c1ea8-00ab-4fe7-97b9-a3eda0cd4634" />

##Mongo-DB Collections
<img width="1912" height="1015" alt="image" src="https://github.com/user-attachments/assets/2a0dc1df-13b8-4682-ac40-be049611663e" />
<img width="1917" height="986" alt="image" src="https://github.com/user-attachments/assets/3097ffde-9fe9-4996-9072-47d07ef4558c" />
<img width="1917" height="1008" alt="image" src="https://github.com/user-attachments/assets/eb8d8ffa-437f-4ff0-ad9a-b08efdf2a19f" />

## Author

**Prathmesh Dhone**

GitHub: [Prathmesh761](https://github.com/Prathmesh761)

**CampusPulse – Report. Track. Resolve.**
