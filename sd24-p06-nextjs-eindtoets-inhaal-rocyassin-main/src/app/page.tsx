import ResourceLinks from "@/components/ResourceLinks";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="p-8">
        <ResourceLinks />
      </main>
    </div>
  );
}
