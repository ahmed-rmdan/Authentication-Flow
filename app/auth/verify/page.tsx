'use client'

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
export default function VerifyPage() {
const [code,setcode]=useState<string>('')
const route=useRouter()

async function onsubmit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault()
    if(code===''){
        return
    }
    const token=localStorage.getItem('token')
    if(!token){
        return
    }
    try{
        const res= await fetch('/api/auth/verify',{
            method:'POST',
            headers:{   
                 'Content-Type': 'application/json',
                 'Authorization': `Bearer ${token}`
            },
            body:JSON.stringify({code,token})
        })
        const data=await res.json()
        if(!res.ok){
            throw new Error(data.message as string)
        }
        route.push('/user/dashboard')
    }catch(err){
        const errmes= err instanceof Error? err.message:'somthing went wrong'
        toast.error(errmes)
    }

}

    return(    <div className=" flex items-center justify-center mt-20  w-full bg-[#e5e7eb]  
    text-[3px] sm:text-[4px]   lg:text-[4px]  xl:text-[4px] 2xl:text-[4.5px] " >
         
         <div className="flex flex-col items-center justify-start bg-white w-full p-4  sm:p-10 m-4 sm:w-[85%] xl:w-[55%] 2xl:w-[50%] rounded-2xl gap-[25px] ">
            <h1 className="w-full underline font-extrabold text-main text-[8em] text-center">Verify Your Account</h1>
             <form onSubmit={onsubmit} className="flex flex-col items-center w-[100%] sm:w-[70%] lg:w-[60%] gap-[15px] text-[3em]" >
                      <Label className="self-start">Verification Code</Label>
                     <Input type="text" placeholder="Enter your verification code" value={code} onChange={(e)=>setcode(e.target.value)} required />
                 <Button type="submit"  className= "  border-2 border-black w-[50%] hover:cursor-pointer hover:bg-gray-500 ">
                         Verify
                  </Button>                 
                   
             </form>

         </div>
         
        
    </div>
    )


}