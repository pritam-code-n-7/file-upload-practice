'use client'
import { Button } from '@/components/ui/button'
import { ImageUploadForm } from '@/demo/dashboard-demo/ImageUploadForm'
import { deleteUserSession, getUserSession } from '@/lib/session'
import { LogOutIcon } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

function Page() {
  const [user, setUser] = useState({name:""})
  const router = useRouter();

  // Fetch logged-in user session
  useEffect(()=>{
    try {
      const handleFetch = async()=>{
        const session = await getUserSession();
        if(!session.name){
          throw new Error('session not found')
        }
        setUser({name: session.name})
      }
      handleFetch();
      
    } catch (error) {
      console.error(error);  
      
    }

  },[])

  // do logout
  const doLogout = async()=>{
    await deleteUserSession();
    router.push('/login')
  }

  return (
    <div className='min-h-dvh w-full bg-linear-to-br from-purple-300 via-purple-400 to-purple-600'>
      {/* logged-in user profile */}
      <div className='p-5 flex justify-between w-full'>
        <p className='font-semibold text-xl'>Welcome, {user.name} </p>
        <Button className='flex items-center gap-2' onClick={doLogout}>Logout
          <span>
            <LogOutIcon size={27}/>
          </span>
        </Button>
      </div>

      {/* upload component */}
      <div className='flex flex-col items-center pt-20'>
      <ImageUploadForm />
      </div>
    </div>
  )
}

export default Page