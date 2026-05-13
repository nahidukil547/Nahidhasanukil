import { Outlet,Link,  useNavigate } from "react-router-dom";

export default function BlogsSection(){
    const navigate = useNavigate()
    const PopHandel = ()=>{

        navigate('/products')
    } 
    return ( 
        <>
            <h1>
                Blog Section
            </h1>
            <button onClick={PopHandel} className="border border-emerald-300 rounded-sm bg-emerald-700 ">Product Button</button>
            <nav>
                <h1>Blog Category List</h1>
                <ul>
                    <Link to={'tech'}>
                        Tech and Gadgets 
                    </Link> |  
                    <Link to={'decoration'}>
                         Home Decoration
                    </Link>
                </ul>
            </nav>
            <Outlet />
        </>
    )
}