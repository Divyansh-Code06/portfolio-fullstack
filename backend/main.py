import os
from datetime import timedelta
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from typing import List
from dotenv import load_dotenv
from imagekitio import ImageKit

from auth import (
    authenticate_admin,
    create_access_token,
    get_current_user,
    ACCESS_TOKEN_EXPIRE_MINUTES,
)

load_dotenv()

imagekit = ImageKit(
    private_key=os.getenv("IMAGEKIT_PRIVATE_KEY"),
)

import models
import schemas
from database import engine, get_db, SessionLocal
import auth

# Automatically create all database tables from models on startup
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Portfolio API")

# Configure CORS to accept requests from any frontend (including Vercel)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Startup Event: Create Initial Admin ---
@app.on_event("startup")
def create_initial_admin():
    db = SessionLocal()
    try:
        admin_username = os.getenv("ADMIN_USERNAME")
        admin_password = os.getenv("ADMIN_PASSWORD_HASH")
        
        if admin_username and admin_password:
            admin_user = db.query(models.User).filter(models.User.username == admin_username).first()
            if not admin_user:
                hashed_password = auth.get_password_hash(admin_password)
                new_admin = models.User(username=admin_username, hashed_password=hashed_password)
                db.add(new_admin)
                db.commit()
                print("Initial admin user created successfully!")
            else:
                print("Admin user already exists.")
    except Exception as e:
        print(f"Error creating initial admin: {e}")
    finally:
        db.close()

@app.post("/api/login")
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    """
    Accepts OAuth2 password credentials (username + password).
    Returns a JWT access token on success.
    """
    user = authenticate_admin(form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=401,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = create_access_token(
        data={"sub": user},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
    )
    return {"access_token": access_token, "token_type": "bearer"}

# --- Project Endpoints ---

@app.get("/projects", response_model=List[schemas.Project])
def read_projects(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    projects = db.query(models.Project).offset(skip).limit(limit).all()
    return projects

@app.post("/projects", response_model=schemas.Project)
def create_project(project: schemas.ProjectCreate, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    db_project = models.Project(**project.model_dump())
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project

@app.delete("/projects/{project_id}")
def delete_project(project_id: int, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    db_project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not db_project:
        raise HTTPException(status_code=404, detail="Project not found")
    db.delete(db_project)
    db.commit()
    return {"message": "Project deleted successfully"}

# --- Education Endpoints ---

@app.get("/education", response_model=List[schemas.Education])
def read_education(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    education = db.query(models.Education).offset(skip).limit(limit).all()
    return education

@app.post("/education", response_model=schemas.Education)
def create_education(education: schemas.EducationCreate, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    db_education = models.Education(**education.model_dump())
    db.add(db_education)
    db.commit()
    db.refresh(db_education)
    return db_education

@app.delete("/education/{education_id}")
def delete_education(education_id: int, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    db_education = db.query(models.Education).filter(models.Education.id == education_id).first()
    if not db_education:
        raise HTTPException(status_code=404, detail="Education not found")
    db.delete(db_education)
    db.commit()
    return {"message": "Education deleted successfully"}

# --- Certification Endpoints ---

@app.get("/certifications", response_model=List[schemas.Certification])
def read_certifications(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    certifications = db.query(models.Certification).offset(skip).limit(limit).all()
    return certifications

@app.post("/certifications", response_model=schemas.Certification)
def create_certification(certification: schemas.CertificationCreate, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    db_certification = models.Certification(**certification.model_dump())
    db.add(db_certification)
    db.commit()
    db.refresh(db_certification)
    return db_certification

@app.delete("/certifications/{cert_id}")
def delete_certification(cert_id: int, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    db_cert = db.query(models.Certification).filter(models.Certification.id == cert_id).first()
    if not db_cert:
        raise HTTPException(status_code=404, detail="Certification not found")
    db.delete(db_cert)
    db.commit()
    return {"message": "Certification deleted successfully"}

# --- Skills Endpoints ---

@app.get("/skills", response_model=List[schemas.SkillCategory])
def read_skills(db: Session = Depends(get_db)):
    categories = db.query(models.SkillCategory).all()
    return categories

@app.post("/skills", response_model=schemas.SkillCategory)
def create_skill_category(category: schemas.SkillCategoryCreate, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    db_category = models.SkillCategory(title=category.title, icon_name=category.icon_name)
    db.add(db_category)
    db.commit()
    db.refresh(db_category)
    
    for skill_name in category.skills:
        db_skill = models.Skill(name=skill_name, category_id=db_category.id)
        db.add(db_skill)
    db.commit()
    db.refresh(db_category)
    return db_category

@app.put("/skills/{category_id}", response_model=schemas.SkillCategory)
def update_skill_category(category_id: int, category: schemas.SkillCategoryCreate, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    db_category = db.query(models.SkillCategory).filter(models.SkillCategory.id == category_id).first()
    if not db_category:
        raise HTTPException(status_code=404, detail="Skill Category not found")
        
    db_category.title = category.title
    db_category.icon_name = category.icon_name
    
    # Delete existing skills for this category
    db.query(models.Skill).filter(models.Skill.category_id == category_id).delete()
    
    # Add new skills
    for skill_name in category.skills:
        db_skill = models.Skill(name=skill_name, category_id=db_category.id)
        db.add(db_skill)
        
    db.commit()
    db.refresh(db_category)
    return db_category

@app.delete("/skills/{category_id}")
def delete_skill_category(category_id: int, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    db_category = db.query(models.SkillCategory).filter(models.SkillCategory.id == category_id).first()
    if not db_category:
        raise HTTPException(status_code=404, detail="Skill Category not found")
    db.delete(db_category)
    db.commit()
    return {"message": "Skill Category deleted successfully"}

# --- Profile Settings Endpoints ---

@app.get("/profile-settings", response_model=List[schemas.ProfileSettings])
def read_profile_settings(db: Session = Depends(get_db)):
    settings = db.query(models.ProfileSettings).all()
    return settings

@app.put("/profile-settings")
def update_profile_settings(settings: schemas.ProfileSettingsCreate, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    db_settings = db.query(models.ProfileSettings).first()
    if not db_settings:
        db_settings = models.ProfileSettings(**settings.model_dump())
        db.add(db_settings)
    else:
        if settings.profile_image_url is not None:
            db_settings.profile_image_url = settings.profile_image_url
        if settings.resume_url is not None:
            db_settings.resume_url = settings.resume_url
    db.commit()
    db.refresh(db_settings)
    return db_settings

# --- ImageKit Auth Endpoint ---

@app.get("/api/imagekit-auth")
def get_imagekit_auth(current_user: str = Depends(get_current_user)):
    # Notice the added .helper right after imagekit
    auth_params = imagekit.helper.get_authentication_parameters()
    return auth_params
