import { Outlet,  useNavigate } from "react-router-dom";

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
            <button onClick={PopHandel} className="border border-emerald-300 rounded-sm bg-emerald-700 ">Pop Up Button</button>
            <Outlet />
        </>
    )
}