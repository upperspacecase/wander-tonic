type Mark = {
  name: string;
  className: string;
  render: () => React.ReactNode;
};

const marks: Mark[] = [
  {
    name: 'Hacker News',
    className: 'tracking-[-0.01em]',
    render: () => (
      <span className="inline-flex items-center gap-2">
        <span className="grid h-6 w-6 place-items-center rounded-[3px] bg-ink text-[12px] font-bold text-paper">
          Y
        </span>
        <span className="text-[15px] font-semibold">Hacker News</span>
      </span>
    ),
  },
  {
    name: 'The Atlantic',
    className: '',
    render: () => (
      <span className="text-[18px] font-semibold uppercase tracking-[0.18em]">
        The Atlantic
      </span>
    ),
  },
  {
    name: 'Stratechery',
    className: '',
    render: () => (
      <span className="text-[19px] font-semibold lowercase tracking-tight">
        stratechery
      </span>
    ),
  },
  {
    name: 'Every',
    className: '',
    render: () => (
      <span className="text-[22px] font-extrabold uppercase tracking-[-0.02em]">
        EVERY
      </span>
    ),
  },
  {
    name: "Lenny's Newsletter",
    className: '',
    render: () => (
      <span className="text-[15px] font-semibold lowercase tracking-tight">
        lenny&rsquo;s newsletter
      </span>
    ),
  },
  {
    name: 'r/ExperiencedDevs',
    className: '',
    render: () => (
      <span className="text-[15px] font-medium tracking-tight">
        r/ExperiencedDevs
      </span>
    ),
  },
];

export function LogoStrip() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20">
      <p className="mb-10 text-sm text-muted">
        If you read these, this is for you.
      </p>
      <div className="grid grid-cols-2 items-center gap-x-6 gap-y-8 text-ink/80 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-12">
        {marks.map((m) => (
          <div
            key={m.name}
            className={`flex items-center justify-start opacity-80 grayscale lg:justify-center ${m.className}`}
          >
            {m.render()}
          </div>
        ))}
      </div>
      <div className="mt-10 h-px w-full bg-line" />
    </section>
  );
}
