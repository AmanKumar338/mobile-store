from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
from datetime import datetime
import uuid

# Product Models
class ProductSpecs(BaseModel):
    display: str
    processor: str
    ram: str
    storage: str
    camera: str
    battery: str
    os: str

class Product(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    brand: str
    price: float
    originalPrice: float
    discount: int
    image: str
    rating: float
    reviews: int
    inStock: bool = True
    isNew: bool = False
    specs: ProductSpecs
    features: List[str]
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

class ProductCreate(BaseModel):
    name: str
    brand: str
    price: float
    originalPrice: float
    discount: int = 0
    image: str
    rating: float = 0.0
    reviews: int = 0
    inStock: bool = True
    isNew: bool = False
    specs: ProductSpecs
    features: List[str]

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    brand: Optional[str] = None
    price: Optional[float] = None
    originalPrice: Optional[float] = None
    discount: Optional[int] = None
    image: Optional[str] = None
    rating: Optional[float] = None
    reviews: Optional[int] = None
    inStock: Optional[bool] = None
    isNew: Optional[bool] = None
    specs: Optional[ProductSpecs] = None
    features: Optional[List[str]] = None

# Special Offer Models
class SpecialOffer(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    image: str
    discount: str
    validTill: str
    tag: str
    createdAt: datetime = Field(default_factory=datetime.utcnow)

class SpecialOfferCreate(BaseModel):
    title: str
    description: str
    image: str
    discount: str
    validTill: str
    tag: str

# Contact Models
class ContactInquiry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: str
    status: str = "new"  # new, contacted, resolved
    createdAt: datetime = Field(default_factory=datetime.utcnow)

class ContactInquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: str

# Response Models
class MessageResponse(BaseModel):
    message: str
    data: Optional[dict] = None
