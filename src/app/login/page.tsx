// app/login/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import LoginForm from '../components/LoginForm';

export default function Login() {
  return (
    <div className="grid min-h-screen w-full grid-cols-12 overflow-hidden bg-green-900"> {/* Verde negro */}
      {/* Left Section */}
      <div className="col-span-7 flex flex-col p-8 text-white">
        <div>
           {/* <Image src="/logo-white.svg" alt="Logo" width={150} height={50} /> */} 
        </div>
        <div className="flex-1 flex items-center justify-center">
          <Image src="/hero-bg.jpg" alt="Shipping containers" width={600} height={400} className="object-contain mx-auto my-auto" /> {/* Imagen centrada */}
        </div>
        <div>
          <h1 className="my-8 text-5xl leading-tight font-bold text-white">Enter your account and discover new experiences</h1>
          <p className="mb-2 text-xl text-white">You do not have an account?</p>
          <div className="flex h-12 items-center gap-x-6">
            <Link href="/signup" className="group flex items-center justify-center rounded-lg shadow-lg font-semibold py-2 px-4 bg-green-500 text-white border-b-green-700 hover:border-0 hover:bg-green-600"> {/* Color armónico verde */}
              Sign up
            </Link>
        
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="relative col-span-5 flex rounded-tl-[44px] bg-white">
        <div className="absolute top-4 -left-4 z-0 h-full w-full rounded-tl-[44px] bg-white/50"></div>
        <div className="z-10 w-full">
          <div className="mx-auto mt-20 max-w-sm p-4 sm:p-10 lg:max-w-lg xl:max-w-xl">
            <h2 className="mb-10 text-4xl font-bold text-slate-600">Welcome to Onus!</h2>
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}