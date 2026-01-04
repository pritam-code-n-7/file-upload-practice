import React from "react";
import Link from "next/link";

import { LoginForm } from "@/demo/login-demo/LoginForm";
import { UserIcon } from "lucide-react";

const page = () => {
  return (
    <div className="flex flex-col justify-center items-center w-full min-h-dvh 
    bg-linear-to-br from-purple-300 via-purple-400 to-purple-600">  

      <div className="flex flex-col items-center justify-center gap-5">

         <div>
          <UserIcon className="text-white lg:w-16 lg:h-16 w-12 h-12" />
        </div>


         <div className="w-full px-5 space-y-2 text-center">
          <h1 className="lg:text-2xl text-xl font-semibold">Welcome back</h1>
          <p className="lg:text-base text-sm text-">
            Sign in to your account to continue!
          </p>
        </div>
        <LoginForm />

        <div className="flex gap-2 items-center text-sm">
          <p>Dont have an Account?</p>
          <Link href="/signup" className="text-accent hover:underline ">
            Signup
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;