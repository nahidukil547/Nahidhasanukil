import { Outlet } from "react-router-dom"
export default function HeroSection(){
    return(
        <>
        <div className='block'>
             <Outlet />
        </div>
        </>
    )
}