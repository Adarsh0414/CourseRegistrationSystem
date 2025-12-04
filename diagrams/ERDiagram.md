# Entity-Relationship (ER) Diagram

This file contains the ER Diagram for the Course Registration Management System (CRMS), created using Mermaid syntax.

```mermaid
erDiagram
    STUDENT {
        INT student_id PK "Student ID"
        VARCHAR name "Name"
        VARCHAR email "Email"
        VARCHAR password "Hashed Password"
        INT major_dept_id FK "Major Department ID"
    }

    FACULTY {
        INT faculty_id PK "Faculty ID"
        VARCHAR name "Name"
        VARCHAR email "Email"
        VARCHAR password "Hashed Password"
        INT department_id FK "Department ID"
    }

    ADMIN {
        INT admin_id PK "Admin ID"
        VARCHAR name "Name"
        VARCHAR email "Email"
        VARCHAR password "Hashed Password"
    }

    COURSE {
        VARCHAR course_id PK "Course ID (e.g., CSE101)"
        VARCHAR name "Course Name"
        TEXT description "Description"
        INT credits "Credits"
        INT total_seats "Total Seats"
        INT department_id FK "Department ID"
    }

    COURSE_SCHEDULE {
        INT schedule_id PK
        VARCHAR course_id FK
        INT faculty_id FK
        VARCHAR semester "Semester (e.g., Fall 2024)"
        VARCHAR days "Days (e.g., Mon/Wed/Fri)"
        TIME start_time "Start Time"
        TIME end_time "End Time"
    }

    DEPARTMENT {
        INT department_id PK "Department ID"
        VARCHAR name "Department Name"
    }

    ENROLLMENT {
        INT enrollment_id PK "Enrollment ID"
        INT student_id FK "Student ID"
        VARCHAR course_id FK "Course ID"
        VARCHAR semester "Semester"
        DATE enrollment_date "Enrollment Date"
    }

    PREREQUISITE {
        VARCHAR course_id PK, FK "Course ID"
        VARCHAR prereq_course_id PK, FK "Prerequisite Course ID"
    }

    STUDENT ||--o{ ENROLLMENT : registers
    COURSE ||--o{ ENROLLMENT : is_registered_in
    COURSE ||--o{ PREREQUISITE : "has prerequisite"
    PREREQUISITE }o--|| COURSE : "is prerequisite for"
    FACULTY ||--o{ COURSE_SCHEDULE : teaches
    COURSE ||--|{ COURSE_SCHEDULE : "has schedule"
    DEPARTMENT ||--o{ FACULTY : "employs"
    DEPARTMENT ||--o{ STUDENT : "has major"
    DEPARTMENT ||--o{ COURSE : "offers"

```
### Explanation of Relationships:
-   A `STUDENT` can have many `ENROLLMENT` records.
-   A `COURSE` can be part of many `ENROLLMENT` records.
-   A `FACULTY` member can teach multiple `COURSE_SCHEDULE`s.
-   A `COURSE` can have one or more `COURSE_SCHEDULE`s (e.g., different sections).
-   A `COURSE` can have many `PREREQUISITE`s, and can also be a prerequisite for other courses.
-   `DEPARTMENT` is linked to `STUDENT`s (their major), `FACULTY` (their department), and `COURSE`s (the department offering them).
