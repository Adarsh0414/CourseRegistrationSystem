# Use Case Diagram

This file contains the Use Case Diagram for the Course Registration Management System (CRMS), created using Mermaid syntax.

```mermaid
graph TD
    subgraph CRMS
        actor Student
        actor Faculty
        actor Admin

        subgraph "Student Actions"
            UC1[Browse Courses]
            UC2[Filter Courses]
            UC3[Register for Course]
            UC4[Drop Course]
            UC5[View Timetable]
            UC6[View Profile]
        end

        subgraph "Faculty Actions"
            UC7[View Assigned Courses]
            UC8[View Enrolled Students]
        end

        subgraph "Admin Actions"
            UC9[Manage Courses]
            UC10[Manage Students]
            UC11[Manage Faculty]
            UC12[Set Registration Period]
            UC13[Set Credit Limits]
            UC14[Generate Reports]
        end

        subgraph "Common Actions"
            UC15[Login]
        end
    end

    Student --|> UC15
    Faculty --|> UC15
    Admin --|> UC15

    Student --> UC1
    Student --> UC2
    Student --> UC3
    Student --> UC4
    Student --> UC5
    Student --> UC6

    Faculty --> UC7
    Faculty --> UC8

    Admin --> UC9
    Admin --> UC10
    Admin --> UC11
    Admin --> UC12
    Admin --> UC13
    Admin --> UC14

    UC3 ..> UC1 : include
    UC3 ..> UC2 : include
```

### Description of Use Cases:

-   **Login:** All actors must log in to access their respective functionalities.
-   **Student Actions:**
    -   **Browse Courses:** Look through the list of all available courses.
    -   **Filter Courses:** Narrow down the course list based on criteria like department or availability.
    -   **Register for Course:** Add a course to the student's schedule. This action includes browsing and filtering.
    -   **Drop Course:** Remove a course from the student's schedule.
    -   **View Timetable:** See a weekly schedule of registered courses.
    -   **View Profile:** View and manage personal details.
-   **Faculty Actions:**
    -   **View Assigned Courses:** See the courses the faculty member is teaching.
    -   **View Enrolled Students:** See the list of students in a course.
-   **Admin Actions:**
    -   **Manage Courses:** Add, edit, or delete courses.
    -   **Manage Students/Faculty:** Add or update user accounts.
    -   **Set Registration Period:** Open or close the system for registration.
    -   **Set Credit Limits:** Define the min/max credit load for students.
    -   **Generate Reports:** Create reports on enrollment data.
