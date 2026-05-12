import { useParams } from "react-router-dom"

export default function BlogDetails(){
    console.log(useParams().slug)
    const SlugId = useParams()
    const BlogList = [
        {
            "id": 1,
            "slug": "react-router-basics",
            "title": "React Router Basics",
            "author": "Nahid Ukil",
            "category": "React",
            "thumbnail": "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
            "short_description": "Learn the fundamentals of React Router and nested routing.",
            "content": "React Router is a powerful library used for routing in React applications. It allows developers to create multiple pages without refreshing the browser. Nested routes help create layouts and dashboards easily.",
            "created_at": "2026-05-12"
        },
        {
            "id": 2,
            "slug": "understanding-useeffect",
            "title": "Understanding useEffect Hook",
            "author": "Nahid Ukil",
            "category": "React Hooks",
            "thumbnail": "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
            "short_description": "A beginner friendly guide to React useEffect hook.",
            "content": "The useEffect hook is used to handle side effects in React components. It can be used for API calls, event listeners, timers, and more. Understanding dependency arrays is very important.",
            "created_at": "2026-05-10"
        },
        {
            "id": 3,
            "slug": "tailwind-css-layouts",
            "title": "Build Modern Layouts with Tailwind CSS",
            "author": "Nahid Ukil",
            "category": "CSS",
            "thumbnail": "https://images.unsplash.com/photo-1509395176047-4a66953fd231",
            "short_description": "Learn how to create responsive layouts using Tailwind CSS.",
            "content": "Tailwind CSS provides utility-first classes to rapidly build modern UI layouts. Flexbox, Grid, spacing, typography, and responsive breakpoints become much easier with Tailwind.",
            "created_at": "2026-05-08"
        },
        {
            "id": 4,
            "slug": "javascript-array-methods",
            "title": "Important JavaScript Array Methods",
            "author": "Nahid Ukil",
            "category": "JavaScript",
            "thumbnail": "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
            "short_description": "Explore useful JavaScript array methods every developer should know.",
            "content": "JavaScript array methods like map, filter, reduce, and find are essential for modern development. These methods help write cleaner and more readable code.",
            "created_at": "2026-05-06"
        }
    ]

    const blog = BlogList.find(B =>(B.slug) === SlugId.slug )
    if (!blog){
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h1 className="text-3xl font-bold text-red-500">
                    Blog Not Found
                </h1>
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-gray-900 py-12 px-4">

            <div className="max-w-5xl mx-auto bg-gray-700 rounded-3xl shadow-2xl overflow-hidden">

                {/* Thumbnail */}
                <div className="w-full h-[450px] overflow-hidden">
                    <img
                        src={blog.thumbnail}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Content */}
                <div className="p-8 md:p-12">

                    {/* Category */}
                    <span className="inline-block bg-blue-100 text-blue-600 text-sm px-4 py-2 rounded-full mb-5">
                        {blog.category}
                    </span>

                    {/* Title */}
                    <h1 className="text-4xl md:text-5xl font-black text-gray-100 leading-tight mb-6">
                        {blog.title}
                    </h1>

                    {/* Author + Date */}
                    <div className="flex items-center gap-4 mb-8 border-b border-gray-200 pb-6">

                        <div className="w-14 h-14 rounded-full bg-gray-300 flex items-center justify-center text-xl font-bold">
                            {blog.author.charAt(0)}
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-gray-100">
                                {blog.author}
                            </h3>

                            <p className="text-gray-200 text-sm">
                                Published on {blog.created_at}
                            </p>
                        </div>

                    </div>

                    {/* Short Description */}
                    <p className="text-xl text-gray-200 leading-relaxed mb-8">
                        {blog.short_description}
                    </p>

                    {/* Main Content */}
                    <div className="space-y-6 text-gray-2   00 leading-9 text-lg">

                        <p>
                            {blog.content}
                        </p>

                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                            Accusantium consequatur distinctio aspernatur molestias
                            reprehenderit doloremque voluptatem ipsa minima eaque.
                            Facilis quaerat rerum sed commodi eligendi.
                        </p>

                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                            Dolores pariatur porro provident iste reprehenderit
                            assumenda placeat illum temporibus.
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}