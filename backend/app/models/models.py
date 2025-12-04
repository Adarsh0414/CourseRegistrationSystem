from sqlalchemy import (
    create_engine,
    Column,
    Integer,
    String,
    Text,
    ForeignKey,
    Date,
    Time,
    Boolean,
    Table
)
from sqlalchemy.orm import relationship, sessionmaker
from sqlalchemy.ext.declarative import declarative_base
from ..db.database import Base
import datetime

# Association Table for Prerequisites
prerequisite_table = Table('prerequisites', Base.metadata,
    Column('course_id', String, ForeignKey('courses.course_id'), primary_key=True),
    Column('prereq_course_id', String, ForeignKey('courses.course_id'), primary_key=True)
)

class Department(Base):
    __tablename__ = "departments"
    department_id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True, nullable=False)

    students = relationship("Student", back_populates="major")
    faculty = relationship("Faculty", back_populates="department")
    courses = relationship("Course", back_populates="department")

class User(Base):
    __abstract__ = True  # This makes SQLAlchemy not create a table for User
    name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)

class Student(User, Base):
    __tablename__ = "students"
    student_id = Column(Integer, primary_key=True, index=True)
    major_dept_id = Column(Integer, ForeignKey("departments.department_id"))

    major = relationship("Department", back_populates="students")
    enrollments = relationship("Enrollment", back_populates="student")

class Faculty(User, Base):
    __tablename__ = "faculty"
    faculty_id = Column(Integer, primary_key=True, index=True)
    department_id = Column(Integer, ForeignKey("departments.department_id"))

    department = relationship("Department", back_populates="faculty")
    schedules = relationship("CourseSchedule", back_populates="faculty")

class Admin(User, Base):
    __tablename__ = "admins"
    admin_id = Column(Integer, primary_key=True, index=True)

class Course(Base):
    __tablename__ = "courses"
    course_id = Column(String(10), primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    description = Column(Text)
    credits = Column(Integer, nullable=False)
    total_seats = Column(Integer, nullable=False)
    department_id = Column(Integer, ForeignKey("departments.department_id"))

    department = relationship("Department", back_populates="courses")
    schedules = relationship("CourseSchedule", back_populates="course")
    
    prerequisites = relationship(
        "Course",
        secondary=prerequisite_table,
        primaryjoin=course_id==prerequisite_table.c.course_id,
        secondaryjoin=course_id==prerequisite_table.c.prereq_course_id,
        backref="is_prerequisite_for"
    )

class CourseSchedule(Base):
    __tablename__ = "course_schedules"
    schedule_id = Column(Integer, primary_key=True, index=True)
    course_id = Column(String(10), ForeignKey("courses.course_id"), nullable=False)
    faculty_id = Column(Integer, ForeignKey("faculty.faculty_id"), nullable=True)
    semester = Column(String(50), nullable=False)
    days = Column(String(20), nullable=False)
    start_time = Column(Time, nullable=False)
    end_time = Column(Time, nullable=False)

    course = relationship("Course", back_populates="schedules")
    faculty = relationship("Faculty", back_populates="schedules")
    enrollments = relationship("Enrollment", back_populates="schedule")

class Enrollment(Base):
    __tablename__ = "enrollments"
    enrollment_id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"), nullable=False)
    schedule_id = Column(Integer, ForeignKey("course_schedules.schedule_id"), nullable=False)
    enrollment_date = Column(Date, default=datetime.date.today, nullable=False)

    student = relationship("Student", back_populates="enrollments")
    schedule = relationship("CourseSchedule", back_populates="enrollments")

class SystemSetting(Base):
    __tablename__ = "system_settings"
    setting_key = Column(String(50), primary_key=True, index=True)
    setting_value = Column(String(255), nullable=False)
