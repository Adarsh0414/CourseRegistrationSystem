# Activity Diagram for Student Registration

This file contains the Activity Diagram for the student course registration process, created using Mermaid syntax. It illustrates the flow of activities from the student's perspective.

```mermaid
graph TD
    A[Start] --> B{Logged In?};
    B -- No --> C[Redirect to Login Page];
    B -- Yes --> D{Registration Open?};
    D -- No --> E[Show "Registration Closed" Message];
    D -- Yes --> F[Browse Courses];
    F --> G[Select a Course];
    G --> H{View Course Details};
    H --> I[Click "Register"];
    
    I --> J{Check Time Conflict};
    J -- Conflict --> K[Display "Time Conflict" Error];
    J -- No Conflict --> L{Check Prerequisites};

    L -- Not Met --> M[Display "Prerequisites Not Met" Error];
    L -- Met --> N{Check Seat Availability};

    N -- Not Available --> O[Display "Course Full" Error];
    N -- Available --> P{Check Credit Limit};

    P -- Exceeded --> Q[Display "Credit Limit Exceeded" Error];
    P -- Within Limit --> R[Enroll Student in Course];
    
    R --> S[Update Available Seats];
    S --> T[Update Student's Timetable];
    T --> U[Display "Registration Successful" Message];

    K --> V[End];
    M --> V;
    O --> V;
    Q --> V;
    U --> V;
    E --> V;
    C --> V;
```

### Description of the Flow:

1.  The process begins when a student attempts to access the registration system.
2.  The system first checks if the student is **logged in** and if the **registration period is open**. If either of these conditions is not met, the process terminates.
3.  The student **browses** the course catalog and **selects** a course to view its details.
4.  Upon clicking "Register", the system performs a series of validation checks in a specific order:
    -   **Time Conflict:** It checks if the new course's schedule clashes with the student's existing timetable.
    -   **Prerequisites:** It verifies if the student has completed the required prerequisite courses.
    -   **Seat Availability:** It checks if there are any open seats in the course.
    -   **Credit Limit:** It ensures that adding the course will not push the student over the maximum allowed credit load.
5.  If any check fails, an appropriate error message is displayed, and the registration process for that course ends.
6.  If all checks pass, the system **enrolls the student**, updates the course's seat count, updates the student's personal timetable, and displays a success message.
7.  The activity flow then concludes.
