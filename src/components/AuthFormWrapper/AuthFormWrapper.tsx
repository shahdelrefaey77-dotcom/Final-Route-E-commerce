import React, { ReactNode } from 'react';

interface AuthFormWrapperProps {
  title: string;
  children: ReactNode;
}

// Add "export default" here
export default function AuthFormWrapper({ title, children }: AuthFormWrapperProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-8">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-8 text-center">{title}</h2>
        {children}
      </div>
    </div>
  );
}