import Image from "next/image";
import { PlatformBadge } from "@/components/platform-badge";

export default function Home() {
  return (
    <div className="safe-area flex flex-1 flex-col items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="flex w-full max-w-3xl flex-1 flex-col items-center justify-between bg-white px-8 py-24 dark:bg-black sm:items-start sm:px-16 sm:py-32">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:w-full sm:justify-between">
          <Image
            className="h-5 w-[100px] dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
          <PlatformBadge />
        </div>

        <div className="my-12 flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-md text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            One Next.js codebase for Web, Desktop, and Mobile.
          </h1>
          <p className="max-w-lg text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Get started by editing{" "}
            <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] text-zinc-900 dark:bg-white/[.08] dark:text-zinc-100">
              src/app/page.tsx
            </code>
            . The same static export powers your web app, Electron desktop shell,
            and Capacitor Android/iOS builds.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 text-sm font-medium sm:w-auto sm:flex-row">
          <a
            className="flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Next.js Docs
          </a>
          <a
            className="flex h-11 items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]"
            href="https://www.electronjs.org/docs/latest"
            target="_blank"
            rel="noopener noreferrer"
          >
            Electron Docs
          </a>
          <a
            className="flex h-11 items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]"
            href="https://capacitorjs.com/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Capacitor Docs
          </a>
        </div>
      </main>
    </div>
  );
}
