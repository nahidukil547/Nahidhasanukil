import { useContext, useState } from "react";
import { AuthContext } from "./AuthContext";
function LoginForm(){
    const [name, setName] = useState('')
    const {user, Login} = useContext(AuthContext)
    function handleSubmit(event){
        event.preventDefault();
        Login(name)
    }
    return (
        <>
        <div>
            <form onSubmit={handleSubmit} >
                <h3 className="text-3xl">Submit Form</h3>
                <div className="m-4">
                    <label htmlFor="">Email </label> 
                   <input type="text" placeholder="Name" 
                   value={name} 
                   onChange={(e)=> setName(e.target.value)}
                   className="border-2 border-amber-400 pl-2" />
                </div>
                
                
                <button type="submit">Submit</button>
            </form>
                { !user.isAuth &&             
                    <a><button>Sign Up</button> </a>  
                }
                { user.isAuth && 
                    <p>
                        {user.name} is Login now
                    </p>
                }
        </div>
        </>
    )
}

export default LoginForm