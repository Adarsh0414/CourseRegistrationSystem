from fastapi import APIRouter

from .endpoints import auth, students, courses, enrollment, faculty

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(students.router, prefix="/students", tags=["students"])
api_router.include_router(courses.router, prefix="/courses", tags=["courses"])
api_router.include_router(enrollment.router, prefix="/enroll", tags=["enrollment"])
api_router.include_router(faculty.router, prefix="/faculty", tags=["faculty"])
