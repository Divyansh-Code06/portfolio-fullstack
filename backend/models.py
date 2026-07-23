from sqlalchemy import Column, Integer, String, Text, ForeignKey
from sqlalchemy.orm import relationship
from database import Base

class Project(Base):
    __tablename__ = 'projects'
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    tech_stack = Column(String(500), nullable=False)
    description = Column(Text, nullable=False)
    image_url = Column(String(500), nullable=False)
    live_link = Column(String(500), nullable=True)
    github_link = Column(String(500), nullable=True)


class Education(Base):
    __tablename__ = 'education'
    
    id = Column(Integer, primary_key=True, index=True)
    year_range = Column(String(100), nullable=False)
    degree_title = Column(String(255), nullable=False)
    institution = Column(String(255), nullable=False)
    score = Column(String(100), nullable=True)


class Certification(Base):
    __tablename__ = 'certifications'
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    issuer = Column(String(255), nullable=False)
    type = Column(String(100), nullable=False)
    image_url = Column(String(500), nullable=False)
    verify_link = Column(String(500), nullable=True)


class SkillCategory(Base):
    __tablename__ = 'skill_categories'
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), nullable=False)
    icon_name = Column(String(100), nullable=False, default="Code2")

    
    # One-to-Many Relationship
    # A single category can have many skills. 'cascade="all, delete-orphan"' ensures
    # that if a category is deleted, all of its associated skills are automatically deleted too.
    skills = relationship("Skill", back_populates="category", cascade="all, delete-orphan")


class Skill(Base):
    __tablename__ = 'skills'
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    # The Foreign Key points to the parent table (skill_categories.id)
    category_id = Column(Integer, ForeignKey('skill_categories.id'), nullable=False)
    
    # Back-populates tells SQLAlchemy to sync changes automatically with the SkillCategory model
    category = relationship("SkillCategory", back_populates="skills")


class ProfileSettings(Base):
    __tablename__ = 'profile_settings'
    
    id = Column(Integer, primary_key=True, index=True)
    profile_image_url = Column(String(500), nullable=True)
    resume_url = Column(String(500), nullable=True)


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True)
    hashed_password = Column(String(255))