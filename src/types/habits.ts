export interface Habit {
  id: number;
  name: string;
  progress: number;
}

export type HabitAction =
  | { type: 'SET_HABITS'; habits: Habit[] }
  | { type: 'ADD_HABIT'; habit: Habit }
  | { type: 'UPDATE_HABIT'; id: number; progress: number }
  | { type: 'DELETE_HABIT'; id: number }
  | { type: 'EDIT_HABIT_NAME'; id: number; name: string };
