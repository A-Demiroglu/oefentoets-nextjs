import { Children, ReactNode } from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
}

export const Button = ({children, variant = 'primary'}: ButtonProps) =>{
  const basestyle = 'px-4 py-2 rounded font-semibold cursor-pointer';
  const variantStyle = variant === 'primary' ? 'bg-blue-500 text-white' : 'bg-gray-300 text-black'; 

    return(
        <button className={`${basestyle} ${variantStyle}`}>{children}</button>
    )
}