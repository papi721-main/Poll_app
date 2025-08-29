import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SignUpPage() {
  return (
    <div className="mx-auto max-w-sm w-full">
      <h1 className="text-2xl font-semibold mb-4">Create account</h1>
      <p className="text-sm text-black/60 dark:text-white/60 mb-6">
        Placeholder registration form.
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
        <Button className="w-full" type="button">Create account</Button>
      </form>
      <p className="text-sm mt-4">
        Have an account? <Link className="underline" href="/signin">Sign in</Link>
      </p>
    </div>
  );
}


