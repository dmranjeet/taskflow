export type Task = {
  id: string;
  created_at: string;
  title: string;
  description: string | null;
  due_date: string | null;
  priority: "low" | "medium" | "high";
  completed: boolean;
  user_id: string;
};
