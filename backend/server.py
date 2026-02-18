from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
from datetime import datetime

from models import (
    Product, ProductCreate, ProductUpdate,
    SpecialOffer, SpecialOfferCreate,
    ContactInquiry, ContactInquiryCreate,
    MessageResponse
)


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="Bhawani Mobile Center API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# Root endpoint
@api_router.get("/")
async def root():
    return {"message": "Welcome to Bhawani Mobile Center API"}


# ==================== PRODUCT ENDPOINTS ====================

@api_router.get("/products", response_model=List[Product])
async def get_products(
    brand: Optional[str] = None,
    search: Optional[str] = None,
    inStock: Optional[bool] = None
):
    """Get all products with optional filters"""
    try:
        query = {}
        
        if brand and brand != "All":
            query["brand"] = brand
        
        if search:
            query["$or"] = [
                {"name": {"$regex": search, "$options": "i"}},
                {"brand": {"$regex": search, "$options": "i"}}
            ]
        
        if inStock is not None:
            query["inStock"] = inStock
        
        products = await db.products.find(query, {"_id": 0}).to_list(1000)
        return [Product(**product) for product in products]
    except Exception as e:
        logger.error(f"Error fetching products: {str(e)}")
        raise HTTPException(status_code=500, detail="Error fetching products")


@api_router.get("/products/{product_id}", response_model=Product)
async def get_product(product_id: str):
    """Get a single product by ID"""
    try:
        product = await db.products.find_one({"id": product_id}, {"_id": 0})
        if not product:
            raise HTTPException(status_code=404, detail="Product not found")
        return Product(**product)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching product: {str(e)}")
        raise HTTPException(status_code=500, detail="Error fetching product")


@api_router.post("/products", response_model=Product)
async def create_product(product: ProductCreate):
    """Create a new product"""
    try:
        product_obj = Product(**product.dict())
        await db.products.insert_one(product_obj.dict())
        return product_obj
    except Exception as e:
        logger.error(f"Error creating product: {str(e)}")
        raise HTTPException(status_code=500, detail="Error creating product")


@api_router.put("/products/{product_id}", response_model=Product)
async def update_product(product_id: str, product_update: ProductUpdate):
    """Update a product"""
    try:
        existing_product = await db.products.find_one({"id": product_id})
        if not existing_product:
            raise HTTPException(status_code=404, detail="Product not found")
        
        update_data = {k: v for k, v in product_update.dict(exclude_unset=True).items() if v is not None}
        update_data["updatedAt"] = datetime.utcnow()
        
        await db.products.update_one(
            {"id": product_id},
            {"$set": update_data}
        )
        
        updated_product = await db.products.find_one({"id": product_id}, {"_id": 0})
        return Product(**updated_product)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating product: {str(e)}")
        raise HTTPException(status_code=500, detail="Error updating product")


@api_router.delete("/products/{product_id}", response_model=MessageResponse)
async def delete_product(product_id: str):
    """Delete a product"""
    try:
        result = await db.products.delete_one({"id": product_id})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Product not found")
        return MessageResponse(message="Product deleted successfully")
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting product: {str(e)}")
        raise HTTPException(status_code=500, detail="Error deleting product")


# ==================== SPECIAL OFFERS ENDPOINTS ====================

@api_router.get("/offers", response_model=List[SpecialOffer])
async def get_offers():
    """Get all special offers"""
    try:
        offers = await db.offers.find({}, {"_id": 0}).to_list(1000)
        return [SpecialOffer(**offer) for offer in offers]
    except Exception as e:
        logger.error(f"Error fetching offers: {str(e)}")
        raise HTTPException(status_code=500, detail="Error fetching offers")


@api_router.post("/offers", response_model=SpecialOffer)
async def create_offer(offer: SpecialOfferCreate):
    """Create a new special offer"""
    try:
        offer_obj = SpecialOffer(**offer.dict())
        await db.offers.insert_one(offer_obj.dict())
        return offer_obj
    except Exception as e:
        logger.error(f"Error creating offer: {str(e)}")
        raise HTTPException(status_code=500, detail="Error creating offer")


@api_router.delete("/offers/{offer_id}", response_model=MessageResponse)
async def delete_offer(offer_id: str):
    """Delete a special offer"""
    try:
        result = await db.offers.delete_one({"id": offer_id})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Offer not found")
        return MessageResponse(message="Offer deleted successfully")
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting offer: {str(e)}")
        raise HTTPException(status_code=500, detail="Error deleting offer")


# ==================== CONTACT ENDPOINTS ====================

@api_router.post("/contact", response_model=MessageResponse)
async def submit_contact(inquiry: ContactInquiryCreate):
    """Submit a contact inquiry"""
    try:
        inquiry_obj = ContactInquiry(**inquiry.dict())
        await db.contact_inquiries.insert_one(inquiry_obj.dict())
        return MessageResponse(
            message="Thank you for contacting us! We'll get back to you within 24 hours.",
            data={"inquiryId": inquiry_obj.id}
        )
    except Exception as e:
        logger.error(f"Error submitting contact inquiry: {str(e)}")
        raise HTTPException(status_code=500, detail="Error submitting inquiry")


@api_router.get("/contact", response_model=List[ContactInquiry])
async def get_contact_inquiries(status: Optional[str] = None):
    """Get all contact inquiries (admin)"""
    try:
        query = {}
        if status:
            query["status"] = status
        
        inquiries = await db.contact_inquiries.find(query, {"_id": 0}).sort("createdAt", -1).to_list(1000)
        return [ContactInquiry(**inquiry) for inquiry in inquiries]
    except Exception as e:
        logger.error(f"Error fetching inquiries: {str(e)}")
        raise HTTPException(status_code=500, detail="Error fetching inquiries")


# ==================== SEED DATA ENDPOINT ====================

@api_router.post("/seed-data", response_model=MessageResponse)
async def seed_data():
    """Seed initial data (products and offers)"""
    try:
        # Check if data already exists
        product_count = await db.products.count_documents({})
        if product_count > 0:
            return MessageResponse(message="Data already seeded")
        
        # Import seed data
        from seed_data import seed_products, seed_offers
        
        # Insert products
        await db.products.insert_many([p.dict() for p in seed_products])
        
        # Insert offers
        await db.offers.insert_many([o.dict() for o in seed_offers])
        
        return MessageResponse(
            message="Database seeded successfully",
            data={"products": len(seed_products), "offers": len(seed_offers)}
        )
    except Exception as e:
        logger.error(f"Error seeding data: {str(e)}")
        raise HTTPException(status_code=500, detail="Error seeding data")


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
