import Link from "next/link";
import { listPolls } from "@/lib/polls";

export const dynamic = "force-dynamic";

export default function PollsListPage() {
  const polls = listPolls();
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Polls</h1>
        <Link className="underline" href="/polls/new">Create new</Link>
      </div>
      {polls.length === 0 ? (
        <p className="text-sm text-black/60 dark:text-white/60">No polls yet. Create one.</p>
      ) : (
        <ul className="space-y-2">
          {polls.map((p) => (
            <li key={p.id} className="border border-black/[.08] dark:border-white/[.145] rounded-md p-3 hover:bg-black/[.03] dark:hover:bg-white/[.03]">
              <Link className="underline" href={`/polls/${p.id}`}>{p.question}</Link>
              <div className="text-xs text-black/50 dark:text-white/50">{p.options.length} options</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


