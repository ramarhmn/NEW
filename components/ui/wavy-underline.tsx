const WAVE_PATH =
  "M0.210938 3.10356C0.210938 3.10356 2.1078 2.21728 5.96094 3.10356C8.81533 3.76012 12.8267 4.61351 15.7109 4.10356C17.7549 3.74218 17.6566 0.307055 19.7109 0.603563C21.4927 0.860725 21.046 3.41894 22.7109 4.10356C25.2263 5.13786 26.8819 0.199262 29.2109 1.60356C29.9204 2.03132 30.7109 3.10356 30.7109 3.10356C32.7807 4.23608 34.0018 -0.224864 36.2109 0.603563C37.5037 1.08836 37.4796 2.47896 38.7109 3.10356C41.2042 4.36828 43.0069 0.89336 45.7109 1.60356C47.4926 2.07151 47.8752 3.95102 49.7109 4.10356C51.1276 4.22128 51.7896 3.08143 53.2109 3.10356C55.1338 3.1335 57.7109 5.10356 57.7109 5.10356";

type WavyUnderlineProps = {
  active?: boolean;
  wide?: boolean;
};

export function WavyUnderline({ active = false, wide = false }: WavyUnderlineProps) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute -bottom-3 left-0 flex h-2 items-end overflow-hidden transition-[width] duration-500 ease-out ${
        active ? "w-full" : "w-0 group-hover:w-full"
      }`}
    >
      <svg
        viewBox="0 0 59 6"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={wide ? "h-1.5 w-40 shrink-0" : "h-1.5 w-24 shrink-0"}
      >
        <path d={WAVE_PATH} stroke="currentColor" />
      </svg>
    </span>
  );
}
