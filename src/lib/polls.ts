export type PollOption = {
  id: string;
  text: string;
  votes: number;
};

export type Poll = {
  id: string;
  question: string;
  options: PollOption[];
  createdAt: number;
};

const polls: Poll[] = [];

function generateId(): string {
  return (
    Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  ).toLowerCase();
}

export function createPoll(question: string, optionLines: string[]): Poll {
  const trimmed = optionLines
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  const unique = Array.from(new Set(trimmed));
  const options: PollOption[] = unique.map((text) => ({
    id: generateId(),
    text,
    votes: 0,
  }));
  const poll: Poll = {
    id: generateId(),
    question: question.trim(),
    options,
    createdAt: Date.now(),
  };
  polls.unshift(poll);
  return poll;
}

export function getPollById(id: string): Poll | undefined {
  return polls.find((p) => p.id === id);
}

export function listPolls(): Poll[] {
  return polls.slice();
}


