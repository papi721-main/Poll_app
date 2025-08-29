"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createPoll } from "@/lib/polls";

export async function createPollAction(formData: FormData) {
  const question = String(formData.get("question") || "");
  const options = String(formData.get("options") || "")
    .split(/\r?\n/);
  if (!question.trim()) {
    throw new Error("Question is required");
  }
  const poll = createPoll(question, options);
  revalidatePath("/polls");
  redirect(`/polls/${poll.id}`);
}


