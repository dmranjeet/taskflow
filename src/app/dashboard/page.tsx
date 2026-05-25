import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { AddTaskDialog } from "@/components/add-task-dialog";
import { TaskList } from "@/components/task-list";
import type { Task } from "@/types/task";

export default async function DashboardPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .order("created_at", { ascending: false });

  const tasks = (data ?? []) as Task[];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto flex max-w-3xl items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Welcome to TaskFlow</h1>
        <form action="/logout" method="POST">
          <Button type="submit" variant="outline" size="sm">
            Log out
          </Button>
        </form>
      </div>
      <div className="mx-auto mt-8 max-w-3xl">
        <p className="text-sm text-muted-foreground">
          Logged in as <span className="font-medium text-foreground">{user.email}</span>
        </p>
        <div className="mt-6">
          <AddTaskDialog />
        </div>
        <div className="mt-6">
          {error ? (
            <p className="text-sm text-destructive">Could not load tasks.</p>
          ) : (
            <TaskList tasks={tasks} />
          )}
        </div>
      </div>
    </main>
  );
}
