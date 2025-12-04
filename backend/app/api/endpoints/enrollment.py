from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from ...db import crud
from ...schemas import schemas
from ...core import security
from ...db.database import get_db
from ...models import models

router = APIRouter()

@router.post("/", status_code=status.HTTP_201_CREATED)
def enroll_in_course(
    enrollment: schemas.EnrollmentCreate, 
    db: Session = Depends(get_db), 
    current_user: models.Student = Depends(security.get_current_user)
):
    """
    Enroll a student in a course.
    """
    # Ensure the logged-in user is the one being enrolled
    if current_user.student_id != enrollment.student_id:
        raise HTTPException(status_code=403, detail="You can only enroll yourself.")

    # --- 1. Check for time conflicts ---
    # This logic needs to be implemented in crud.py
    # For now, we will skip this for simplicity and assume no conflicts.
    
    # --- 2. Check for prerequisites ---
    # This logic also needs to be implemented in crud.py
    
    # --- 3. Check for seat availability ---
    schedule = db.query(models.CourseSchedule).filter(models.CourseSchedule.schedule_id == enrollment.schedule_id).first()
    if not schedule:
        raise HTTPException(status_code=404, detail="Course schedule not found.")
        
    enrolled_count = db.query(models.Enrollment).filter(models.Enrollment.schedule_id == enrollment.schedule_id).count()
    if enrolled_count >= schedule.course.total_seats:
        raise HTTPException(status_code=400, detail="Course is full.")

    # --- 4. Check credit limit ---
    # This logic also needs to be implemented.
    
    # --- Create Enrollment ---
    # A basic version of enrollment creation
    db_enrollment = crud.get_enrollment(db, student_id=enrollment.student_id, schedule_id=enrollment.schedule_id)
    if db_enrollment:
        raise HTTPException(status_code=400, detail="Already enrolled in this course.")
        
    return crud.create_enrollment(db=db, enrollment=enrollment)
