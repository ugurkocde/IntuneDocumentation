import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function TenuVaultPromo({
  placement,
}: {
  placement: "homepage" | "export";
}) {
  const compact = placement === "export";
  const Heading = compact ? "h3" : "h2";

  return (
    <aside
      aria-label="TenuVault"
      className={
        compact
          ? "from-surface flex items-center gap-5 rounded-2xl border border-teal-100 bg-linear-to-br to-teal-50 p-4 text-left sm:p-5"
          : "relative isolate grid items-center gap-10 overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_66%_110%_at_91%_15%,#176a71,#0b464e_49%,#082f36)] p-6 text-white sm:grid-cols-[1.1fr_1fr] sm:gap-6 sm:p-9 lg:p-14"
      }
    >
      {!compact && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[url('/tenuvault/wave.svg')] bg-size-[100%_100%] bg-bottom-right bg-no-repeat max-sm:mask-t-from-40% max-sm:mask-t-to-65% max-sm:bg-size-[200%_65%]"
        />
      )}
      <div>
        <div
          className={`flex items-center gap-2 font-bold tracking-tight ${compact ? "text-sm" : "text-lg lg:text-xl"}`}
        >
          <Image
            src={
              compact ? "/tenuvault/logo-light.svg" : "/tenuvault/logo-dark.svg"
            }
            alt=""
            width={compact ? 22 : 32}
            height={compact ? 22 : 32}
          />
          TenuVault
        </div>
        <Heading
          className={
            compact
              ? "text-petrol-950 mt-2 text-base leading-tight font-semibold tracking-tight sm:text-lg"
              : "mt-6 text-[clamp(1.6rem,4.4vw,3rem)] leading-[1.08] font-semibold tracking-[-0.05em]"
          }
        >
          {compact ? (
            "Want to track policy changes?"
          ) : (
            <>
              Back up Intune.{" "}
              <span className="block text-[#9be7db]">See what changed.</span>
            </>
          )}
        </Heading>
        <p
          className={
            compact
              ? "text-petrol-700 mt-1 text-sm leading-5"
              : "mt-4 max-w-[34ch] text-sm leading-relaxed text-pretty text-white/85 md:text-base lg:text-lg"
          }
        >
          {compact
            ? "Compare Intune backups and restore a copy of an earlier policy. Free for one tenant."
            : "Document Intune and Entra ID together, then track policy changes between backups."}
        </p>
        <a
          href="https://tenuvault.com/"
          target="_blank"
          rel="noopener noreferrer"
          className={`group inline-flex min-h-11 items-center gap-2 font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none ${compact ? "hover:text-petrol-950 mt-1 text-sm text-teal-700 focus-visible:ring-teal-600" : "text-petrol-900 focus-visible:ring-offset-petrol-950 mt-6 rounded-full bg-white px-5 py-3 text-sm hover:bg-teal-50 focus-visible:ring-white lg:px-6 lg:text-base"}`}
        >
          Explore TenuVault
          <ArrowRight
            className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
        {!compact && (
          <p className="mt-3 text-xs text-white/80 lg:text-sm">
            Free for one tenant · Windows &amp; macOS
          </p>
        )}
      </div>
      <div
        className={
          compact
            ? "hidden w-1/3 shrink-0 sm:block"
            : "relative isolate mx-auto mt-5 w-full max-w-[25rem] before:absolute before:inset-0 before:-z-10 before:origin-[72%_100%] before:-translate-y-[14%] before:scale-[.93] before:rotate-4 before:rounded-2xl before:border before:border-white/25 before:bg-white/15 after:absolute after:inset-0 after:-z-20 after:origin-[72%_100%] after:-translate-y-[27%] after:scale-[.85] after:rotate-8 after:rounded-2xl after:border after:border-white/25 after:bg-white/10"
        }
      >
        <Image
          src="/tenuvault/backup-changes.webp"
          width={712}
          height={454}
          alt="TenuVault comparing Windows password requirements across two backups"
          unoptimized
          className={
            compact
              ? "w-full rounded-xl shadow-md"
              : "w-full rounded-2xl shadow-2xl"
          }
        />
      </div>
    </aside>
  );
}
