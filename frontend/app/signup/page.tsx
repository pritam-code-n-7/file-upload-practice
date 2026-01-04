import React from "react";
import Link from "next/link";

import { SignupForm } from "@/demo/signup-demo/SignupForm";
import { UserIcon } from "lucide-react";

const page = () => {
  return (
    <div className="flex flex-col justify-center items-center w-full min-h-dvh bg-linear-to-br from-purple-300 via-purple-400 to-purple-600">
      
      <div className="flex flex-col items-center justify-center gap-5">

        <div>
          <UserIcon className="text-white lg:w-16 lg:h-16 w-12 h-12" />
        </div>

        <div className="w-full px-5 space-y-2 text-center">
          <h1 className="lg:text-2xl text-xl font-semibold">Create account</h1>
          <p className="lg:text-base text-sm text-">
            Signup and register yourself!
          </p>
        </div>

        {/* <p className="lg:text-4xl text-lg font-bold">Create an Account</p> */}
        <SignupForm />

        <div className="flex gap-2 items-center text-sm">
          <p>Already have an Account?</p>
          <Link href="/login" className="text-accent hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;