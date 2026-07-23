from pydantic import BaseModel, ConfigDict
from typing import List, Optional

# Project Schemas
class ProjectBase(BaseModel):
    title: str
    tech_stack: str
    description: str
    image_url: str
    live_link: Optional[str] = None
    github_link: Optional[str] = None

class ProjectCreate(ProjectBase):
    pass

class Project(ProjectBase):
    id: int
    model_config = ConfigDict(from_attributes=True)


# Education Schemas
class EducationBase(BaseModel):
    year_range: str
    degree_title: str
    institution: str
    score: Optional[str] = None

class EducationCreate(EducationBase):
    pass

class Education(EducationBase):
    id: int
    model_config = ConfigDict(from_attributes=True)


# Certification Schemas
class CertificationBase(BaseModel):
    title: str
    issuer: str
    type: str
    image_url: str
    verify_link: Optional[str] = None

class CertificationCreate(CertificationBase):
    pass

class Certification(CertificationBase):
    id: int
    model_config = ConfigDict(from_attributes=True)


# Skill Schemas
class SkillBase(BaseModel):
    name: str
    category_id: int

class SkillCreate(SkillBase):
    pass

class Skill(SkillBase):
    id: int
    model_config = ConfigDict(from_attributes=True)


# SkillCategory Schemas
class SkillCategoryBase(BaseModel):
    title: str
    icon_name: str

class SkillCategoryCreate(SkillCategoryBase):
    skills: List[str] = []

class SkillCategory(SkillCategoryBase):
    id: int
    skills: List[Skill] = []
    model_config = ConfigDict(from_attributes=True)


# ProfileSettings Schemas
class ProfileSettingsBase(BaseModel):
    profile_image_url: Optional[str] = None
    resume_url: Optional[str] = None

class ProfileSettingsCreate(ProfileSettingsBase):
    pass

class ProfileSettings(ProfileSettingsBase):
    id: int
    model_config = ConfigDict(from_attributes=True)
