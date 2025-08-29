import { Button } from "@/components/ui/button";
import { createPollAction } from "./actions";

export default function NewPollPage() {
  return (
    <div className="mx-auto max-w-xl w-full">
      <h1 className="text-2xl font-semibold mb-4">Create a new poll</h1>
      <form className="space-y-4" action={createPollAction}>
        <input
          className="w-full h-10 px-3 rounded-md border border-black/[.08] dark:border-white/[.145] bg-transparent"
          placeholder="Question"
          name="question"
        />
        <textarea
          className="w-full min-h-28 p-3 rounded-md border border-black/[.08] dark:border-white/[.145] bg-transparent"
          placeholder="Options (one per line)"
          name="options"
        />
        <Button type="submit">Create poll</Button>
      </form>
    </div>
  );
}


