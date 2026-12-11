import { Habit } from '../types/habits';

export type { Habit };

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const request = async <T>(path: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, options);
  if (!response.ok) {
    throw new Error(`Сервер ответил ошибкой ${response.status}`);
  }
  return response.json() as Promise<T>;
};

const jsonHeaders = { 'Content-Type': 'application/json' };

export const habitsApi = {
  async getHabits(): Promise<Habit[]> {
    return request<Habit[]>('/habits');
  },

  async addHabit(name: string): Promise<Habit> {
    return request<Habit>('/habits', {
      method: 'POST',
      headers: jsonHeaders,
      body: JSON.stringify({ name, progress: 0 }),
    });
  },

  async updateHabit(id: number, progress: number): Promise<Habit> {
    return request<Habit>(`/habits/${id}`, {
      method: 'PATCH',
      headers: jsonHeaders,
      body: JSON.stringify({ progress }),
    });
  },

  async updateHabitName(id: number, name: string): Promise<Habit> {
    return request<Habit>(`/habits/${id}`, {
      method: 'PATCH',
      headers: jsonHeaders,
      body: JSON.stringify({ name }),
    });
  },

  async deleteHabit(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/habits/${id}`, { method: 'DELETE' });
    if (!response.ok) {
      throw new Error(`Сервер ответил ошибкой ${response.status}`);
    }
  },
};
