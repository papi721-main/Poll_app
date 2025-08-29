import { notFound } from "next/navigation";
import { getPollById } from "@/lib/polls";

interface PollPageProps {
  params: { id: string };
}

export const dynamic = "force-dynamic";

export default function PollDetailPage({ params }: PollPageProps) {
  const poll = getPollById(params.id);
  if (!poll) return notFound();
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">{poll.question}</h1>
        <div className="text-sm text-black/60 dark:text-white/60">
          {poll.options.length} options
        </div>
      </div>
      <ul className="space-y-2">
        {poll.options.map((o) => (
          <li key={o.id} className="border border-black/[.08] dark:border-white/[.145] rounded-md p-3 flex items-center justify-between">
            <span>{o.text}</span>
            <span className="text-xs text-black/60 dark:text-white/60">{o.votes} votes</span>
          </li>
        ))}
      </ul>
    </div>
  );
}


