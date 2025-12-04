from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..dependencies import get_db
from ..schemas import schemas
from ..db import crud
from ..core.security import get_current_user

router = APIRouter(
    prefix="/faculty",
    tags=["faculty"],
    responses={404: {"description": "Not found"}},
)

@router.get("/me", response_model=schemas.Faculty)
def read_faculty_me(current_user: schemas.User = Depends(get_current_user), db: Session = Depends(get_db)):
    if not current_user.faculty_id:
        raise HTTPException(status_code=403, detail="Not a faculty user")
    
    faculty = crud.get_faculty(db, faculty_id=current_user.faculty_id)
    if not faculty:
        raise HTTPException(status_code=404, detail="Faculty not found")
    return faculty