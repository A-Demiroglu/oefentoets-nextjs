'use client';
import { useState } from "react";
import { Game } from "@/generated/prisma/client";
import  Card from "./ui/GameCard"
import  { Button } from "./ui/Button"

interface InputProps{
    games: Game[]; 
}

export const SearchGame = ({games} : InputProps) =>{
    const [search, setSearch] = useState('');

    function handelSearchChanges(event: any){
        setSearch(event.target.value);
    }

    const showGame = games.filter((game) => game.title.toLowerCase().includes(search.toLowerCase()));

    return(
        <div>
            <input onChange={handelSearchChanges} className="border border-black-300 p-2 rounded w-full">
            </input>
            
             <div className='mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4'>
                {showGame.map((game) =>{return(
                    <Card title={`${game.title}`} key={game.id} >
                    <p className="text-gray-400">{game.genre}</p>
                    <p className="text-green-500">{game.price}</p>
                    </Card>
                )
                })}
            </div>           
        </div>
    );
}