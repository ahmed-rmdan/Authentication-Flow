'use client'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"


import Link from "next/link"
import { useState } from "react"
import {BASE_URL} from "@/lib/baseurl"

import { useRouter } from "next/navigation"



export function CardLogin() {
const router=useRouter()

const [loading,setloading]=useState<boolean>(false)
const [error,seterror]=useState<string>('')
const [iserror,setiserror]=useState<boolean>(false)


async function onsubmit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault()
  const data=new FormData(e.currentTarget)
  console.log(data.get('username'))

  if(data.get('username')===''||data.get('password')===''){
              return
  }

 setloading(true)
  try{
    const res= await fetch(`${BASE_URL}/api/auth/login`,{
      method:'POST',
      headers:{    'Content-Type': 'application/json'},
      body:JSON.stringify({
        email:data.get('username') as string,
        password:data.get('password') as string
      })
     })
     const resdata=await res.json()
   
     if(!res.ok){
        throw new Error(resdata?.error as string)    
            }
        localStorage.setItem('token',resdata.token)
            
setloading(false)
setiserror(false)
seterror('')
 router.push('/auth/verify')
  }catch(err) {
   const errmes= err instanceof Error? err.message:'somthing went wrong'
   setiserror(true)
    seterror(errmes)
    setloading(false)
  }


}

  return (
    <Card className="w-full bg-white max-w-sm rounded-2xl">
      <CardHeader>
        <CardTitle className=" text-[5.5em]  sm:text-[4em] ">Login to your account</CardTitle>
        <CardDescription >
          Enter your Email and password below to login to your account
        </CardDescription>
        <CardAction>
          <Link  href={'/auth/register'} className=" text-main text-[6em]  sm:text-[4em] font-semibold hover:underline ">Register</Link>
        </CardAction>
      </CardHeader>
      <CardContent>

        <form onSubmit={onsubmit}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="user">Email</Label>
              <Input
                id="user"
                type="email"
                name="email"
                placeholder="enter your email"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password" >Password</Label>

              </div>
              <Input id="password" name="password" placeholder="enter your password" type="password" required />
            </div>
                 {iserror&&<p className="text-main self-center text-center w-full flex justify-center text-[3em] ">{error}</p>}
          </div>
     
          <div className="w-full mt-6">
       {    loading ?       
                 <Button type="submit"  className="w-full  text-white hover:bg-gray-500 ">
                         ..logging
                  </Button>:
                 <Button type="submit"  className= " w-full border-2 border-black  hover:cursor-pointer hover:bg-gray-500 ">
                         login
                  </Button>                  
                  }
          </div>

        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">


      </CardFooter>
    </Card>
  )
}