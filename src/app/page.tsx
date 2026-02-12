import { cookies } from "next/headers";
import { AbDemoClient } from "@/features/ab-test/ab-demo-client";
import {
  EXP_COOKIE,
  EXP_IN_COOKIE,
  EXPERIMENT_ID,
} from "@/features/ab-test/constants";
import { getVariantCopy } from "@/features/ab-test/content";
import { abDemoEnabled } from "@/features/ab-test/flags";

export default async function Home() {
  const enabled = Boolean(await abDemoEnabled());

  const cookieStore = await cookies();
  const rawVariant = cookieStore.get(EXP_COOKIE)?.value;
  const variant = (rawVariant === "B" ? "B" : "A") as "A" | "B";
  const inRollout = cookieStore.get(EXP_IN_COOKIE)?.value === "1";
  const anonId = cookieStore.get("anon_id")?.value ?? "(missing)";

  // If experiment disabled, force A UI (but we still show what the cookie was).
  const effectiveVariant: "A" | "B" = enabled ? variant : "A";
  const copy = getVariantCopy(effectiveVariant);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <main className="mx-auto w-full max-w-5xl px-6 py-12">
        <div className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-6 py-4 shadow-sm">
          <div>
            <p className="font-semibold text-xs text-zinc-400 uppercase tracking-[0.3em]">
              AB demo
            </p>
            <h1 className="font-semibold text-xl tracking-tight">
              Vercel Flags + GA4
            </h1>
          </div>
          <div className="text-right text-xs text-zinc-500">
            <div className="font-mono">{EXPERIMENT_ID}</div>
            <div className="mt-1">
              Rollout: <span className="font-mono">{String(inRollout)}</span>
            </div>
          </div>
        </div>

        <section className="mt-10 grid gap-8 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-1 font-medium text-xs text-zinc-600">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {copy.badge}
            </div>
            <h2 className="mt-6 font-semibold text-4xl tracking-tight">
              {copy.heroTitle}
            </h2>
            <p className="mt-4 text-base text-zinc-600 leading-7">
              {copy.heroSubtitle}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                className="h-11 rounded-full bg-black px-6 font-medium text-sm text-white"
                type="button"
              >
                {copy.ctaText}
              </button>
              <button
                className="h-11 rounded-full border border-zinc-200 px-6 font-medium text-sm text-zinc-700"
                type="button"
              >
                View docs
              </button>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {copy.bullets.map((item) => (
                <div
                  className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-600"
                  key={item}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div
            className={`rounded-2xl border border-zinc-200 p-6 ${
              effectiveVariant === "A"
                ? "bg-gradient-to-br from-white to-blue-50"
                : "bg-gradient-to-br from-white to-violet-50"
            }`}
          >
            <div className="font-semibold text-xs text-zinc-400 uppercase tracking-[0.3em]">
              Experiment
            </div>
            <h3 className="mt-4 font-semibold text-xl">{copy.panelTitle}</h3>
            <p className="mt-3 text-sm text-zinc-600 leading-6">
              {copy.panelBody}
            </p>

            <div className="mt-6 grid gap-3">
              <div className="rounded-xl border border-zinc-200 bg-white/70 p-4 text-xs text-zinc-600">
                <div className="font-semibold text-zinc-500">
                  Flags / Variants
                </div>
                <div className="mt-2">
                  Flag: <span className="font-mono">ab-demo-enabled</span>
                </div>
                <div className="mt-2">
                  Enabled:{" "}
                  <span
                    className={enabled ? "text-emerald-700" : "text-red-700"}
                  >
                    {String(enabled)}
                  </span>
                </div>
                <div className="mt-2">
                  Cookie variant: <span className="font-mono">{variant}</span>
                </div>
                <div className="mt-2">
                  Effective variant:{" "}
                  <span className="font-mono">{effectiveVariant}</span>
                </div>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white/70 p-4 text-xs text-zinc-600">
                <div className="font-semibold text-zinc-500">Cookie status</div>
                <div className="mt-2">
                  anon_id: <span className="break-all font-mono">{anonId}</span>
                </div>
                <div className="mt-2">
                  inRollout:{" "}
                  <span className="font-mono">{String(inRollout)}</span>
                </div>
                <div className="mt-2">
                  rolloutPercent:{" "}
                  <span className="font-mono">
                    {Number(
                      process.env.NEXT_PUBLIC_AB_DEMO_ROLLOUT ??
                        process.env.AB_DEMO_ROLLOUT ??
                        100
                    )}
                    %
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h4 className="font-semibold text-lg">Tracking actions</h4>
          <p className="mt-2 text-sm text-zinc-600">
            The CTA below triggers GA4 events tagged with experiment parameters.
          </p>
          <AbDemoClient
            enabled={enabled}
            experimentId={EXPERIMENT_ID}
            inRollout={inRollout}
            rolloutPercent={Number(
              process.env.NEXT_PUBLIC_AB_DEMO_ROLLOUT ??
                process.env.AB_DEMO_ROLLOUT ??
                100
            )}
            variant={effectiveVariant}
          />
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          <details className="rounded-xl border border-zinc-200 bg-white p-4">
            <summary className="cursor-pointer font-medium text-sm">
              GA4 checklist
            </summary>
            <ul className="mt-3 list-disc pl-5 text-sm text-zinc-600">
              <li>
                Events: <span className="font-mono">ab_demo_view</span>,{" "}
                <span className="font-mono">ab_demo_primary_click</span>
              </li>
              <li>
                Params: <span className="font-mono">experiment_id</span>,{" "}
                <span className="font-mono">variant</span>,{" "}
                <span className="font-mono">experiment_enabled</span>
              </li>
              <li>
                Create custom dimensions for{" "}
                <span className="font-mono">variant</span> and{" "}
                <span className="font-mono">experiment_id</span>.
              </li>
            </ul>
          </details>
          <div className="rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-600">
            <div>
              Rollout percent:{" "}
              <span className="font-mono">
                {Number(
                  process.env.NEXT_PUBLIC_AB_DEMO_ROLLOUT ??
                    process.env.AB_DEMO_ROLLOUT ??
                    100
                )}
                %
              </span>
            </div>
            <div className="mt-2">
              Controlled by env:{" "}
              <span className="font-mono">AB_DEMO_ROLLOUT</span> /{" "}
              <span className="font-mono">NEXT_PUBLIC_AB_DEMO_ROLLOUT</span>
            </div>
            <div className="mt-2">
              anon_id: <span className="break-all font-mono">{anonId}</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
