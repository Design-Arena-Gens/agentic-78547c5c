import { lifeScenes, totalDuration } from "./lifeScenes";

const Narrative = () => {
  return (
    <section className="mx-auto grid w-full max-w-5xl gap-10 rounded-3xl border border-white/10 bg-white/5 p-10 text-white/80 backdrop-blur sm:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-[0.35em] text-white/50">
            Storyboard
          </span>
          <h3 className="text-2xl font-semibold text-white sm:text-3xl">
            The narrative beats behind the moving image
          </h3>
          <p>
            Each act in the canvas animation is rooted in a feeling: curiosity,
            momentum, generosity, and wisdom. Read the script while the motion
            plays to connect the visuals with the meaning you want to carry.
          </p>
        </div>

        <ol className="flex flex-col gap-6">
          {lifeScenes.map((scene, index) => {
            const elapsedBefore = lifeScenes
              .slice(0, index)
              .reduce((sum, item) => sum + item.duration, 0);
            const timestamp = Math.round(elapsedBefore);
            return (
              <li
                key={scene.id}
                className="rounded-2xl border border-white/5 bg-white/5 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
              >
                <div className="flex items-center justify-between gap-4 text-sm uppercase tracking-[0.3em] text-white/60">
                  <span>{scene.subtitle}</span>
                  <span>{timestamp.toString().padStart(2, "0")}s</span>
                </div>
                <h4 className="mt-4 text-xl font-semibold text-white">
                  {scene.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {scene.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/50">
                  <span className="rounded-full border border-white/15 px-3 py-1">
                    Duration · {scene.duration}s
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1">
                    Palette · {scene.gradient[0]} → {scene.gradient[1]}
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1">
                    Motif · {scene.motif}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="flex flex-col gap-6 rounded-2xl border border-white/5 bg-black/30 p-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-[0.35em] text-white/50">
            Use The Film
          </span>
          <p className="text-sm leading-relaxed text-white/70">
            Hit record to export the animation, add a voiceover, or score it
            with your own soundtrack. The journey is {totalDuration} seconds
            long—perfect for a succinct social post or reflection prompt.
          </p>
        </div>
        <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/10 p-5 text-sm text-white/70">
          <span className="text-xs uppercase tracking-[0.35em] text-white/50">
            Reflection Prompts
          </span>
          <ul className="flex flex-col gap-3">
            <li>
              Childhood Wonder: What detail from your earliest memories still
              feels luminous today?
            </li>
            <li>
              Becoming: Which choice opened a door you did not know existed?
            </li>
            <li>
              Contribution: Who benefits from the work of your hands right now?
            </li>
            <li>
              Reflection: What legacy do you hope the future skygazers notice?
            </li>
          </ul>
        </div>
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/0 p-5 text-sm text-white/75">
          Layer your own footage, interviews, or family archives over this
          abstract film to create a deeply personal story about the life you are
          celebrating.
        </div>
      </div>
    </section>
  );
};

export default Narrative;
