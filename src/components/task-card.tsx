"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { EditTaskDialog } from "@/components/edit-task-dialog";
import { cn } from "@/lib/utils";
import type { Task } from "@/types/task";

const PRIORITY_BADGE_VARIANT = {
  high: "destructive",
  medium: "secondary",
  low: "outline",
} as const satisfies Record<
  Task["priority"],
  "destructive" | "secondary" | "outline"
>;

const PRIORITY_LABEL = {
  high: "High",
  medium: "Medium",
  low: "Low",
} as const satisfies Record<Task["priority"], string>;

function formatDueDate(dateString: string): string {
  return `Due ${new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })}`;
}

export function TaskCard({ task }: { task: Task }) {
  const router = useRouter();
  const [isCompleted, setIsCompleted] = useState(task.completed);
  const [editOpen, setEditOpen] = useState(false);

  async function handleToggleComplete(checked: boolean | "indeterminate") {
    const next = Boolean(checked);
    const previous = isCompleted;

    // Optimistic update: flip the UI immediately.
    setIsCompleted(next);

    const supabase = createClient();
    const { error } = await supabase
      .from("tasks")
      .update({ completed: next })
      .eq("id", task.id);

    if (error) {
      // Revert if the DB rejected the change.
      setIsCompleted(previous);
      console.error("Failed to update task completion:", error);
      return;
    }

    router.refresh();
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-start gap-3">
            <Checkbox
              id={`task-${task.id}-completed`}
              checked={isCompleted}
              onCheckedChange={handleToggleComplete}
              aria-label="Mark task complete"
              className="mt-1"
            />
            <CardTitle
              className={cn(
                "flex-1 text-lg font-semibold",
                isCompleted && "text-muted-foreground line-through",
              )}
            >
              {task.title}
            </CardTitle>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Edit task"
              onClick={() => setEditOpen(true)}
            >
              <Pencil className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {task.description && (
            <p className="text-sm text-muted-foreground">{task.description}</p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={PRIORITY_BADGE_VARIANT[task.priority]}>
              {PRIORITY_LABEL[task.priority]}
            </Badge>
            {task.due_date && (
              <span className="text-xs text-muted-foreground">
                {formatDueDate(task.due_date)}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
      <EditTaskDialog
        task={task}
        open={editOpen}
        onOpenChange={setEditOpen}
      />
    </>
  );
}
