# Software Requirements Specification (SRS)

## 1. Introduction

This document provides a detailed description of the Software Requirements Specification (SRS) for the Course Registration Management System (CRMS). It outlines the system's purpose, scope, functional and non-functional requirements, as well as system and user characteristics.

### 1.1. Purpose

The purpose of CRMS is to provide a centralized and automated web-based system for managing course registration. It is designed to be used by students, faculty, and administrators to streamline the registration process, enforce academic rules, and reduce administrative overhead.

### 1.2. Scope

The scope of this project includes:
-   **User Authentication:** Secure login for all user types.
-   **Course Management:** Admins can create, update, delete, and manage course information.
-   **Student Self-Service:** Students can browse, register for, and drop courses.
-   **Enrollment Validation:** Automated checks for prerequisites, time conflicts, credit limits, and seat availability.
-   **Faculty Portal:** Faculty can view their assigned courses and student rosters.
-   **Reporting:** Admins can generate reports on enrollment and course data.

Advanced features like a waitlist system or notifications are considered as future enhancements.

## 2. Functional Requirements

### FR-1: User Authentication
-   **FR-1.1:** The system shall require all users (Students, Faculty, Admin) to log in with a unique username and password.
-   **FR-1.2:** The system shall provide different levels of access based on the user's role.

### FR-2: Student Features
-   **FR-2.1:** The system shall allow students to view a dashboard with their currently registered courses and schedule.
-   **FR-2.2:** Students shall be able to browse and search for all available courses.
-   **FR-2.3:** The system shall provide filters to narrow down course searches by semester, credits, department, and availability.
-   **FR-2.4:** Students shall be able to view detailed information for each course, including course ID, name, description, faculty, schedule, prerequisites, and available seats.
-   **FR-2.5:** Students shall be able to register for a course, subject to system checks.
-   **FR-2.6:** Students shall be able to drop a registered course.
-   **FR-2.7:** The system shall automatically prevent registration if there is a time conflict with the student's existing schedule.
-   **FR-2.8:** The system shall check for and enforce all course prerequisites before allowing registration.
-   **FR-2.9:** The system shall not allow registration in a course that is already full.
-   **FR-2.10:** The system shall enforce the minimum and maximum credit limits set by the administrator.
-   **FR-2.11:** Students shall be able to view their personalized timetable.
-   **FR-2.12:** Students shall be able to view and update their profile information.

### FR-3: Admin Features
-   **FR-3.1:** Admins shall be able to add, edit, and delete courses from the system.
-   **FR-3.2:** Admins shall be able to assign faculty members to specific courses.
-   **FR-3.3:** Admins shall have the ability to set the maximum and minimum credit limits for students.
-   **FR-3.4:** Admins shall be able to open or close the course registration period for all students.
-   **FR-3.5:** Admins shall be able to manage student accounts (e.g., add new students, update information).
-   **FR-3.6:** Admins shall be able to generate reports on course enrollment and student data.

### FR-4: Faculty Features
-   **FR-4.1:** Faculty members shall be able to view a list of courses they are assigned to teach.
-   **FR-4.2:** Faculty members shall be able to view the list of students enrolled in each of their courses.

## 3. Non-Functional Requirements

### NFR-1: Performance
-   **NFR-1.1:** The system should respond to user interactions within 2 seconds under normal load.
-   **NFR-1.2:** The system shall support up to 1000 concurrent users without a significant degradation in performance.

### NFR-2: Usability
-   **NFR-2.1:** The user interface shall be intuitive, modern, and easy to navigate.
-   **NFR-2.2:** The system shall provide clear feedback and error messages to users.

### NFR-3: Reliability
-   **NFR-3.1:** The system shall be available 24/7, with an uptime of at least 99.9%.
-   **NFR-3.2:** All data transactions (e.g., registration, dropping courses) must be atomic and handle failures gracefully to prevent data inconsistency.

### NFR-4: Security
-   **NFR-4.1:** All user passwords must be securely hashed and salted.
-   **NFR-4.2:** The system shall be protected against common web vulnerabilities, such as SQL injection and Cross-Site Scripting (XSS).
-   **NFR-4.3:** The system must use HTTPS to encrypt data transmitted between the client and server.

### NFR-5: Scalability
-   **NFR-5.1:** The system's architecture should be scalable to accommodate future growth in the number of users and courses.

## 4. System Requirements

### 4.1. Hardware Requirements (for hosting the server)
-   **Processor:** Quad-core CPU (2.5 GHz or higher)
-   **RAM:** 8 GB or more
-   **Storage:** 100 GB SSD or faster
-   **Network:** High-speed internet connection

### 4.2. Software Requirements
-   **Server-Side:**
    -   **Operating System:** Linux (e.g., Ubuntu 20.04) or Windows Server
    -   **Web Server:** Nginx or Apache
    -   **Application Backend:** Node.js with Express.js, Python with Django/Flask, or similar
    -   **Database:** PostgreSQL, MySQL, or another relational database
-   **Client-Side:**
    -   **Web Browser:** Google Chrome, Mozilla Firefox, Microsoft Edge, or Safari (latest versions)
