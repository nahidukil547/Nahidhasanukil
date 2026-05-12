import { Link } from "react-router-dom"
export default function ProductCard({product}){
       return(
            <>
                <div
                    key={product.id}
                    className="border rounded-xl shadow-md p-4 hover:shadow-lg transition"
                >
                    <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-40 object-cover rounded-lg"
                    />

                    <h2 className="text-lg font-semibold mt-3">
                    {product.title}
                    </h2>

                    <p className="text-sm text-gray-500">
                    {product.category}
                    </p>

                    <p className="text-sm mt-2">
                    {product.description}
                    </p>

                    <div className="flex justify-between items-center mt-4">
                    <span className="text-xl font-bold text-green-600">
                        ${product.price}
                    </span>

                    <Link to={`${product.id}`}>
                        <button className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600">
                            Read more
                        </button>
                    </Link>
                    </div>
                </div>            
            </>
       )
}