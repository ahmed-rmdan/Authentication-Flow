'use client'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {z}  from 'zod'
import { useForm,SubmitHandler } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import {BASE_URL} from "@/lib/baseurl"


export default function Register(){
const router=useRouter()
const schema=z.object({
    name:z.string().min(3,{message:'min length should be 3'}).max(50,{message:'max length should be 50'}),
    mobile:z.string().min(10,{message:'min length should be 10'}).max(15,{message:'max length should be 15'}),
  password:z.string().min(6,{message:'min length should be 5'}).max(20,{message:'max length should be 20'}),
  password_confirmation:z.string().min(6,{message:'min length should be 5'}).max(20,{message:'max length should be 20'}),
  email:z.email(),
  mobile_country_code:z.string().min(1,{message:'country code is required'})
})

type formfield=z.infer<typeof schema>

const {setError,formState:{isSubmitting,errors},handleSubmit,register}=useForm<formfield>({
  resolver:zodResolver(schema),
  defaultValues:{
    name:'',
    password:'',
    password_confirmation:'',
    email:'',
    mobile:'',
    mobile_country_code:''
  }
})

const onsubmit:SubmitHandler<formfield>=async(form)=>{
        if(form.password!==form.password_confirmation){
          setError('password_confirmation',{type:'manual',message:'password are not similar'})
          return
        }

  try{
         const res= await fetch(`${BASE_URL}/auth/register`,{
         method:'POST',
       headers:{    'Content-Type': 'application/json'},
                    body:JSON.stringify(
                         {name:form.name,mobile:form.mobile,mobile_country_code:form.mobile_country_code,
                          password:form.password,email:form.email}
                    )
             })
             const data=await res.json()
             if(!res.ok){
              throw new Error(data.message as string)
             }
   
             router.push('/auth/login')
             toast.success('you have been registered')
 
  }catch(err){
    const errmesg=err instanceof Error? err.message:'unexpected error'
    setError('root',{type:'manual',message:errmesg})
  }

}

  return(
    <div className=" flex items-center justify-center mt-10  w-full bg-[#e5e7eb]  text-[3px] sm:text-[4px]   lg:text-[4px]  xl:text-[4px] 2xl:text-[4.5px] " >
         
         <div className="flex flex-col items-center justify-start bg-white  p-4 sm:p-6 m-12 w-full sm:w-[85%] xl:w-[55%] 2xl:w-[50%] rounded-2xl gap-[25px] ">
            <h1 className="w-full underline font-extrabold text-main text-[8em] text-center">Register</h1>
             <form className="flex flex-col items-center w-[100%] sm:w-[70%] lg:w-[60%] gap-[15px] text-[3em]" onSubmit={handleSubmit(onsubmit)}>
                      <Label className="self-start">FullName</Label>
                     <Input type="text" placeholder="Enter your full name" {...register('name')} required />
                      <Label className="self-start">Email</Label>
                    <Input type="email" placeholder=" @email.com" {...register('email')} required />
                    {errors.email&&<p className="text-red-500 font-semibold self-start"> *{errors.email?.message}</p>}

                    {errors.name&&<p className="text-red-500 font-semibold self-start"> *{errors.name?.message}</p>}                       
                    <Label className="self-start">Password</Label>
                   <Input type="password" placeholder="password" {...register('password')} required />
                    { errors.password&&<p className="text-red-500 font-semibold self-start"> *{errors.password?.message}</p> }
                   <Label className="self-start">Rewrite Password</Label>                  
                    <Input type="password" placeholder="rewrite password" {...register('password_confirmation')} required />
                    {errors.password_confirmation&&<p className="text-red-500 font-semibold self-start"> *{errors.password_confirmation?.message}</p>}
                
                      <Label className="self-start">Country Code</Label>
                   <Input type="text" placeholder="country code" {...register('mobile_country_code')} required />
                     {errors.mobile_country_code&&<p className="text-red-500 font-semibold self-start"> *{errors.mobile_country_code?.message}</p>}
                    <Label className="self-start">Phone Number</Label>
                   <Input type="text" placeholder="phone number" {...register('mobile')} required />
                     {errors.mobile&&<p className="text-red-500 font-semibold self-start"> *{errors.mobile?.message}</p>}
                    <Button type="submit" className="mt-4 border-2 border-black font-bold sm:text-[1.3em] w-[35%] sm:w-[25%]
                     hover:bg-gray-500 hover:cursor-pointer">{isSubmitting?'..Submitting':'Sumbit'}</Button>
                   
             </form>

         </div>
         
        
    </div>
  )

}