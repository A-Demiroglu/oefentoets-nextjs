import { prisma } from "@/lib/prisma";
import Card from "@/components/ui/GameCard";
import { SearchGame } from '@/components/SearchGame';

async function getGames() {
    const games = await prisma.game.findMany();

    return games;
}


export default async function gamesPage() {

    const games = await getGames();

    return(
        <div className="dark:border-zinc-800">
            <h1 className="font-bold text-lg">Games</h1>
            <SearchGame games={games}></SearchGame>
        </div>
    );
}