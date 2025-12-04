from pydantic import BaseModel, EmailStr
from typing import List, Optional
import datetime

# --- Forward References Setup ---
# Pydantic models can refer to other models that are not yet defined.
# We will use strings for the forward references and then update them later.

# --- Base Schemas ---
class DepartmentBase(BaseModel):
    name: str

class DepartmentCreate(DepartmentBase):
    pass

class CourseBase(BaseModel):
    course_id: str
    name: str
    description: Optional[str] = None
    credits: int
    total_seats: int

class CourseCreate(CourseBase):
    department_id: int

class UserBase(BaseModel):
    name: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class StudentCreate(UserCreate):
    major_dept_id: int

class StudentUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    password: Optional[str] = None # Will be hashed before saving
    major_dept_id: Optional[int] = None

class CourseScheduleBase(BaseModel):
    semester: str
    days: str
    start_time: datetime.time
    end_time: datetime.time

class CourseScheduleCreate(CourseScheduleBase):
    course_id: str
    faculty_id: Optional[int] = None

class EnrollmentBase(BaseModel):
    student_id: int
    schedule_id: int

class EnrollmentCreate(EnrollmentBase):
    pass

class SystemSettingBase(BaseModel):
    setting_key: str
    setting_value: str

class SystemSettingCreate(SystemSettingBase):
    pass

# --- Full Schemas with Relationships ---

class Department(DepartmentBase):
    department_id: int
    
    class Config:
        orm_mode = True

class Student(UserBase):
    student_id: int
    major: Department

    class Config:
        orm_mode = True
        
class Faculty(UserBase):
    faculty_id: int
    department: Department
    
    class Config:
        orm_mode = True

class Admin(UserBase):
    admin_id: int

    class Config:
        orm_mode = True

class Course(CourseBase):
    department: Department
    schedules: List['CourseSchedule'] = []

    class Config:
        orm_mode = True

class CourseSchedule(CourseScheduleBase):
    schedule_id: int
    faculty: Optional[Faculty] = None
    course: Course

    class Config:
        orm_mode = True

# A different schedule schema for nesting inside Course to avoid circular issues
class CourseScheduleInCourse(CourseScheduleBase):
    schedule_id: int
    faculty: Optional[Faculty] = None
    class Config:
        orm_mode = True

class CourseWithNestedSchedules(CourseBase):
    department: Department
    schedules: List[CourseScheduleInCourse] = []
    class Config:
        orm_mode = True


class Enrollment(EnrollmentBase):
    enrollment_id: int
    enrollment_date: datetime.date
    student: Student
    schedule: CourseSchedule

    class Config:
        orm_mode = True

class SystemSetting(SystemSettingBase):
    class Config:
        orm_mode = True

# --- Update Forward References ---
# This resolves the circular dependency between Course and CourseSchedule
Course.update_forward_refs(CourseSchedule=CourseScheduleInCourse)


# --- Token Schemas for Authentication ---
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None