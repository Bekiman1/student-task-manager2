import type {
  CreateTaskDTO,
  EntityId,
  Task,
  TaskStatus,
  UpdateTaskDTO,
} from "@repo/shared-types";
import { apiClient } from "./client.js";

export interface GetTasksFilters {
  status?: TaskStatus;
  assignee?: string;
}

export class TaskAPI {
  private static readonly BASE_PATH = "/tasks";

  static async getAll(filters: GetTasksFilters = {}): Promise<Task[]> {
    const response = await apiClient.get<Task[]>(this.BASE_PATH, {
      params: filters,
    });
    return response.data;
  }

  static async getById(id: EntityId): Promise<Task> {
    const response = await apiClient.get<Task>(`${this.BASE_PATH}/${id}`);
    return response.data;
  }

  static async create(data: CreateTaskDTO): Promise<Task> {
    const response = await apiClient.post<Task>(this.BASE_PATH, data);
    return response.data;
  }

  static async update(id: EntityId, data: UpdateTaskDTO): Promise<Task> {
    const response = await apiClient.patch<Task>(`${this.BASE_PATH}/${id}`, data);
    return response.data;
  }

  static async delete(id: EntityId): Promise<void> {
    await apiClient.delete(`${this.BASE_PATH}/${id}`);
  }
}
