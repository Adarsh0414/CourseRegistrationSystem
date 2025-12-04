from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from ....db import crud
from ....schemas import schemas
from ....core import security
from ....models import models
from ....db.database import get_db

router = APIRouter()

@router.get("/me/enrollments", response_model=List[schemas.Enrollment])
def read_student_enrollments(
    db: Session = Depends(get_db),
    current_user: models.Student = Depends(security.get_current_user)
):
    """
    Retrieve enrollments for the current student.
    """
    if not isinstance(current_user, models.Student):
        raise HTTPException(status_code=403, detail="Not a student")
    
    enrollments = crud.get_enrollments_by_student(db, student_id=current_user.student_id)
    return enrollments

@router.post("/", response_model=schemas.Student)
def create_student(student: schemas.StudentCreate, db: Session = Depends(get_db)):
    """
    Create a new student.
    """
    db_student = crud.get_student_by_email(db, email=student.email)
    if db_student:
        raise HTTPException(status_code=400, detail="Email already registered")
    return crud.create_student(db=db, student=student)

@router.get("/", response_model=List[schemas.Student])
def read_students(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """
    Retrieve all students.
    """
    students = crud.get_students(db, skip=skip, limit=limit)
    return students

@router.get("/{student_id}", response_model=schemas.Student)
def read_student(student_id: int, db: Session = Depends(get_db)):
    """
    Retrieve a single student by ID.
    """
    db_student = crud.get_student(db, student_id=student_id)
    if db_student is None:
        raise HTTPException(status_code=404, detail="Student not found")
    return db_student
