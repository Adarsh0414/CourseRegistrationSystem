# Class Diagram

This file contains the Class Diagram for the Course Registration Management System (CRMS), created using Mermaid syntax. This diagram represents the object-oriented view of the system's main entities and their relationships.

```mermaid
classDiagram
    class User {
        +String name
        +String email
        +String password
        +login()
        +logout()
    }

    class Student {
        +String studentId
        +String major
        +registerCourse(course)
        +dropCourse(course)
        +viewTimetable()
    }

    class Faculty {
        +String facultyId
        +String department
        +viewAssignedCourses()
        +viewEnrolledStudents(course)
    }

    class Admin {
        +String adminId
        +addCourse(courseDetails)
        +updateCourse(course, newDetails)
        +deleteCourse(course)
        +openRegistration()
        +closeRegistration()
    }

    class Course {
        +String courseId
        +String courseName
        +String description
        +Int credits
        +Int totalSeats
        -Int availableSeats
        +getAvailableSeats()
        +addPrerequisite(course)
        +isFull()
    }

    class CourseSchedule {
        +String semester
        +String days
        +Time startTime
        +Time endTime
        +String location
    }

    class Enrollment {
        +Date enrollmentDate
        +String grade
    }

    class Department {
        +String departmentId
        +String departmentName
    }

    User <|-- Student
    User <|-- Faculty
    User <|-- Admin

    Student "1" -- "0..*" Enrollment : "has"
    Course "1" -- "0..*" Enrollment : "is subject of"

    Course "1" -- "1..*" CourseSchedule : "has"
    Faculty "1" -- "0..*" CourseSchedule : "teaches"
    Department "1" -- "0..*" Course : "offers"
    Department "1" -- "0..*" Faculty : "employs"

    Course "0..*" -- "0..*" Course : "has prerequisite"

```

### Description of Classes:

-   **User:** A generic base class for any person interacting with the system. It contains common attributes like `name`, `email`, and `password`.
-   **Student, Faculty, Admin:** These classes inherit from `User` and contain properties and methods specific to their roles.
-   **Course:** Represents a course in the academic catalog. It holds information about the course and its current state (e.g., `availableSeats`).
-   **CourseSchedule:** Defines a specific offering of a course in a semester, including its schedule and assigned faculty. A course might have multiple schedules (sections).
-   **Enrollment:** An association class that links a `Student` to a `Course`. It represents a student's registration in a specific course for a semester.
-   **Department:** Represents an academic department that offers courses and employs faculty.
-   **Relationships:**
    -   **Inheritance:** `Student`, `Faculty`, and `Admin` are specialized types of `User`.
    -   **Association:**
        -   A `Student` can have multiple `Enrollment`s.
        -   A `Faculty` member teaches one or more `CourseSchedule`s.
        -   A `Department` offers many `Course`s.
    -   **Recursive Association:** A `Course` can have other `Course`s as prerequisites.
