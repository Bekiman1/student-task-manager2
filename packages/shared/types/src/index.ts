export type EntityId = string;

export type TaskStatus = "todo" | "in_progress" | "done";

export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: EntityId;
  studentId: EntityId;
  title: string;
  description?: string | undefined;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: Date | undefined;
  completedAt?: Date | undefined;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTaskDTO {
  studentId: EntityId;
  title: string;
  description?: string | undefined;
  status?: TaskStatus | undefined;
  priority?: TaskPriority | undefined;
  dueDate?: Date | undefined;
}

export interface UpdateTaskDTO {
  title?: string | undefined;
  description?: string | undefined;
  status?: TaskStatus | undefined;
  priority?: TaskPriority | undefined;
  dueDate?: Date | null | undefined;
  completedAt?: Date | null | undefined;
}
