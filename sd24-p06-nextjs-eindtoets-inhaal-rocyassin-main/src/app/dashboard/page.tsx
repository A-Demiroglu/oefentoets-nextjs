import { prisma } from "@/lib/prisma";
import { BarChart } from "@/components/BarChart";
import Card from "@/components/ui/GameCard";

async function getGames() {
    const games = await prisma.game.findMany();

    return games;
}


export default async function dashboardPage() {
    const games = await getGames();

    const labels = [];
    const values = [];

    for (let i = 0; i < games.length; i++) {
        const game = games[i];
        labels.push(game.title);
        values.push(game.sales);
    }

    const data = {
        labels: labels,
        datasets: [{ label: 'Sales', data: values }]
    };
    const lowSalesQuantity = games.filter(p => p.sales < 20).length;

    return(
        <div>
             <div className="min-h-screen  p-8">
            <h1 className="text-3xl font-bold mb-8 ">Dashboard</h1>
            <p className="">Welkom bij de dashbord</p>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-4 '>
                <div></div>
                <Card title="Huidige verkoopaantallen"><BarChart data={data}></BarChart></Card>
                <div></div>
            </div>
        </div>
        </div>
    )
}