import { DemoPlayer } from '@/components/DemoPlayer';
import { LogoStrip } from '@/components/LogoStrip';
import { WaitlistForm } from '@/components/WaitlistForm';

export default function Page() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <section className="mx-auto w-full max-w-6xl px-6 pb-16 pt-20 sm:pt-28">
        <div className="mb-10 flex items-center gap-3 text-sm tracking-[0.22em] text-muted">
          <span
            aria-hidden
            className="inline-block h-2 w-2 rounded-full bg-ember"
          />
          <span className="uppercase">Wander Tonic</span>
          <span className="text-muted/60">·</span>
          <span className="uppercase">Vol. 001</span>
        </div>

        <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[0.98] tracking-tightest text-ink sm:text-6xl md:text-7xl lg:text-[88px]">
          The anti-focus afternoon drink that puts 20 minutes between you and
          your next prompt.
        </h1>

        <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">
          For designers, founders, writers, and senior engineers who reach for
          Claude after four minutes of thinking — and want to be the one doing
          the thinking again.
        </p>

        <div className="mt-10">
          <WaitlistForm />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-24">
        <DemoPlayer />
      </section>

      <LogoStrip />

      <footer className="mx-auto w-full max-w-6xl px-6 pb-16 pt-4">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 text-sm uppercase tracking-[0.22em] text-muted">
            <span
              aria-hidden
              className="inline-block h-1.5 w-1.5 rounded-full bg-ember"
            />
            <span>Wander Tonic</span>
          </div>
          <nav className="flex items-center gap-8 text-sm text-ink">
            <a
              href="mailto:hello@wandertonic.com?subject=About"
              className="cursor-pointer transition-colors duration-200 hover:text-ember"
            >
              About
            </a>
            <a
              href="mailto:hello@wandertonic.com?subject=Ingredients"
              className="cursor-pointer transition-colors duration-200 hover:text-ember"
            >
              Ingredients
            </a>
            <a
              href="mailto:hello@wandertonic.com?subject=Contact"
              className="cursor-pointer transition-colors duration-200 hover:text-ember"
            >
              Contact
            </a>
          </nav>
        </div>
        <p className="mt-10 max-w-2xl text-xs leading-relaxed text-muted/80">
          Wander Tonic is not a nootropic. No focus claims. No productivity
          metrics. Built so you stop reaching for the model first.
        </p>
      </footer>
    </main>
  );
}
