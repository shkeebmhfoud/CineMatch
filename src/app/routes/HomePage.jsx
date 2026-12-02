import React, { useState, useRef, useEffect } from "react";
import MovieBanner from "../../components/MovieBanner";

export default function HomePage() {
  // State for interactive features
  const [isWatchlistAdded, setIsWatchlistAdded] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [quickWatchlistStates, setQuickWatchlistStates] = useState({});

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <>
      <div className="flex flex-col w-full relative">
        {/* Ambient Atmospheric Backdrops */}
        <div className="absolute top-12 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
        <div className="absolute top-[48rem] right-10 w-[420px] h-[420px] bg-secondary/5 rounded-full blur-[130px] pointer-events-none -z-10"></div>

        {/* Grand Cinematic Hero Banner */}
        <section className="relative w-full -mt-20 overflow-hidden bg-surface-container-lowest">
          {/* Hero Backdrop Stills with Dynamic Scrims */}
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-1000 scale-105"
            data-alt="Epic cinematic movie still from Dune Part Two, featuring Paul Atreides and Chani standing atop a massive orange-tinted desert dune during a golden eclipse, atmospheric dust swirling, high budget IMAX cinematography, rim lighting, deep space sci-fi aesthetic, hyperrealistic film grain."
            style={{
              backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuADGm4tkF1wZRP8Hr6GAexGT6BDfiElQpSXJgWLkCxlBQi9r0dj-RaqcqLKAnz-Em3bxiOJ_CSEdUwYmoFg5jSTr2vAHePI60gkO0UmxLXjA_2Ajn8NGdrutTUQldjNefh9CjK1Nt751qt1CEduS6agBpgTedIDmj0F-_HqrYnX-EEpJklY8jixsw7j38oPFXSOqrk2FPau5QEjZYZDH39wi4ZgCONCBKJ3xhfD05cZ")`,
            }}></div>

          {/* Multi-layered Scrims for Text Legibility & Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/85 to-transparent z-10 w-full lg:w-3/5"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface-container-lowest/70 z-10"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent z-10 pointer-events-none"></div>

          {/* Hero Content Container */}
          <div className="relative z-20 px-margin pt-40 pb-20 max-w-7xl">
            {/* Highlighting Badges Bar */}
            <div className="flex flex-wrap items-center gap-space-sm mb-space-md">
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-high/80 backdrop-blur-md shadow-sm">
                <span
                  className="material-symbols-outlined text-[15px] text-secondary"
                  style={{ fontVariationSettings: '"FILL" 1' }}>
                  star
                </span>
                <span className="font-metric-badge text-metric-badge text-on-surface">
                  8.9 TMDb
                </span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container/20 text-primary font-label-sm text-label-sm uppercase tracking-wider backdrop-blur-md shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>
                <span>Trending #1</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-high/60 backdrop-blur-sm text-on-surface-variant font-label-sm text-label-sm">
                Sci-Fi / Adventure
              </span>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-high/60 backdrop-blur-sm text-on-surface-variant font-label-sm text-label-sm">
                2h 46m
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-container-highest/90 text-primary-fixed font-metric-badge text-[10px] tracking-wider uppercase">
                4K Ultra HD
              </span>
            </div>

            {/* Glowing Typographic Display */}
            <div className="space-y-space-sm max-w-3xl">
              <h1 className="font-display-hero text-display-hero uppercase tracking-tighter text-on-surface drop-shadow-2xl">
                DUNE:{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">
                  PART TWO
                </span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
                Paul Atreides unites with Chani and the Fremen while seeking
                revenge against the conspirators who destroyed his family.
                Facing a choice between the love of his life and the fate of the
                universe, he endeavors to prevent a terrible future only he can
                foresee.
              </p>
            </div>

            {/* Hero Call-to-Actions */}
            <div className="mt-space-lg flex flex-wrap items-center gap-space-md">
              <button
                className="flex items-center gap-space-sm px-6 py-3.5 rounded-xl bg-primary-container text-on-primary-container font-headline-sm text-headline-sm font-bold shadow-xl shadow-primary-container/25 hover:bg-primary transition-all duration-200 cursor-pointer active:scale-95"
                onClick={() => setIsModalOpen(true)}
                type="button">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: '"FILL" 1' }}>
                  play_arrow
                </span>
                <span>Watch Trailer</span>
              </button>

              <button
                className={`flex items-center gap-space-sm px-6 py-3.5 rounded-xl font-label-md text-label-md backdrop-blur-md transition-all duration-200 cursor-pointer active:scale-95 shadow-md ${
                  isWatchlistAdded
                    ? "bg-primary-container text-on-primary-container"
                    : "bg-surface-container-high/80 hover:bg-surface-container-highest text-on-surface"
                }`}
                type="button">
                <span className="material-symbols-outlined text-[20px] transition-transform duration-300">
                  {isWatchlistAdded ? "check" : "add"}
                </span>
                <span>
                  {isWatchlistAdded ? "Saved to Watchlist" : "Add to Watchlist"}
                </span>
              </button>

              <div className="flex items-center gap-space-xs pl-space-xs">
                <button
                  aria-label="Sound Toggle"
                  className={`p-3 rounded-xl bg-surface-container-high/70 hover:bg-surface-container-highest backdrop-blur-md transition-colors cursor-pointer ${
                    isMuted ? "text-on-surface-variant" : "text-primary"
                  }`}
                  onClick={toggleMute}
                  type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    {isMuted ? "volume_off" : "volume_up"}
                  </span>
                </button>
                <button
                  aria-label="More Info Details"
                  className="p-3 rounded-xl bg-surface-container-high/70 hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface backdrop-blur-md transition-colors cursor-pointer"
                  type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    info
                  </span>
                </button>
              </div>
            </div>

            {/* Live Audience Insight Bar */}
            <div className="mt-space-xl pt-space-lg flex flex-wrap items-center gap-space-xl">
              <div className="flex items-center gap-space-sm">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary-container shadow-inner">
                  <svg className="w-6 h-6 -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-surface-variant"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"></path>
                    <path
                      className="text-primary-container stroke-current"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      strokeDasharray="97, 100"
                      strokeLinecap="round"
                      strokeWidth="3"></path>
                  </svg>
                </div>
                <div>
                  <div className="font-headline-sm text-headline-sm text-on-surface">
                    97%
                  </div>
                  <div className="font-label-sm text-label-sm text-outline">
                    Match Compatibility
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-space-sm">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-secondary shadow-inner">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{ fontVariationSettings: '"FILL" 1' }}>
                    theater_comedy
                  </span>
                </div>
                <div>
                  <div className="font-headline-sm text-headline-sm text-on-surface">
                    Denis Villeneuve
                  </div>
                  <div className="font-label-sm text-label-sm text-outline">
                    Visionary Director
                  </div>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-space-sm">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary shadow-inner">
                  <span className="material-symbols-outlined text-[20px]">
                    movie_filter
                  </span>
                </div>
                <div>
                  <div className="font-headline-sm text-headline-sm text-on-surface">
                    Hans Zimmer
                  </div>
                  <div className="font-label-sm text-label-sm text-outline">
                    Original Sound Design
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Filter Chips Row */}
        <section className="w-full px-margin py-space-lg relative z-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md bg-surface-container-low/90 backdrop-blur-xl p-space-md rounded-2xl shadow-xl">
            <div className="flex items-center gap-space-xs overflow-x-auto scrollbar-none py-1">
              {["all", "action", "scifi", "drama", "thriller", "animation"].map(
                (genre) => {
                  const label =
                    genre === "all"
                      ? "All Films"
                      : genre.charAt(0).toUpperCase() +
                        genre.slice(1).replace("-", " ");
                  const isActive = selectedGenre === genre;
                  return (
                    <button
                      key={genre}
                      className={`genre-chip px-space-md py-space-sm rounded-xl font-label-md text-label-md cursor-pointer transition-all ${
                        isActive
                          ? "bg-primary-container text-on-primary-container shadow-md"
                          : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface"
                      }`}
                      onClick={() => setSelectedGenre(genre)}
                      type="button">
                      {label}
                    </button>
                  );
                },
              )}
            </div>
            <div className="flex items-center gap-space-sm self-end sm:self-auto text-outline font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[18px] text-primary">
                tune
              </span>
              <span>
                Algorithmic Feed:{" "}
                <strong className="text-on-surface">Curated Prime</strong>
              </span>
            </div>
          </div>
        </section>

        {/* Carousel Rows Container */}
        <div className="w-full px-margin space-y-space-xl pb-space-xl">
          {/* 1. Trending Now Carousel */}
          <MovieBanner
            moviesData={[]}
            headerIcon={"🔥"}
            headerTitle={"Trending Now"}
            desc={"Hot films cinema lovers are streaming this week"}
          />

          {/* 2. Top Rated Classics & Hits Carousel */}

          <MovieBanner
            moviesData={[]}
            headerIcon={"⭐"}
            headerTitle={"Top Rated Classics &amp; Hits"}
            desc={
              "Hall of fame cinematic masterworks revered by global audiences"
            }
          />

          <MovieBanner
            moviesData={[]}
            headerIcon={"⚡"}
            headerTitle={"Sci-Fi &amp; Action Hits"}
            desc={
              "Mind-bending realities, high concept action, and adrenaline pulses"
            }
          />

          <MovieBanner
            moviesData={[]}
            headerIcon={"📅"}
            headerTitle={"Upcoming Releases &amp; Previews"}
            desc={"Highly anticipated theatrical premieres landing next month"}
          />
        </div>

        {/* Interactive Trailer Modal Overlay */}
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-surface-container-lowest/90 backdrop-blur-2xl transition-opacity duration-300 p-space-md ${
            isModalOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
          id="trailerModal">
          <div className="relative w-full max-w-4xl bg-surface-container rounded-2xl overflow-hidden shadow-2xl">
            <div className="px-space-lg py-space-md flex items-center justify-between bg-surface-container-high">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary">
                  play_circle
                </span>
                <span className="font-headline-sm text-headline-sm text-on-surface">
                  Dune: Part Two — Official IMAX Trailer
                </span>
              </div>
              <button
                className="p-1 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-variant transition-colors cursor-pointer"
                type="button">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="relative aspect-video w-full bg-surface-container-lowest flex items-center justify-center overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkhuhCXk2D62eaT8Xr6dhDYO6yXAmGmiHP7TZ_ePMbYXzuCPle8Y3e3Rj6kg9-SruGen5_MiDYdp4dx7bC_hLs88h5S3Oz55_7EueJFT9KJ1WLtVmrKfa9YGHKrMbtaF1zSfewHmMZC5lJSTtr0M3t2YgNW39k8yITTiwQPkjHAekqSI3A-SVs6ko7qGHZGD2S7CCdFSgGd5pcy-wT0SpCsBk8ouWZDz0d8qiX8zT4"
                alt="Trailer preview"
              />
              <div className="absolute inset-0 bg-surface-container-lowest/40 backdrop-blur-[2px] flex flex-col items-center justify-center gap-space-sm">
                <div className="w-16 h-16 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shadow-2xl cursor-pointer hover:scale-110 transition-transform">
                  <span
                    className="material-symbols-outlined text-[36px]"
                    style={{ fontVariationSettings: '"FILL" 1' }}>
                    play_arrow
                  </span>
                </div>
                <span className="font-label-md text-label-md text-on-surface bg-surface-container-lowest/70 px-3 py-1 rounded-full">
                  Stream Trailer [4K • Dolby Atmos]
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
