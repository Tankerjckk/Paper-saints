import { useRef, useState } from "react";

import logo from "../assets/logo.png";
import heroDesktop from "../assets/hero-banner-desktop.png";
import heroMobile from "../assets/hero-banner-mobile.png";
import sanctuaryPhoto from "../assets/sound-is-the-sanctuary-photo.png";
import lpCover from "../assets/lp-cover.png";

import foldingMemories from "../audio/folding-memories.mp3";

export default function Home() {
  const email = "hello@papersaints.com";
  const audioRef = useRef(null);

  const tracks = [
    {
      title: "Folding Memories",
      time: "02:14",
      file: foldingMemories,
    },
    {
      title: "Ashes in Slow Motion",
      time: "02:36",
      file: null,
    },
    {
      title: "Late Night Letters",
      time: "02:08",
      file: null,
    },
    {
      title: "Golden Hour Ghosts",
      time: "02:41",
      file: null,
    },
  ];

  const [activeTrack, setActiveTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleTrack = async (index) => {
    const track = tracks[index];

    if (!track.file) {
      if (audioRef.current) {
        audioRef.current.pause();
      }

      setActiveTrack(index);
      setIsPlaying(false);
      return;
    }

    if (activeTrack === index && isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    setActiveTrack(index);

    if (audioRef.current.src !== track.file) {
      audioRef.current.src = track.file;
    }

    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Audio playback failed:", error);
      setIsPlaying(false);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#050607] text-white">
      <section id="home" className="relative min-h-screen">
        <picture>
          <source media="(max-width: 768px)" srcSet={heroMobile} />
          <img
            src={heroDesktop}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>

        <div className="absolute inset-0 bg-black/50 md:bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/35 to-black/70" />
        <div className="absolute right-[18%] top-[35%] h-72 w-72 rounded-full bg-pink-300/[0.08] blur-[110px] md:h-96 md:w-96 md:blur-[140px]" />

        <header className="relative z-10 flex items-center justify-between px-5 py-7 md:px-14 md:py-8">
          <img
            src={logo}
            alt="Paper Saints"
            className="h-9 object-contain md:h-12"
          />

          <nav className="hidden gap-12 text-xs uppercase tracking-[0.35em] text-white/70 md:flex">
            {["Home", "Music", "About", "Services", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="transition hover:text-pink-200"
              >
                {item}
              </a>
            ))}
          </nav>

          <button className="text-xs uppercase tracking-[0.3em] transition hover:text-pink-200 md:hidden">
            Menu
          </button>
        </header>

        <div className="relative z-10 flex min-h-[calc(100vh-96px)] items-center px-5 md:min-h-[calc(100vh-110px)] md:px-20">
          <div className="max-w-3xl">
            <p className="mb-6 text-[10px] uppercase tracking-[0.32em] text-pink-200/70 md:text-xs md:tracking-[0.35em]">
              Lo-fi / Ambient / Cinematic
            </p>

            <h1 className="text-[18vw] font-black uppercase leading-[0.82] tracking-tight md:text-[8vw]">
              Paper <br /> Saints
            </h1>

            <p className="mt-8 max-w-md text-sm leading-relaxed text-white/65 md:text-base">
              Atmospheres, textures and stories. Beats for midnight minds.
            </p>

            <div className="mt-10 flex items-center gap-8">
              <a
                href="#music"
                className="border border-pink-200/35 px-6 py-4 text-xs uppercase tracking-[0.22em] text-white transition hover:bg-pink-200 hover:text-black md:px-7 md:tracking-[0.25em]"
              >
                Listen now
              </a>

              <div className="relative hidden h-px w-40 bg-gradient-to-r from-pink-200/60 to-white/10 md:block">
                <div className="absolute left-1/2 top-1/2 h-6 w-px -translate-y-1/2 bg-pink-200/40" />
              </div>
            </div>
          </div>
        </div>

        <aside className="absolute right-12 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-8 text-xs uppercase tracking-[0.25em] text-white/60 lg:flex">
          {["Spotify", "YouTube", "SoundCloud", "Bandcamp"].map((item) => (
            <span key={item} className="transition hover:text-pink-200">
              {item}
            </span>
          ))}
        </aside>
      </section>

      <section
        id="about"
        className="relative overflow-hidden border-t border-white/10 bg-[#040405] px-5 py-24 md:px-20 md:py-36"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(255,120,170,0.09),transparent_28%)]" />
        <div className="absolute left-0 top-1/2 h-px w-full bg-gradient-to-r from-transparent via-pink-200/20 to-transparent" />

        <div className="relative z-10 grid items-center gap-14 xl:grid-cols-[0.8fr_1.2fr] xl:gap-16">
          <div>
            <p className="mb-8 text-xs uppercase tracking-[0.45em] text-pink-200/55 md:mb-10">
              02 / About
            </p>

            <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-tight md:text-8xl">
              Sound is
              <br />
              the
              <br />
              <span className="text-white/45">Sanctuary.</span>
            </h2>

            <p className="mt-8 max-w-md text-sm leading-loose text-white/55 md:mt-10">
              Paper Saints is a lo-fi / ambient / cinematic producer crafting
              immersive soundscapes that blend emotion, texture and space.
            </p>

            <div className="mt-10 flex items-center gap-6 md:mt-12 md:gap-8">
              <a
                href="#music"
                className="text-xs uppercase tracking-[0.35em] text-white/70 transition hover:text-pink-200"
              >
                Read more
              </a>
              <span className="h-px w-16 bg-pink-200/35 md:w-20" />
              <span className="text-2xl text-pink-200/70">→</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-5 -top-5 h-20 w-20 border-l border-t border-pink-200/25 md:-left-10 md:-top-10 md:h-32 md:w-32" />
            <div className="absolute -bottom-5 -right-5 h-20 w-20 border-b border-r border-pink-200/25 md:-bottom-10 md:-right-10 md:h-32 md:w-32" />

            <div className="absolute -inset-4 bg-pink-200/[0.025] md:-inset-8" />

            <div className="relative overflow-hidden border border-white/10 bg-black">
              <img
                src={sanctuaryPhoto}
                alt=""
                className="h-[430px] w-full object-cover opacity-80 md:h-[560px]"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/50" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute left-6 top-6 text-[10px] uppercase tracking-[0.38em] text-pink-200/45 md:left-8 md:top-8 md:text-xs md:tracking-[0.45em]">
                Cinematic Texture
              </div>

              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between md:bottom-8 md:left-8 md:right-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-pink-200/40 md:tracking-[0.45em]">
                    Ambient / Lo-fi / Film Score
                  </p>
                  <h3 className="mt-4 max-w-xl text-3xl font-black uppercase leading-none md:text-5xl">
                    Emotion turned into atmosphere.
                  </h3>
                </div>

                <div className="hidden h-24 w-24 place-items-center rounded-full border border-pink-200/25 text-xs uppercase tracking-[0.25em] text-pink-200/55 md:grid">
                  02
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="music"
        className="relative overflow-hidden border-t border-white/10 bg-[#040405] px-5 py-24 md:px-20 md:py-36"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_48%_52%,rgba(255,120,170,0.13),transparent_30%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.035)_50%,transparent_100%)]" />

        <div className="relative z-10">
          <div className="mb-12 flex items-start justify-between md:mb-16">
            <div>
              <p className="mb-8 text-xs uppercase tracking-[0.45em] text-white/40">
                03 / Music
              </p>

              <h2 className="text-5xl font-black uppercase leading-[0.85] md:text-8xl">
                Latest
                <br />
                <span className="text-white/35">Releases</span>
              </h2>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[0.8fr_1fr] xl:grid-cols-[0.65fr_0.9fr_1fr] xl:items-stretch">
            <div className="order-2 flex flex-col justify-between border border-white/10 bg-white/[0.015] p-6 md:p-8 lg:order-1">
              <div>
                <p className="text-sm leading-loose text-white/50">
                  A selection of cinematic lo-fi fragments, late-night textures
                  and ambient stories built for headphones.
                </p>

                <div className="mt-8 h-px w-full bg-gradient-to-r from-white/50 via-white/10 to-transparent md:mt-10" />
              </div>

              <div className="mt-12 md:mt-20">
                <p className="text-[10px] uppercase tracking-[0.45em] text-pink-200/60">
                  {isPlaying ? "Now Playing" : "Selected Track"}
                </p>

                <h3 className="mt-5 text-3xl font-black uppercase leading-none tracking-[0.18em] md:text-4xl">
                  Nightfall
                  <br />
                  Tapes
                </h3>

                <p className="mt-6 text-xs uppercase tracking-[0.25em] text-white/40">
                  {tracks[activeTrack].title}
                </p>

                <button
                  onClick={() => toggleTrack(activeTrack)}
                  disabled={!tracks[activeTrack].file}
                  className="mt-8 flex w-full items-center justify-between border border-white/20 px-6 py-4 text-xs uppercase tracking-[0.28em] transition hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-40 md:mt-10 md:px-7 md:tracking-[0.32em]"
                >
                  {isPlaying ? "Pause Track" : "Listen Now"}
                  <span>{isPlaying ? "Ⅱ" : "→"}</span>
                </button>
              </div>
            </div>

            <div className="order-1 relative min-h-[360px] overflow-hidden border border-white/10 bg-black/40 p-6 md:min-h-[520px] md:p-8 lg:order-2 xl:min-h-[560px]">
              <div className="absolute inset-x-6 top-1/2 h-px bg-white/10 md:inset-x-8" />
              <div className="absolute inset-y-6 left-1/2 w-px bg-white/10 md:inset-y-8" />

              <div className="absolute left-6 top-6 text-[10px] uppercase tracking-[0.45em] text-white/35 md:left-8 md:top-8">
                Vol. 11
              </div>

              <div className="absolute bottom-6 right-6 text-[10px] uppercase tracking-[0.45em] text-white/35 md:bottom-8 md:right-8">
                {tracks[activeTrack].time}
              </div>

              <div className="relative z-10 flex h-full items-center justify-center">
                <div className="relative w-[72%] max-w-[320px] md:w-[78%] md:max-w-[360px]">
                  <div
                    className={`absolute -inset-8 rounded-full blur-3xl transition ${
                      isPlaying ? "bg-pink-300/20" : "bg-pink-300/10"
                    }`}
                  />

                  <img
                    src={lpCover}
                    alt="Nightfall Tapes"
                    className={`relative aspect-square w-full object-cover shadow-[0_0_120px_rgba(255,120,170,0.2)] transition duration-700 ${
                      isPlaying ? "scale-[1.03]" : "scale-100"
                    }`}
                  />

                  <span className="absolute -left-2 -top-2 h-6 w-6 border-l border-t border-white/70" />
                  <span className="absolute -right-2 -top-2 h-6 w-6 border-r border-t border-white/70" />
                  <span className="absolute -bottom-2 -left-2 h-6 w-6 border-b border-l border-white/70" />
                  <span className="absolute -bottom-2 -right-2 h-6 w-6 border-b border-r border-white/70" />
                </div>
              </div>
            </div>

            <div className="order-3 grid border border-white/10 bg-white/[0.015] md:grid-rows-4 lg:col-span-2 xl:col-span-1">
              {tracks.map((track, index) => {
                const active = activeTrack === index;
                const playable = Boolean(track.file);

                return (
                  <button
                    key={track.title}
                    onClick={() => toggleTrack(index)}
                    className={`group relative flex items-center gap-4 border-b border-white/10 px-5 py-5 text-left transition duration-500 last:border-b-0 md:gap-7 md:px-7 md:py-0 ${
                      active ? "bg-pink-200/[0.07]" : "hover:bg-white/[0.035]"
                    }`}
                  >
                    {active && (
                      <div className="absolute inset-y-0 left-0 w-1 bg-pink-200" />
                    )}

                    <span
                      className={`text-3xl font-black md:text-4xl ${
                        active ? "text-pink-200/75" : "text-white/15"
                      }`}
                    >
                      {(index + 1).toString().padStart(2, "0")}
                    </span>

                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border text-xs transition md:h-12 md:w-12 ${
                        active
                          ? "border-pink-200 bg-pink-200 text-black"
                          : "border-white/20 group-hover:bg-white group-hover:text-black"
                      } ${!playable ? "opacity-40" : ""}`}
                    >
                      {active && isPlaying ? "⏸" : "▶"}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold md:text-lg">
                        {track.title}
                      </h3>

                      <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-white/30 md:text-[10px] md:tracking-[0.35em]">
                        Paper Saints / Vol. {index + 1}
                      </p>
                    </div>

                    <div className="hidden w-24 md:block">
                      <div className="relative h-[2px] bg-white/10">
                        <div
                          className={`absolute left-0 top-0 h-full ${
                            active ? "bg-pink-200" : "bg-white/40"
                          }`}
                          style={{
                            width: active ? "100%" : `${35 + index * 14}%`,
                          }}
                        />
                      </div>
                    </div>

                    <span className="text-xs text-white/45 md:text-sm">
                      {track.time}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="relative overflow-hidden border-t border-white/10 bg-[#050607] px-5 py-24 md:px-20 md:py-32"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,120,170,0.07),transparent_28%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,transparent_45%,rgba(255,255,255,0.035)_45%,transparent_65%)]" />

        <div className="relative z-10 grid gap-14 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:h-fit">
            <p className="mb-8 text-xs uppercase tracking-[0.45em] text-pink-200/55 md:mb-10">
              04 / Services
            </p>

            <h2 className="text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
              How I can
              <br />
              <span className="text-white/55">elevate</span>
              <br />
              your sound
            </h2>

            <div className="mt-10 h-px w-56 bg-gradient-to-r from-pink-200/70 to-transparent md:mt-12 md:w-64" />

            <p className="mt-8 max-w-sm text-sm leading-loose text-white/45">
              From raw ideas to cinematic, finished worlds — production,
              texture, arrangement and final polish.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                title: "Beat Production",
                number: "01",
                text: "Custom lo-fi, ambient and cinematic beats shaped around your story.",
                price: "From $120",
                delivery: "48h",
                projects: "100+ projects",
              },
              {
                title: "Mixing & Mastering",
                number: "02",
                text: "Warm, balanced and platform-ready sound with depth and emotion.",
                price: "From $80",
                delivery: "24h",
                projects: "150+ tracks",
              },
              {
                title: "Soundtracks",
                number: "03",
                text: "Atmospheric compositions for films, games and visual media.",
                price: "From $250",
                delivery: "3–5 days",
                projects: "40+ projects",
              },
              {
                title: "1:1 Sessions",
                number: "04",
                text: "Feedback, arrangement and production direction.",
                price: "From $50",
                delivery: "Same day",
                projects: "70+ sessions",
              },
            ].map((service) => (
              <article
                key={service.title}
                className="group relative min-h-[360px] overflow-hidden border border-white/15 bg-white/[0.015] p-7 transition duration-500 hover:-translate-y-2 hover:border-pink-200/40 hover:bg-white/[0.05] md:min-h-[380px] md:p-8"
              >
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-pink-200/10 blur-3xl" />
                </div>

                <span className="absolute right-7 top-7 text-xs tracking-[0.4em] text-white/25">
                  {service.number}
                </span>

                <div className="mb-12 text-4xl text-pink-200/65 transition duration-500 group-hover:rotate-45 md:mb-14">
                  ✦
                </div>

                <h3 className="text-base font-black uppercase tracking-[0.2em] md:text-lg md:tracking-[0.22em]">
                  {service.title}
                </h3>

                <p className="mt-6 text-sm leading-loose text-white/50">
                  {service.text}
                </p>

                <div className="mt-10 space-y-3 border-t border-white/10 pt-6">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] md:text-xs md:tracking-[0.25em]">
                    <span className="text-white/35">Starting</span>
                    <span className="text-pink-200">{service.price}</span>
                  </div>

                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] md:text-xs md:tracking-[0.25em]">
                    <span className="text-white/35">Delivery</span>
                    <span>{service.delivery}</span>
                  </div>

                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] md:text-xs md:tracking-[0.25em]">
                    <span className="text-white/35">Experience</span>
                    <span>{service.projects}</span>
                  </div>

                  <div className="mt-8 pt-2">
                    <div className="h-px w-20 bg-white/25 transition-all duration-500 group-hover:w-full group-hover:bg-pink-200" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="relative overflow-hidden border-t border-white/10 bg-black px-5 py-24 md:px-20 md:py-32"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,120,170,0.1),transparent_32%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.06),transparent)]" />
        <div className="absolute left-1/2 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-pink-200/35 to-transparent md:block" />

        <div className="absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full border border-pink-200/10" />
        <div className="absolute bottom-16 right-16 hidden h-28 w-28 rotate-45 border border-pink-200/10 md:block" />

        <div className="relative z-10 grid min-h-[420px] items-center gap-14 md:grid-cols-[0.7fr_1.5fr_0.7fr] md:gap-16">
          <div>
            <p className="max-w-xs text-xs leading-loose tracking-[0.32em] text-white/55">
              Atmospheres. Textures. Stories.
              <br />
              Beats for midnight minds.
            </p>

            <p className="mt-10 text-[10px] uppercase tracking-[0.28em] text-white/35">
              © 2024 Paper Saints. All rights reserved.
            </p>
          </div>

          <div className="relative text-left md:text-center">
            <div className="absolute left-1/2 top-1/2 -z-10 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full border border-pink-200/10 md:h-72 md:w-72" />
            <div className="absolute left-1/2 top-1/2 -z-10 hidden h-44 w-44 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-pink-200/10 md:block" />

            <p className="mb-6 text-xs uppercase tracking-[0.5em] text-pink-200/45">
              Paper Saints
            </p>

            <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
              We don’t make beats.
              <br />
              <span className="text-white/70">We build worlds.</span>
            </h2>

            <div className="mt-10 h-px w-56 bg-gradient-to-r from-pink-200/60 via-white/30 to-transparent md:mx-auto md:w-72 md:from-transparent md:via-pink-200/60 md:to-transparent" />

            <a
              href={`mailto:${email}`}
              className="mt-10 inline-flex border border-pink-200/25 px-8 py-4 text-xs uppercase tracking-[0.28em] text-white/70 transition hover:bg-pink-200 hover:text-black"
            >
              Start your story
            </a>
          </div>

          <div className="flex flex-col items-start gap-6 md:items-end">
            {["Spotify", "YouTube", "SoundCloud", "Instagram"].map(
              (item, index) => (
                <a
                  key={item}
                  href="#"
                  className="group flex items-center gap-5 text-xs uppercase tracking-[0.34em] text-white/55 transition hover:text-pink-200 md:tracking-[0.42em]"
                >
                  <span className="hidden h-px w-12 bg-pink-200/20 transition group-hover:w-20 group-hover:bg-pink-200 md:block" />
                  <span>{item}</span>
                  <span className="text-white/25">0{index + 1}</span>
                </a>
              )
            )}
          </div>
        </div>
      </footer>

      <audio ref={audioRef} onEnded={handleEnded} />
    </main>
  );
}