-- SQL Schema for Course Registration Management System (CRMS)

-- Drop tables if they exist to ensure a clean slate
DROP TABLE IF EXISTS PREREQUISITE;
DROP TABLE IF EXISTS ENROLLMENT;
DROP TABLE IF EXISTS COURSE_SCHEDULE;
DROP TABLE IF EXISTS COURSE;
DROP TABLE IF EXISTS DEPARTMENT;
DROP TABLE IF EXISTS STUDENT;
DROP TABLE IF EXISTS FACULTY;
DROP TABLE IF EXISTS ADMIN;
DROP TABLE IF EXISTS SYSTEM_SETTINGS;

-- Table for Departments
CREATE TABLE DEPARTMENT (
    department_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

-- Table for Students
CREATE TABLE STUDENT (
    student_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL, -- Should be hashed
    major_dept_id INT,
    registration_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (major_dept_id) REFERENCES DEPARTMENT(department_id)
);

-- Table for Faculty
CREATE TABLE FACULTY (
    faculty_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL, -- Should be hashed
    department_id INT,
    FOREIGN KEY (department_id) REFERENCES DEPARTMENT(department_id)
);

-- Table for Admins
CREATE TABLE ADMIN (
    admin_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL -- Should be hashed
);

-- Table for Courses
CREATE TABLE COURSE (
    course_id VARCHAR(10) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    credits INT NOT NULL,
    total_seats INT NOT NULL,
    department_id INT,
    FOREIGN KEY (department_id) REFERENCES DEPARTMENT(department_id)
);

-- Table for Course Schedules (Sections)
CREATE TABLE COURSE_SCHEDULE (
    schedule_id SERIAL PRIMARY KEY,
    course_id VARCHAR(10) NOT NULL,
    faculty_id INT,
    semester VARCHAR(50) NOT NULL,
    days VARCHAR(20) NOT NULL, -- e.g., 'Mon/Wed/Fri'
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    FOREIGN KEY (course_id) REFERENCES COURSE(course_id) ON DELETE CASCADE,
    FOREIGN KEY (faculty_id) REFERENCES FACULTY(faculty_id) ON DELETE SET NULL
);

-- Table for Enrollments
CREATE TABLE ENROLLMENT (
    enrollment_id SERIAL PRIMARY KEY,
    student_id INT NOT NULL,
    schedule_id INT NOT NULL,
    enrollment_date DATE NOT NULL DEFAULT CURRENT_DATE,
    UNIQUE(student_id, schedule_id),
    FOREIGN KEY (student_id) REFERENCES STUDENT(student_id) ON DELETE CASCADE,
    FOREIGN KEY (schedule_id) REFERENCES COURSE_SCHEDULE(schedule_id) ON DELETE CASCADE
);

-- Table for Prerequisites
CREATE TABLE PREREQUISITE (
    course_id VARCHAR(10) NOT NULL,
    prereq_course_id VARCHAR(10) NOT NULL,
    PRIMARY KEY (course_id, prereq_course_id),
    FOREIGN KEY (course_id) REFERENCES COURSE(course_id) ON DELETE CASCADE,
    FOREIGN KEY (prereq_course_id) REFERENCES COURSE(course_id) ON DELETE CASCADE
);

-- Table for System-wide settings
CREATE TABLE SYSTEM_SETTINGS (
    setting_key VARCHAR(50) PRIMARY KEY,
    setting_value VARCHAR(255) NOT NULL
);
