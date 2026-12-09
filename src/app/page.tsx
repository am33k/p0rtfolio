import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Labs } from "@/components/Labs";
import { Experience } from "@/components/Experience";

export default function Home() {
  return (
    <div className="dot-grid flex flex-1 flex-col">
      <Nav />
      <main className="flex-1">
        <Hero />
        <Labs />
        <Experience />
      </main>
    </div>
  );
}
