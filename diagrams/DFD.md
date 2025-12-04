# Data Flow Diagrams (DFD)

This file contains the Level 0 and Level 1 Data Flow Diagrams (DFD) for the Course Registration Management System (CRMS), created using Mermaid syntax.

---

## DFD Level 0 (Context Diagram)

The Level 0 DFD shows the entire system as a single process, illustrating its interaction with external entities.

```mermaid
graph TD
    subgraph "External Entities"
        A[Student]
        B[Faculty]
        C[Admin]
    end

    subgraph "System"
        P1("Course Registration<br>Management System")
    end

    A -- "Registration Info, Schedule Requests" --> P1
    P1 -- "Timetable, Course Details" --> A

    B -- "Course Assignments" --> P1
    P1 -- "Enrolled Student Lists" --> B

    C -- "Course & User Data, System Rules" --> P1
    P1 -- "Enrollment Reports" --> C
```

---

## DFD Level 1

The Level 1 DFD breaks down the main process from the Level 0 diagram into more detailed sub-processes.

```mermaid
graph TD
    subgraph "External Entities"
        Student
        Faculty
        Admin
    end

    subgraph "Data Stores"
        DS1[DS1: Users]
        DS2[DS2: Courses]
        DS3[DS3: Enrollments]
        DS4[DS4: System Settings]
    end

    subgraph "Processes"
        P1("1.0 Manage User<br>Authentication")
        P2("2.0 Manage Courses")
        P3("3.0 Handle Registration")
        P4("4.0 Provide Reports")
        P5("5.0 Manage System<br>Settings")
    end

    %% Flows for Student
    Student -- "Login Credentials" --> P1
    P1 -- "User Role" --> Student
    Student -- "Registration Request" --> P3
    P3 -- "Timetable, Success/Error Message" --> Student
    
    %% Flows for Faculty
    Faculty -- "Login Credentials" --> P1
    P3 -- "Enrolled Student List" --> Faculty
    
    %% Flows for Admin
    Admin -- "Login Credentials" --> P1
    Admin -- "New/Updated Course Data" --> P2
    Admin -- "Report Request" --> P4
    P4 -- "Generated Report" --> Admin
    Admin -- "Updated System Rules" --> P5

    %% Data Store Interactions
    P1 -- "Read User Data" --> DS1
    
    P2 -- "Read/Write Course Data" --> DS2
    
    P3 -- "Read User Data" --> DS1
    P3 -- "Read Course Data" --> DS2
    P3 -- "Read/Write Enrollment Data" --> DS3
    P3 -- "Read System Settings" --> DS4
    
    P4 -- "Read Enrollment Data" --> DS3
    P4 -- "Read Course Data" --> DS2
    
    P5 -- "Read/Write System Settings" --> DS4

```

### Description of DFD Levels:

-   **Level 0 (Context Diagram):** This diagram provides a high-level overview. It shows the `Course Registration Management System` as a single black box that exchanges data with the three external entities: `Student`, `Faculty`, and `Admin`.

-   **Level 1 Diagram:** This diagram "explodes" the single process from Level 0 into five major sub-processes:
    -   **1.0 Manage User Authentication:** Handles logins for all users.
    -   **2.0 Manage Courses:** Used by Admins to add, edit, or remove courses.
    -   **3.0 Handle Registration:** The core process where students register for courses, with all the necessary validation checks. It interacts with all data stores to function.
    -   **4.0 Provide Reports:** Generates reports for Admins based on enrollment and course data.
    -   **5.0 Manage System Settings:** Allows Admins to configure system-wide rules like registration dates and credit limits.

-   **Data Stores:**
    -   **DS1: Users:** Stores information about Students, Faculty, and Admins.
    -   **DS2: Courses:** Stores the course catalog and prerequisite information.
    -   **DS3: Enrollments:** Stores records of which students are enrolled in which courses.
    -   **DS4: System Settings:** Stores system-wide configuration data.
