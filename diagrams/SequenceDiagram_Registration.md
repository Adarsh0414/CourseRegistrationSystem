# Sequence Diagram for Course Registration

This file contains the Sequence Diagram for the student course registration workflow in CRMS, created using Mermaid syntax. It shows the sequence of interactions between the user and the system components when a student registers for a course.

```mermaid
sequenceDiagram
    actor Student
    participant Browser
    participant WebServer
    participant RegistrationController
    participant Database

    Student->>Browser: 1. Clicks "Register" for a course
    Browser->>WebServer: 2. POST /api/register_course (course_id, student_id)
    WebServer->>RegistrationController: 3. handleRegistration(request)

    RegistrationController->>Database: 4. Check for time conflicts
    Database-->>RegistrationController: 5. Return schedule
    RegistrationController->>RegistrationController: 6. Analyze for conflict

    alt No Time Conflict
        RegistrationController->>Database: 7. Check prerequisites
        Database-->>RegistrationController: 8. Return completed courses
        RegistrationController->>RegistrationController: 9. Verify prerequisites

        alt Prerequisites Met
            RegistrationController->>Database: 10. Check seat availability
            Database-->>RegistrationController: 11. Return available seats
            
            alt Seats Available
                RegistrationController->>Database: 12. Check credit limit
                Database-->>RegistrationController: 13. Return current credits
                RegistrationController->>RegistrationController: 14. Verify credit limit

                alt Credit Limit OK
                    RegistrationController->>Database: 15. Create enrollment record
                    Database-->>RegistrationController: 16. Enrollment success
                    RegistrationController->>WebServer: 17. HTTP 200 (Success)
                    WebServer->>Browser: 18. Display "Registration Successful"
                    Browser->>Student: 19. Show success message
                else Credit Limit Exceeded
                    RegistrationController->>WebServer: HTTP 400 (Error: Credit limit exceeded)
                    WebServer->>Browser: Display error
                    Browser->>Student: Show error message
                end
            else No Seats Available
                RegistrationController->>WebServer: HTTP 400 (Error: Course is full)
                WebServer->>Browser: Display error
                Browser->>Student: Show error message
            end
        else Prerequisites Not Met
            RegistrationController->>WebServer: HTTP 400 (Error: Prerequisites not met)
            WebServer->>Browser: Display error
            Browser->>Student: Show error message
        end
    else Time Conflict Found
        RegistrationController->>WebServer: HTTP 400 (Error: Time conflict)
        WebServer->>Browser: Display error
        Browser->>Student: Show error message
    end

```

### Description of Interactions:

1.  The `Student` initiates the registration process in the `Browser`.
2.  The `Browser` sends a request to the `WebServer`.
3.  The `WebServer` forwards the request to the `RegistrationController`, which orchestrates the registration logic.
4.  The `RegistrationController` then begins a series of validation checks against the `Database`:
    -   It first checks for any **time conflicts**.
    -   If there are no conflicts, it checks if the student meets the **prerequisites**.
    -   If prerequisites are met, it checks for **seat availability**.
    -   If seats are available, it verifies the student's **credit limit**.
5.  If any of these checks fail, the process is halted, and an appropriate error message is sent back to the student.
6.  If all checks pass, the `RegistrationController` instructs the `Database` to create a new enrollment record.
7.  A success message is then relayed back to the `Student`, confirming the registration.
