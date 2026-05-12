import { Link } from "react-router-dom";

export default function BlogCard({ Blogs }) {
    return (
        <div className="flex grid-cols-2 md:grid-cols-4 flex-wrap-reverse gap-6 ">
            
            {Blogs.map((blog) => (

                <div
                    key={blog.id}
                    className="w-80 bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
                >

                    {/* Thumbnail */}
                    <div className="h-56 overflow-hidden">
                        <img
                            src={blog.thumbnail}
                            alt={blog.title}
                            className="w-full h-full object-cover hover:scale-105 transition duration-300"
                        />
                    </div>

                    {/* Content */}
                    <div className="p-5">

                        {/* Category */}
                        <span className="inline-block px-3 py-1 text-sm bg-blue-700 text-blue-100 rounded-full mb-3">
                            {blog.category}
                        </span>

                        {/* Title */}
                        <h2 className="text-2xl font-bold text-gray-100 mb-3">
                            {blog.title}
                        </h2>

                        {/* Description */}
                        <p className="text-gray-600 mb-4">
                            {blog.short_description}
                        </p>

                        {/* Footer */}
                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm text-gray-500">
                                    By {blog.author}
                                </p>

                                <p className="text-xs text-gray-400">
                                    {blog.created_at}
                                </p>
                            </div>

                            <Link to={`${blog.slug}`} className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
                                Read More
                            </Link>

                        </div>

                    </div>

                </div>
            ))}
        </div>
    )
}