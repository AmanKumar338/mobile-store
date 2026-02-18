from models import Product, ProductSpecs, SpecialOffer

# Seed Products
seed_products = [
    Product(
        id="1",
        name="iPhone 15 Pro Max",
        brand="Apple",
        price=159999,
        originalPrice=169999,
        discount=6,
        image="https://images.unsplash.com/photo-1555375771-14b2a63968a9",
        rating=4.8,
        reviews=324,
        inStock=True,
        isNew=True,
        specs=ProductSpecs(
            display="6.7\" Super Retina XDR",
            processor="A17 Pro",
            ram="8GB",
            storage="256GB",
            camera="48MP + 12MP + 12MP",
            battery="4422mAh",
            os="iOS 17"
        ),
        features=["5G", "Face ID", "Wireless Charging", "Water Resistant"]
    ),
    Product(
        id="2",
        name="Samsung Galaxy S24 Ultra",
        brand="Samsung",
        price=134999,
        originalPrice=144999,
        discount=7,
        image="https://images.unsplash.com/photo-1742762379583-1a461c76f141",
        rating=4.7,
        reviews=289,
        inStock=True,
        isNew=True,
        specs=ProductSpecs(
            display="6.8\" Dynamic AMOLED 2X",
            processor="Snapdragon 8 Gen 3",
            ram="12GB",
            storage="256GB",
            camera="200MP + 50MP + 12MP + 10MP",
            battery="5000mAh",
            os="Android 14"
        ),
        features=["5G", "S Pen", "Fast Charging", "IP68"]
    ),
    Product(
        id="3",
        name="Google Pixel 8 Pro",
        brand="Google",
        price=89999,
        originalPrice=99999,
        discount=10,
        image="https://images.unsplash.com/photo-1673718423569-27ce5b3857c2",
        rating=4.6,
        reviews=198,
        inStock=True,
        isNew=False,
        specs=ProductSpecs(
            display="6.7\" LTPO OLED",
            processor="Google Tensor G3",
            ram="12GB",
            storage="128GB",
            camera="50MP + 48MP + 48MP",
            battery="5050mAh",
            os="Android 14"
        ),
        features=["5G", "AI Features", "Fast Charging", "Water Resistant"]
    ),
    Product(
        id="4",
        name="OnePlus 12",
        brand="OnePlus",
        price=64999,
        originalPrice=69999,
        discount=7,
        image="https://images.unsplash.com/photo-1761906976176-0559a6d130dd",
        rating=4.5,
        reviews=167,
        inStock=True,
        isNew=False,
        specs=ProductSpecs(
            display="6.82\" AMOLED",
            processor="Snapdragon 8 Gen 3",
            ram="12GB",
            storage="256GB",
            camera="50MP + 64MP + 48MP",
            battery="5400mAh",
            os="OxygenOS 14"
        ),
        features=["5G", "Fast Charging", "Alert Slider", "Hasselblad"]
    ),
    Product(
        id="5",
        name="Xiaomi 14 Pro",
        brand="Xiaomi",
        price=54999,
        originalPrice=59999,
        discount=8,
        image="https://images.pexels.com/photos/35147265/pexels-photo-35147265.jpeg",
        rating=4.4,
        reviews=142,
        inStock=True,
        isNew=False,
        specs=ProductSpecs(
            display="6.73\" AMOLED",
            processor="Snapdragon 8 Gen 3",
            ram="12GB",
            storage="256GB",
            camera="50MP + 50MP + 50MP",
            battery="4880mAh",
            os="HyperOS"
        ),
        features=["5G", "Fast Charging", "Leica Optics", "IP68"]
    ),
    Product(
        id="6",
        name="Vivo X100 Pro",
        brand="Vivo",
        price=89999,
        originalPrice=94999,
        discount=5,
        image="https://images.pexels.com/photos/11216260/pexels-photo-11216260.jpeg",
        rating=4.5,
        reviews=128,
        inStock=True,
        isNew=True,
        specs=ProductSpecs(
            display="6.78\" AMOLED",
            processor="MediaTek Dimensity 9300",
            ram="12GB",
            storage="256GB",
            camera="50MP + 50MP + 50MP",
            battery="5400mAh",
            os="Funtouch OS 14"
        ),
        features=["5G", "Zeiss Optics", "Fast Charging", "Premium Build"]
    ),
    Product(
        id="7",
        name="Nothing Phone 2",
        brand="Nothing",
        price=44999,
        originalPrice=49999,
        discount=10,
        image="https://images.unsplash.com/photo-1706300896423-7d08346e8dbb",
        rating=4.3,
        reviews=156,
        inStock=True,
        isNew=False,
        specs=ProductSpecs(
            display="6.7\" LTPO AMOLED",
            processor="Snapdragon 8+ Gen 1",
            ram="8GB",
            storage="128GB",
            camera="50MP + 50MP",
            battery="4700mAh",
            os="Nothing OS 2.5"
        ),
        features=["5G", "Glyph Interface", "Fast Charging", "Unique Design"]
    ),
    Product(
        id="8",
        name="Realme GT 5 Pro",
        brand="Realme",
        price=42999,
        originalPrice=46999,
        discount=9,
        image="https://images.pexels.com/photos/34241720/pexels-photo-34241720.jpeg",
        rating=4.2,
        reviews=134,
        inStock=True,
        isNew=False,
        specs=ProductSpecs(
            display="6.78\" AMOLED",
            processor="Snapdragon 8 Gen 3",
            ram="12GB",
            storage="256GB",
            camera="50MP + 8MP + 50MP",
            battery="5400mAh",
            os="Realme UI 5.0"
        ),
        features=["5G", "Fast Charging", "Gaming Mode", "Value for Money"]
    )
]

# Seed Special Offers
seed_offers = [
    SpecialOffer(
        id="1",
        title="iPhone 15 Pro - Mega Discount",
        description="Get flat ₹10,000 off on iPhone 15 Pro series",
        image="https://images.unsplash.com/photo-1555375771-14b2a63968a9",
        discount="₹10,000 OFF",
        validTill="2025-01-31",
        tag="Hot Deal"
    ),
    SpecialOffer(
        id="2",
        title="Samsung Flagship Sale",
        description="Exchange your old phone and get up to ₹15,000 off",
        image="https://images.unsplash.com/photo-1742762379583-1a461c76f141",
        discount="Up to ₹15,000",
        validTill="2025-01-25",
        tag="Exchange Offer"
    ),
    SpecialOffer(
        id="3",
        title="Festive Bonanza",
        description="Extra 5% off on all smartphones with HDFC cards",
        image="https://images.unsplash.com/photo-1706300896423-7d08346e8dbb",
        discount="5% Bank Offer",
        validTill="2025-01-20",
        tag="Bank Offer"
    )
]
