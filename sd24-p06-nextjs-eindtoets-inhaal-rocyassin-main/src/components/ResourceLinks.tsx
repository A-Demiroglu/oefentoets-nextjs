const resources = [
  { name: "Tailwind CSS", url: "https://tailwindcss.com/", description: "CSS framework" },
  { name: "Next.js", url: "https://nextjs.org/", description: "React framework" },
  { name: "Prisma", url: "https://www.prisma.io/", description: "Database ORM" },
  { name: "React", url: "https://react.dev/", description: "UI library" },
  { name: "Chart.js", url: "https://www.chartjs.org/", description: "Grafieken library" },
  { name: "react-chartjs-2", url: "https://react-chartjs-2.js.org/", description: "React wrapper voor Chart.js" },
];

export default function ResourceLinks() {
  return (
    <div className="flex flex-col gap-8 max-w-xl">
      <div>
        <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
          Documentatie
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Handig om bij de hand te houden tijdens het werken.
        </p>
      </div>

      <div className="grid gap-4">
        {resources.map((resource) => (
          <a
            key={resource.url}
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all"
          >
            <div>
              <h2 className="font-semibold text-black dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                {resource.name}
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {resource.description}
              </p>
            </div>
            <span className="text-zinc-400 group-hover:text-blue-500 transition-colors">
              →
            </span>
          </a>
        ))}
      </div>

      <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
        <h3 className="font-semibold text-amber-800 dark:text-amber-200 mb-1">
          Zit je vast?
        </h3>
        <p className="text-sm text-amber-700 dark:text-amber-300">
          Kijk eerst goed naar de documentatie hierboven. Probeer je probleem op te splitsen in kleinere stukjes en zoek per onderdeel naar voorbeelden. Vergeet niet om de console te checken voor foutmeldingen: in VSCode/terminal voor server componenten en in de browser (F12) voor client componenten!
        </p>
      </div>
    </div>
  );
}
