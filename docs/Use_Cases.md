# Use Cases for CRMS

This document details the primary use cases for the Course Registration Management System (CRMS), categorized by actor: Student, Admin, and Faculty.

---

## 1. Student Module Use Cases

### UC-01: Student Registers for a Course

-   **Objective:** To allow a student to register for a course for the upcoming semester.
-   **Actor:** Student
-   **Pre-conditions:**
    -   The student is logged into the system.
    -   The registration period is open.
-   **Main Flow:**
    1.  Student navigates to the "Browse Courses" page.
    2.  Student filters or searches for the desired course (e.g., "CSE102").
    3.  Student clicks on the course to view its details.
    4.  The system displays the course details, including available seats, schedule, and prerequisites.
    5.  Student clicks the "Register" button.
    6.  The system validates the registration against the following rules:
        -   Checks for time conflicts with the student's current schedule.
        -   Verifies that the student meets all prerequisites.
        -   Confirms that there are available seats.
        -   Ensures the student's credit load will not exceed the maximum limit.
    7.  If all validations pass, the system enrolls the student in the course.
    8.  The system updates the number of available seats for the course.
    9.  The system displays a success message to the student and updates their dashboard and timetable.
-   **Alternate Flow:**
    -   If the student decides not to register after viewing details, they can navigate away from the page.
-   **Exceptions:**
    -   **E-1 (Time Conflict):** If a time conflict is detected, the system displays an error message: "Registration failed: This course conflicts with your existing schedule."
    -   **E-2 (Prerequisite Not Met):** If prerequisites are not met, the system displays an error message: "Registration failed: You do not meet the prerequisites for this course."
    -   **E-3 (No Seats Available):** If the course is full, the system displays an error message: "Registration failed: This course is full."
    -   **E-4 (Credit Limit Exceeded):** If the credit limit is exceeded, the system displays an error message: "Registration failed: This course exceeds your maximum credit limit."

### UC-02: Student Drops a Course

-   **Objective:** To allow a student to drop a course they are currently enrolled in.
-   **Actor:** Student
-   **Pre-conditions:**
    -   The student is logged into the system.
    -   The student is registered for the course they wish to drop.
    -   The registration period is open.
-   **Main Flow:**
    1.  Student navigates to their dashboard.
    2.  Student locates the course they wish to drop from their list of registered courses.
    3.  Student clicks the "Drop" button next to the course.
    4.  The system asks for confirmation.
    5.  Student confirms the action.
    6.  The system removes the student from the course's enrollment list.
    7.  The system increments the number of available seats for the course.
    8.  The system displays a success message and updates the student's dashboard and timetable.
-   **Exceptions:**
    -   **E-1 (Registration Period Closed):** If the registration period is closed, the "Drop" button is disabled or the system shows an error message.

---

## 2. Admin Module Use Cases

### UC-03: Admin Adds a New Course

-   **Objective:** To allow an administrator to add a new course to the course catalog.
-   **Actor:** Admin
-   **Pre-conditions:**
    -   The admin is logged into the system.
-   **Main Flow:**
    1.  Admin navigates to the "Course Management" section.
    2.  Admin clicks the "Add New Course" button.
    3.  The system displays a form to enter course details (e.g., Course ID, Name, Description, Credits, Seats, Schedule, Department).
    4.  Admin fills in the form with the new course information.
    5.  Admin selects prerequisites for the course (if any).
    6.  Admin submits the form.
    7.  The system validates the input data (e.g., ensures Course ID is unique).
    8.  The system saves the new course to the database.
    9.  The system displays a success message: "Course created successfully."
-   **Exceptions:**
    -   **E-1 (Duplicate Course ID):** If the Course ID already exists, the system displays an error message: "Error: A course with this ID already exists."

---

## 3. Faculty Module Use Cases

### UC-04: Faculty Views Enrolled Students

-   **Objective:** To allow a faculty member to view the list of students enrolled in their course.
-   **Actor:** Faculty
-   **Pre-conditions:**
    -   The faculty member is logged into the system.
    -   The faculty member has been assigned to at least one course.
-   **Main Flow:**
    1.  Faculty member logs in and is directed to their dashboard.
    2.  The dashboard displays a list of courses assigned to the faculty member.
    3.  Faculty member clicks on a course name.
    4.  The system retrieves and displays a list of all students enrolled in that course, including their names and student IDs.
-   **Alternate Flow:**
    -   If a course has no students enrolled, the system displays a message: "No students are currently enrolled in this course."
-   **Exceptions:**
    -   None.
