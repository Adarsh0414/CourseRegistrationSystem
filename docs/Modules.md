# Core Modules Description

This document provides a detailed explanation of the core modules in the Course Registration Management System (CRMS). Each module is designed to provide specific functionalities to the actors of the system: Students, Administrators, and Faculty.

## 1. Student Module

The Student Module is the primary interface for students to interact with the registration system. It is designed to be user-friendly and provide all necessary information for a smooth registration experience.

### Features:
-   **Login & Authentication:** Students log in securely using their unique credentials. The system authenticates the user and grants access to the student dashboard.
-   **Dashboard:** Upon login, students are presented with a personalized dashboard. It displays a summary of their currently enrolled courses, their weekly timetable, and important notifications from the administration.
-   **Browse Courses:** This feature allows students to view the entire course catalog. Courses are displayed with key information such as Course ID, Name, and Credits.
-   **Filter and Search:** To help students find courses easily, the system provides advanced filtering options. Students can filter courses by:
    -   **Semester:** View courses offered in a specific semester.
    -   **Credits:** Find courses with a certain number of credits.
    -   **Department:** Filter courses by academic department (e.g., CSE, AI/DS).
    -   **Availability:** Show only courses with available seats.
-   **View Course Details:** By selecting a course, students can view a detailed description, including:
    -   Course ID, Name, and Description
    -   Assigned Faculty
    -   Class Schedule (days and times)
    -   Prerequisites required for the course
    -   Total seats and currently available seats
-   **Course Registration:** Students can register for a course with a single click. The system performs several checks in the background:
    -   **Time Clash:** Prevents registration if the course schedule conflicts with another registered course.
    -   **Prerequisite Check:** Ensures the student has completed all necessary prerequisite courses.
    -   **Seat Availability:** Verifies that the course is not already full.
    -   **Credit Limit:** Checks that adding the course does not exceed the student's maximum allowed credit load.
-   **Drop Courses:** Students can drop a course they are registered for, as long as the registration period is open. This will free up a seat in the course.
-   **View Timetable:** A personalized, graphical view of the student's weekly schedule based on their registered courses.
-   **View Profile:** Students can view and edit their personal information.

## 2. Admin Module

The Admin Module provides administrators with complete control over the CRMS. It is the central hub for managing all academic and user-related data.

### Features:
-   **Login:** Secure login for administrators.
-   **Course Management:**
    -   **Add/Edit/Delete Courses:** Admins can create new courses, update details of existing courses (e.g., description, credits), or remove them from the catalog.
    -   **Assign Faculty:** Admins can assign faculty members to teach specific courses for a given semester.
-   **System Configuration:**
    -   **Set Credit Limits:** Admins can define the minimum and maximum number of credits a student can take per semester.
    -   **Manage Registration Period:** Admins can open or close the course registration window for students.
-   **User Management:**
    -   **Manage Students:** Admins can add new student accounts, view student details, and manage their academic records.
    -   **Manage Faculty:** Admins can manage faculty accounts.
-   **Generate Reports:** Admins can generate various reports, such as:
    -   List of students enrolled in a specific course.
    -   Total enrollment numbers per department.
    -   Courses that are at full capacity.

## 3. Faculty Module

The Faculty Module provides instructors with the tools they need to manage their teaching responsibilities.

### Features:
-   **Login:** Secure login for faculty members.
-   **View Assigned Courses:** Faculty can see a list of all courses they are assigned to teach for the current semester.
-   **View Enrolled Students:** For each course, faculty can view a roster of all enrolled students, along with their details.
-   **Optional Features:**
    -   **Upload Grades/Materials:** This could be extended to allow faculty to upload course materials (e.g., syllabi, lecture notes) or post grades for students.
