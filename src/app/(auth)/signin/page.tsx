import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SignInPage() {
  return (
    <div className="mx-auto max-w-sm w-full">
      <h1 className="text-2xl font-semibold mb-4">Sign in</h1>
      <p className="text-sm text-black/60 dark:text-white/60 mb-6">
        Placeholder auth form. Hook up your provider later.
      </p>
      <form className="space-y-4">
        <input
          className="w-full h-10 px-3 rounded-md border border-black/[.08] dark:border-white/[.145] bg-transparent"
          type="email"
          placeholder="Email"
        />
        <input
          className="w-full h-10 px-3 rounded-md border border-black/[.08] dark:border-white/[.145] bg-transparent"
          type="password"
          placeholder="Password"
        />
        <Button className="w-full" type="button">Continue</Button>
      </form>
      <p className="text-sm mt-4">
        New here? <Link className="underline" href="/signup">Create an account</Link>
      </p>
    </div>
  );
}


