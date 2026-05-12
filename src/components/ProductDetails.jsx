
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
export default function ProductDetails(){
    const { id } = useParams();
    const productList =[
        {
            "id": 1,
            "title": "Wireless Bluetooth Headphones",
            "category": "Electronics",
            "description": "High quality wireless headphones with noise cancellation and long lasting battery performance.",
            "image": "https://images.unsplash.com/photo-1518449030710-3f6e5d2c3a3f",
            "price": 59.99
        },
        {
            "id": 2,
            "title": "Men's Casual Sneakers",
            "category": "Fashion",
            "description": "Comfortable and stylish sneakers perfect for everyday wear and light outdoor activities.",
            "image": "https://images.unsplash.com/photo-1528701800489-20be3c4b6f7b",
            "price": 45.50
        },
        {
            "id": 3,
            "title": "Smart Fitness Watch",
            "category": "Electronics",
            "description": "Track your daily activities, heart rate, and sleep patterns with this smart fitness watch.",
            "image": "https://images.unsplash.com/photo-1517433456452-f9633a875f6f",
            "price": 79.99
        },
        {
            "id": 4,
            "title": "Wooden Study Desk",
            "category": "Furniture",
            "description": "Modern wooden desk with spacious surface suitable for study, work, and home office setup.",
            "image": "https://images.unsplash.com/photo-1519710164239-da123dc03ef4",
            "price": 120.00
        },
        {
            "id": 5,
            "title": "Ceramic Coffee Mug Set",
            "category": "Home & Kitchen",
            "description": "Elegant ceramic mug set perfect for coffee, tea, and daily beverage serving needs.",
            "image": "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
            "price": 25.75
        },
        {
            "id": 6,
            "title": "Gaming Mechanical Keyboard",
            "category": "Electronics",
            "description": "RGB backlit mechanical keyboard designed for gamers with fast response and durable keys.",
            "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
            "price": 68.90
        },
        {
            "id": 7,
            "title": "Travel Backpack",
            "category": "Accessories",
            "description": "Durable and lightweight backpack with multiple compartments ideal for travel and daily commuting.",
            "image": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
            "price": 39.99
        }
        ]
    const product = productList.find( p => p.id ===Number(id) )

  if (!product) {
    return <h1>Product not found</h1>;
  }
    return(
        <>
        <div className="border rounded-xl shadow-md p-4">
            <img src={product.image} alt={product.title} />

            <h2>{product.title}</h2>

            <Link
                to={`/product/${product.id}`}
                className="text-blue-500"
            >
                View Details
            </Link>
        </div>
        </>
    )
}