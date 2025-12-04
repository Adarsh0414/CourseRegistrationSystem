from sqlalchemy.orm import Session
from ..models import models
from ..schemas import schemas
from passlib.context import CryptContext

# Hashing utility
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

# --- User/Student CRUD ---

def get_student_by_email(db: Session, email: str):
    return db.query(models.Student).filter(models.Student.email == email).first()

def get_student(db: Session, student_id: int):
    return db.query(models.Student).filter(models.Student.student_id == student_id).first()

def get_students(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Student).offset(skip).limit(limit).all()

def create_student(db: Session, student: schemas.StudentCreate):
    hashed_password = get_password_hash(student.password)
    db_student = models.Student(
        email=student.email, 
        name=student.name,
        hashed_password=hashed_password,
        major_dept_id=student.major_dept_id
    )
    db.add(db_student)
    db.commit()
    db.refresh(db_student)
    return db_student

# --- Course CRUD ---

def get_course(db: Session, course_id: str):
    return db.query(models.Course).filter(models.Course.course_id == course_id).first()

def get_courses(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Course).offset(skip).limit(limit).all()

def create_course(db: Session, course: schemas.CourseCreate):
    db_course = models.Course(**course.dict())
    db.add(db_course)
    db.commit()
    db.refresh(db_course)
    return db_course

def update_course(db: Session, course_id: str, course_update: schemas.CourseCreate):
    db_course = get_course(db, course_id)
    if not db_course:
        return None
    
    for var, value in vars(course_update).items():
        setattr(db_course, var, value) if value else None

    db.add(db_course)
    db.commit()
    db.refresh(db_course)
    return db_course

def delete_course(db: Session, course_id: str):
    db_course = get_course(db, course_id)
    if not db_course:
        return None
    db.delete(db_course)
    db.commit()
    return db_course

# --- Generic User Getters for Authentication ---

def get_user_by_email(db: Session, email: str):
    # This is a generic function that can check multiple user tables
    user = db.query(models.Student).filter(models.Student.email == email).first()
    if user:
        return user
    user = db.query(models.Faculty).filter(models.Faculty.email == email).first()
    if user:
        return user
    user = db.query(models.Admin).filter(models.Admin.email == email).first()
    if user:
        return user
    return None

# --- Enrollment CRUD ---

def get_enrollment(db: Session, student_id: int, schedule_id: int):
    return db.query(models.Enrollment).filter(
        models.Enrollment.student_id == student_id,
        models.Enrollment.schedule_id == schedule_id
    ).first()

def create_enrollment(db: Session, enrollment: schemas.EnrollmentCreate):
    db_enrollment = models.Enrollment(
        student_id=enrollment.student_id,
        schedule_id=enrollment.schedule_id
    )
    db.add(db_enrollment)
    db.commit()
    db.refresh(db_enrollment)
    return db_enrollment

def get_enrollments_by_student(db: Session, student_id: int):
    return db.query(models.Enrollment).filter(models.Enrollment.student_id == student_id).all()

def get_faculty_assigned_courses(db: Session, faculty_id: int):
    return db.query(models.Course).filter(models.Course.faculty_id == faculty_id).all()

def get_faculty(db: Session, faculty_id: int):
    return db.query(models.Faculty).filter(models.Faculty.faculty_id == faculty_id).first()

def get_faculty_courses_with_enrollments(db: Session, faculty_id: int):
    courses = db.query(models.Course).filter(models.Course.faculty_id == faculty_id).all()
    
    result = []
    for course in courses:
        course_schedules = []
        for schedule in course.schedules: # Access the relationship
            enrollments = []
            for enrollment in schedule.enrollments: # Access the relationship
                student = db.query(models.Student).filter(models.Student.student_id == enrollment.student_id).first()
                if student:
                    enrollments.append(schemas.Student.from_orm(student)) # Use Pydantic schema for student
            
            course_schedules.append({
                "schedule_id": schedule.schedule_id,
                "room": schedule.room,
                "start_time": schedule.start_time.isoformat() if schedule.start_time else None,
                "end_time": schedule.end_time.isoformat() if schedule.end_time else None,
                "days": schedule.days,
                "enrolled_students": enrollments
            })
        
        result.append({
            "course_id": course.course_id,
            "name": course.name,
            "code": course.code,
            "description": course.description,
            "credits": course.credits,
            "semester": course.semester,
            "capacity": course.capacity,
            "schedules": course_schedules
        })
    return result


