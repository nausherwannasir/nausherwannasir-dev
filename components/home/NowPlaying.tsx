/** A nod to the music production on his resume — and to OS1's little red card. */
const BARS = [0.5, 0.9, 0.35, 1, 0.65, 0.8, 0.45];

export function NowPlaying() {
  return (
    <div className="band-red flex items-center gap-4 rounded-[14px] px-5 py-4 text-cream">
      <div aria-hidden="true" className="flex h-8 items-end gap-[3px]">
        {BARS.map((h, i) => (
          <span
            key={i}
            className="eq-bar w-[3px] rounded-full bg-cream"
            style={{
              height: `${Math.round(h * 32)}px`,
              animationDelay: `${i * 0.13}s`,
            }}
          />
        ))}
      </div>

      <div>
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-cream/70">
          In the DAW right now
        </p>
        <p className="zine-body text-cream">
          Something with far too much reverb on it
        </p>
      </div>
    </div>
  );
}
