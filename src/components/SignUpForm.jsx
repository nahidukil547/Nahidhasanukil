import { useForm } from "react-hook-form"

function SignUpForm(){
   function onSubmit (data){
    alert(`The email is ${data.email} and the password is ${data.password}`)
   }
   const {register, handleSubmit, formState:{errors} }= useForm();
    return (
        <>
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <h3 className="text-3xl">Submit Form</h3>
                <div className="m-4">
                    <label htmlFor="">First Name</label> 
                   <input type="text" {...register('FirstName', {required:'First Name is required',
                    }) } placeholder="First Name" className="border-2 border-amber-400 pl-2" />
                   {errors.FirstName && <p className="text-red-500"> {errors.email.message}</p>}
                </div>
                <div className="m-4">
                    <label htmlFor="">Last Name</label> 
                   <input type="text" {...register('LastName') } placeholder="Last Name" className="border-2 border-amber-400 pl-2" />
                   {errors.LastName && <p className="text-red-500"> {errors.email.message}</p>}
                </div>
                <div className="m-4">
                    <label htmlFor="">Email </label> 
                   <input type="text" {...register('email', {required:'Email is required',
                    pattern:{
                        value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message:"Email is not valid"
                    }
                   }) } placeholder="Email" className="border-2 border-amber-400 pl-2" />
                   {errors.email && <p className="text-red-500"> {errors.email.message}</p>}
                </div>
                
                <div className="m-4">
                    <label htmlFor="">Password </label> 
                    <input type="password" {...register('password', {required:true, 
                        minLength:{
                            value:4,
                            message:'minimum required 4 index'
                        },
                        maxLength:{
                            value:12,
                            message:'max length 12'
                        }
                    }) } placeholder="Password" className="border-2 border-amber-400 pl-2" />
                    {errors.password && <p>{errors.password.message}</p>}
                </div>
                <button>Submit</button>
            </form>
            <a href="/registration/login"><button>Login</button> </a>  

        </div>
        </>
    )
}

export default SignUpForm