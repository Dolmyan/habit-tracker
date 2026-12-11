import { Habit } from '../services/api';

export interface Stats {
  totalProgress: number;
  completedToday: number;
  bestHabit: Habit | null;
  totalHabits: number;
  streak: number;
}

export const calculateTotalProgress = (habits: Habit[]): number => {
  if (habits.length === 0) return 0;
  const total = habits.reduce((sum, habit) => sum + habit.progress, 0);
  return Math.round(total / habits.length);
};

export const calculateCompletedToday = (habits: Habit[]): number => {
  return habits.filter((habit) => habit.progress >= 100).length;
};

export const findBestHabit = (habits: Habit[]): Habit | null => {
  if (habits.length === 0) return null;
  return habits.reduce((best, current) => (current.progress > best.progress ? current : best));
};

export const calculateStreak = (habits: Habit[]): number => {
  // Без привычек делить на ноль нельзя: в исходном примере тут получался NaN
  if (habits.length === 0) return 0;
  const completedCount = calculateCompletedToday(habits);
  return Math.floor((completedCount / habits.length) * 10);
};

export const calculateAllStats = (habits: Habit[]): Stats => {
  return {
    totalProgress: calculateTotalProgress(habits),
    completedToday: calculateCompletedToday(habits),
    bestHabit: findBestHabit(habits),
    totalHabits: habits.length,
    streak: calculateStreak(habits),
  };
};
