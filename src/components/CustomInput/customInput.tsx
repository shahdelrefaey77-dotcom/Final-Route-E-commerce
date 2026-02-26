import React, { InputHTMLAttributes } from 'react';

interface CustomInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

// Add "export default" here
export default function CustomInput({ label, error, ...props }: CustomInputProps) {
  return (
    <div className="mb-5">
      <label htmlFor={props.id} className="block text-gray-700 text-sm font-bold mb-2">
        {label}:
      </label>
      <input
        {...props}
        className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      />
      {error && <p className="text-red-500 text-xs italic mt-1">{error}</p>}
    </div>
  );
}