import Link from "next/link";
import { Wordmark } from "@/components/brand-mark";

/** Split layout shared by sign-in and sign-up. */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="grid min-h-[calc(100dvh-4rem)] grid-cols-1 lg:grid-cols-2">
      <div className="flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="rise w-full max-w-[26rem]">
          <h1 className="font-display text-5xl text-zinc-100">{title}</h1>
          <p className="mt-3 text-[15px] text-zinc-400">{subtitle}</p>
          <div className="mt-9">{children}</div>
          <div className="mt-8 text-sm text-zinc-500">{footer}</div>
        </div>
      </div>

      <aside className="relative hidden overflow-hidden bg-[#141413] lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(#f6f5f1 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <Link href="/" className="relative w-fit [&_span]:!text-[#f6f5f1]">
          <Wordmark />
        </Link>

        <p className="relative max-w-md font-display text-[2.5rem] leading-[1.1] text-[#f6f5f1]">
          Find roles that fit your skills, and see <span className="text-[#d8f45a]">exactly</span> what you&apos;d
          need for the rest.
        </p>
      </aside>
    </div>
  );
}

export const authInputClass =
  "block h-11 w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 text-[15px] text-zinc-100 placeholder-zinc-600 transition-colors focus:border-zinc-500 focus:outline-none";

export const authLabelClass = "mb-1.5 block text-sm font-medium text-zinc-300";

export const authButtonClass =
  "group flex h-11 w-full items-center justify-center gap-2 rounded-full bg-zinc-100 px-4 text-[15px] font-medium text-zinc-950 transition-colors hover:bg-zinc-300 disabled:opacity-50";
