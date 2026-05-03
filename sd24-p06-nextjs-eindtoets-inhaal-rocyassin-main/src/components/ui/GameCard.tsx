import { ReactNode } from "react";  
import { Button } from './Button';

interface CardProps {
  title: string;
  children: ReactNode;
}

export default function Card({ title, children }: CardProps){
    return(
        <div className="bg-gray-800 rounded-lg shadow-md p-6 ">
      <h3 className="text-lg font-semibold mb-4 flex justify-between text-white">{title}</h3>
      <div>{children}</div>
      <Button>More info</Button>
    </div>
    );
}