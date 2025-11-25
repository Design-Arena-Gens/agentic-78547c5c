import LifeVideo from "@/components/LifeVideo";
import Narrative from "@/components/Narrative";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 pb-24 pt-12 sm:px-10 lg:pt-16">
        <header className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm uppercase tracking-[0.35em] text-white/60">
            Living Tapestry
          </span>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            A cinematic journey through the chapters of life
          </h1>
          <p className="text-balance text-lg text-white/70 sm:text-xl">
            Watch the arc of a human lifetime unfold across four evocative
            scenes, each blending color, motion, and words into a single living
            film. Record the animation and keep the story that resonates with
            your own path.
          </p>
        </header>

        <LifeVideo />
        <Narrative />

        <footer className="mx-auto mt-8 w-full max-w-4xl rounded-2xl bg-white/5 p-8 text-center text-sm text-white/50 backdrop-blur">
          Crafted with Next.js and modern web animation. Download your personal
          copy to remix, narrate, or share your own perspective on what makes
          life extraordinary.
        </footer>
      </div>
    </div>
  );
}
