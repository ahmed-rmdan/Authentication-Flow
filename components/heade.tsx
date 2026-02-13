'use client';
import Link from "next/link";
import { JSX, useState } from "react";

export function Header(): JSX.Element {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <header className="w-full border-b bg-white/60 backdrop-blur-sm py-3 px-4 dark:bg-black/60">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Authentication Flow</h1>

 
        <nav className="hidden md:flex gap-3">
          <Link
            href="/auth/register"
            className="rounded-md border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
          >
            register
          </Link>
          <Link
            href="/auth/login"
            className="rounded-md bg-transparent px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Log in
          </Link>
        </nav>

     
        <div className="md:hidden">
          <button
            type="button"
            aria-controls="mobile-menu"
            aria-expanded={open}
            onClick={() => setOpen((s) => !s)}
            className="inline-flex items-center justify-center rounded-md p-2 text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className={`h-6 w-6 transition-transform ${open ? "rotate-90" : ""}`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              aria-hidden="true"
            >
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

        
          <div
            id="mobile-menu"
            className={`${open ? "block" : "hidden"} absolute right-4 top-full mt-2 w-44 rounded-md bg-white/90 p-2 shadow-lg backdrop-blur-sm dark:bg-[#0b0b0b]/90`}
          >
            <Link
              href="/signup"
              className="block rounded-md px-3 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:text-zinc-50 dark:hover:bg-zinc-800"
              onClick={() => setOpen(false)}
            >
              Sign up
            </Link>
            <Link
              href="/login"
              className="mt-1 block rounded-md px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              onClick={() => setOpen(false)}
            >
              Log in
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

