from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from ....db import crud
from ....schemas import schemas
from ....db.database import get_db
from ....core import security
from ....models import models

router = APIRouter()

@router.post("/", response_model=schemas.Course, status_code=201)
def create_course(
    course: schemas.CourseCreate,
    db: Session = Depends(get_db),
    current_admin: models.Admin = Depends(security.get_current_admin_user)
):
    """
    Create a new course. Admin only.
    """
    db_course = crud.get_course(db, course_id=course.course_id)
    if db_course:
        raise HTTPException(status_code=400, detail="Course ID already exists")
    return crud.create_course(db=db, course=course)

@router.put("/{course_id}", response_model=schemas.Course)
def update_course(
    course_id: str,
    course_update: schemas.CourseCreate,
    db: Session = Depends(get_db),
    current_admin: models.Admin = Depends(security.get_current_admin_user)
):
    """
    Update a course. Admin only.
    """
    db_course = crud.update_course(db, course_id=course_id, course_update=course_update)
    if db_course is None:
        raise HTTPException(status_code=404, detail="Course not found")
    return db_course

@router.delete("/{course_id}", response_model=schemas.Course)
def delete_course(
    course_id: str,
    db: Session = Depends(get_db),
    current_admin: models.Admin = Depends(security.get_current_admin_user)
):
    """
    Delete a course. Admin only.
    """
    db_course = crud.delete_course(db, course_id=course_id)
    if db_course is None:
        raise HTTPException(status_code=404, detail="Course not found")
    return db_course

@router.get("/", response_model=List[schemas.CourseWithNestedSchedules])
def read_courses(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """
    Retrieve all courses.
    """
    courses = crud.get_courses(db, skip=skip, limit=limit)
    return courses

@router.get("/{course_id}", response_model=schemas.Course)
def read_course(course_id: str, db: Session = Depends(get_db)):
    """
    Retrieve a single course by ID.
    """
    db_course = crud.get_course(db, course_id=course_id)
    if db_course is None:
        raise HTTPException(status_code=404, detail="Course not found")
    return db_course
