# Sample Test Cases for CRMS

This document provides sample test cases for key functionalities of the Course Registration Management System (CRMS).

---

### Test Case ID: TC-001 (Login Functionality)
-   **Scenario:** User Login
-   **Test Objective:** Verify that users with valid and invalid credentials can or cannot log in.

| Test Step                               | Expected Result                                       | Status (Pass/Fail) |
| --------------------------------------- | ----------------------------------------------------- | ------------------ |
| 1. Enter valid student credentials.     | User is logged in and redirected to the student dashboard. |                    |
| 2. Enter valid faculty credentials.     | User is logged in and redirected to the faculty dashboard. |                    |
| 3. Enter valid admin credentials.       | User is logged in and redirected to the admin dashboard.   |                    |
| 4. Enter an invalid username.           | An error message "Invalid username or password" is shown. |                    |
| 5. Enter a valid username but invalid password. | An error message "Invalid username or password" is shown. |                    |
| 6. Leave both fields empty and submit.  | An error message "Username and password are required" is shown. |                |

---

### Test Case ID: TC-002 (Course Registration Success)
-   **Scenario:** Student successfully registers for a course.
-   **Pre-conditions:** Student is logged in, registration is open, the course "CSE102" has available seats, the student meets prerequisites and has no time conflicts.
-   **Test Objective:** Verify that a student can successfully register for an available course.

| Test Step                                        | Expected Result                                                    | Status (Pass/Fail) |
| ------------------------------------------------ | ------------------------------------------------------------------ | ------------------ |
| 1. Navigate to "Browse Courses".                 | The list of courses is displayed.                                  |                    |
| 2. Find "CSE102" and click "Register".           | The system enrolls the student. A success message is displayed.     |                    |
| 3. Check the student's dashboard.                | "CSE102" appears in the list of registered courses.                |                    |
| 4. Check the available seats for "CSE102".       | The seat count for "CSE102" is decremented by one.                 |                    |

---

### Test Case ID: TC-003 (Time Conflict Detection)
-   **Scenario:** Student attempts to register for a course with a time conflict.
-   **Pre-conditions:** Student is logged in and already registered for "CSE101" (Mon/Wed 10-11 AM). Student attempts to register for "CSE301" (Mon/Wed 10-11 AM).
-   **Test Objective:** Verify that the system prevents registration due to a time conflict.

| Test Step                                        | Expected Result                                                    | Status (Pass/Fail) |
| ------------------------------------------------ | ------------------------------------------------------------------ | ------------------ |
| 1. Navigate to "Browse Courses".                 | The list of courses is displayed.                                  |                    |
| 2. Find "CSE301" and click "Register".           | The system shows an error message: "Registration failed: This course conflicts with your existing schedule." |                    |
| 3. Check the student's dashboard.                | "CSE301" does not appear in the list of registered courses.        |                    |

---

### Test Case ID: TC-004 (Seat Capacity Limit)
-   **Scenario:** Student attempts to register for a course that is full.
-   **Pre-conditions:** Student is logged in. The course "AI101" has 0 available seats.
-   **Test Objective:** Verify that the system prevents registration for a full course.

| Test Step                                        | Expected Result                                                    | Status (Pass/Fail) |
| ------------------------------------------------ | ------------------------------------------------------------------ | ------------------ |
| 1. Navigate to "Browse Courses".                 | The list of courses is displayed.                                  |                    |
| 2. Find "AI101" and click "Register".            | The system shows an error message: "Registration failed: This course is full." |                    |
| 3. Check the student's dashboard.                | "AI101" does not appear in the list of registered courses.         |                    |

---

### Test Case ID: TC-005 (Prerequisite Check)
-   **Scenario:** Student attempts to register for a course without meeting prerequisites.
-   **Pre-conditions:** Student is logged in. The course "CSE102" requires "CSE101" as a prerequisite. The student has not completed "CSE101".
-   **Test Objective:** Verify that the system prevents registration if prerequisites are not met.

| Test Step                                        | Expected Result                                                    | Status (Pass/Fail) |
| ------------------------------------------------ | ------------------------------------------------------------------ | ------------------ |
| 1. Navigate to "Browse Courses".                 | The list of courses is displayed.                                  |                    |
| 2. Find "CSE102" and click "Register".           | The system shows an error message: "Registration failed: You do not meet the prerequisites for this course." |                    |
| 3. Check the student's dashboard.                | "CSE102" does not appear in the list of registered courses.        |                    |

---

### Test Case ID: TC-006 (Admin Adds a Course)
-   **Scenario:** Admin adds a new course to the system.
-   **Pre-conditions:** Admin is logged in.
-   **Test Objective:** Verify that an admin can successfully add a new course.

| Test Step                                        | Expected Result                                                    | Status (Pass/Fail) |
| ------------------------------------------------ | ------------------------------------------------------------------ | ------------------ |
| 1. Navigate to "Course Management" and click "Add New Course". | A form for adding a new course is displayed.                        |                    |
| 2. Fill in all required fields (Course ID: "CSE999", Name: "Test Course", etc.) and click "Save". | A success message "Course created successfully" is displayed.       |                    |
| 3. Navigate to "Browse Courses" as a student.    | The new course "CSE999 - Test Course" is visible in the course catalog. |                    |
