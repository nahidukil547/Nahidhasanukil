import BlogCard from "./BlogCard"

export default function Blogs(){
    const BlogList = 
    [{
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
    return(
        <>
            <h1>
                List of Blogs
            </h1>
            <div className="container">
                <div className="w-full">
                    <BlogCard Blogs={BlogList} />
                </div>
            </div>
        </>
    )
}