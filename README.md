# Course Registration Management System (CRMS)

## 1. Introduction

This document outlines the requirements and design for the Course Registration Management System (CRMS), a comprehensive software engineering project. CRMS is designed to streamline the academic course registration process for Computer Science Engineering students, faculty, and administrators. The system provides a user-friendly interface for students to manage their courses, for faculty to oversee their classes, and for administrators to manage the academic curriculum and enrollment procedures.

This project includes a detailed breakdown of system features, user roles (actors), system architecture, database design, and testing strategies.

### 1.1. Project Overview

The Course Registration Management System (CRMS) is a web-based application designed to automate and manage the course registration process at an educational institution. The system will cater to three primary user groups: Students, Faculty, and Administrators.

-   **Students** can browse course catalogs, register for courses, drop courses, and view their academic schedules.
-   **Faculty** members can view the courses they are assigned to and see the list of enrolled students.
-   **Administrators** have full control over the system, including managing courses, students, faculty, and system-wide settings like registration periods and credit limits.

The system is designed with a focus on usability, reliability, and scalability, ensuring a smooth and error-free experience for all users. It will enforce academic rules such as prerequisite checks, time-conflict detection, and seat availability to maintain data integrity.

### 1.2. Problem Statement

Educational institutions often struggle with manual or semi-automated course registration systems that are inefficient, prone to errors, and lack real-time data synchronization. Common problems include:

-   **Time-Consuming Processes:** Manual registration and conflict resolution require significant administrative overhead.
-   **Enrollment Errors:** Students may enroll in courses without meeting prerequisites or register for classes with conflicting schedules.
-   **Lack of Transparency:** Students have limited visibility into course availability, schedules, and their academic progress.
-   **Administrative Burden:** Managing course catalogs, student records, and enrollment rules manually is a cumbersome task for administrators.

CRMS aims to solve these problems by providing a centralized, automated platform that simplifies course registration, enforces academic policies, and provides real-time information to all stakeholders.

## 2. Project Structure

This project is organized into the following directories:

-   **/docs:** Contains all project documentation, including the Software Requirements Specification (SRS), Use Cases, and more.
-   **/diagrams:** Includes all system diagrams, such as UML, ER, and DFD diagrams, created using Mermaid syntax.
-   **/database:** Contains the SQL script for the database schema and sample data.

## 3. Table of Contents

1.  **Project Documentation**
    -   [Software Requirements Specification (SRS)](./docs/SRS.md)
    -   [Core Modules Description](./docs/Modules.md)
    -   [Use Cases](./docs/Use_Cases.md)
    -   [Test Cases](./docs/Test_Cases.md)
    -   [Future Enhancements](./docs/Future_Enhancements.md)
    -   [Conclusion](./docs/Conclusion.md)

2.  **System Diagrams**
    -   [Entity-Relationship (ER) Diagram](./diagrams/ERDiagram.md)
    -   [Use Case Diagram](./diagrams/UseCaseDiagram.md)
    -   [Class Diagram](./diagrams/ClassDiagram.md)
    -   [Sequence Diagram (Course Registration)](./diagrams/SequenceDiagram_Registration.md)
    -   [Activity Diagram (Student Registration)](./diagrams/ActivityDiagram_Registration.md)
    -   [Data Flow Diagram (DFD)](./diagrams/DFD.md)

3.  **Database**
    -   [Database Schema](./database/schema.sql)
