'use client';
import { useState } from 'react';
import { TextInput, Checkbox, Button, Alert } from 'flowbite-react';
import Link from 'next/link';
import Image from 'next/image';

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    if (!email || !password) setShowMessage(true);
    else {
      // Fetch a NestJS /api/login
      console.log('Logging in with', email, password);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <TextInput type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border-b border-gray-300 px-4 py-5 text-lg shadow-sm rounded-md focus:ring-green-400 focus:outline-none" />
      <div className="relative">
        <TextInput type={showPassword ? 'text' : 'password'} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border-b border-gray-300 px-4 py-5 text-lg shadow-sm rounded-md focus:ring-green-400 focus:outline-none pr-12" />
        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-gray-500 hover:text-gray-700 text-sm">
          {showPassword ? 'Hide' : 'Show'}
        </button>
      </div>
      {showMessage && <Alert color="failure" className="rounded-md shadow-sm">Email and Password is not valid!</Alert>}
      <div className="flex items-center justify-between text-sm font-medium text-gray-600">
        <label className="flex items-center space-x-2">
          <Checkbox className="rounded border-gray-300 text-green-600 shadow-sm" />
          <span>Remember me</span>
        </label>
        <Link href="/reset-password-request" className="text-green-600 hover:underline">Forgot your password</Link>
      </div>
      <Button type="submit" className="w-full bg-gradient-to-r from-green-500 to-gray-900 py-4 font-bold text-white rounded-full shadow-md hover:-translate-y-1 hover:shadow-lg">Log In</Button>
      <div className="flex items-center justify-center text-xs text-gray-400">
        <span className="w-1/5 border-b border-gray-300 lg:w-1/4"></span>
        <span className="mx-2">OR</span>
        <span className="w-1/5 border-b border-gray-300 lg:w-1/4"></span>
      </div>
      <div className="flex space-x-4">
        <Button className="flex w-1/2 items-center justify-center bg-transparent border border-gray-300 py-2 rounded-md shadow-sm hover:bg-gray-100">
          <Image src="/images/logos/microsoft.svg" alt="Microsoft" width={24} height={24} />
        </Button>
        <Button className="flex w-1/2 items-center justify-center bg-transparent border border-gray-300 py-2 rounded-md shadow-sm hover:bg-gray-100">
          <Image src="/images/logos/google.svg" alt="Google" width={24} height={24} />
        </Button>
      </div>
      <p className="mt-12 text-center text-sm text-gray-500">Don’t have an account? <Link href="/signup" className="text-green-600 hover:underline">Sign up</Link></p>
    </form>
  );
};

export default LoginForm;