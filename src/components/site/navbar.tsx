"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="w-full border-b border-black/[.08] dark:border-white/[.145] bg-background/80 backdrop-blur">
      <div className="mx-auto max-w-5xl px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-semibold">
            Pollr
          </Link>
          <nav className="hidden sm:flex items-center gap-4 text-sm">
            <Link href="/polls" className="hover:underline underline-offset-4">
              Polls
            </Link>
            <Link href="/polls/new" className="hover:underline underline-offset-4">
              New Poll
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/signin">
            <Button variant="ghost" size="sm">Sign in</Button>
          </Link>
          <Link href="/signup">
            <Button size="sm">Sign up</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}


