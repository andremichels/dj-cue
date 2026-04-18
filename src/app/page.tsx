import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 font-sans text-zinc-50">
      <main className="flex w-full max-w-3xl flex-col items-center gap-8 px-6 py-20 text-center">
        {/* Logo / Title */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600 text-3xl font-bold">
            🎧
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-white">
            DJ Cue
          </h1>
          <p className="max-w-md text-lg text-zinc-400">
            Intelligent track compatibility scoring for seamless DJ sets.
            Build perfect transitions between tracks.
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3">
          {["BPM Matching", "Key Compatibility", "Energy Flow", "Smart Playlists"].map((f) => (
            <span
              key={f}
              className="rounded-full border border-zinc-700 px-4 py-1.5 text-sm text-zinc-300"
            >
              {f}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/tracks"
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-violet-600 px-8 text-sm font-medium text-white transition-colors hover:bg-violet-500"
          >
            Browse Tracks
          </Link>
          <Link
            href="/playlists"
            className="flex h-12 items-center justify-center gap-2 rounded-full border border-zinc-700 px-8 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
          >
            View Playlists
          </Link>
        </div>

        {/* Placeholder stats */}
        <div className="grid w-full max-w-sm grid-cols-3 gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
          {[
            { label: "Tracks", value: "0" },
            { label: "Playlists", value: "0" },
            { label: "Connections", value: "0" },
          ].map(({ label, value }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-2xl font-bold text-white">{value}</span>
              <span className="text-xs text-zinc-500">{label}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
