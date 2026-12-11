import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useState,
  ReactNode,
} from 'react';
import { habitsReducer } from '../reducers/habitsReducer';
import { habitsApi } from '../services/api';
import { Habit, HabitAction } from '../types/habits';

interface HabitsContextType {
  habits: Habit[];
  dispatch: React.Dispatch<HabitAction>;
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

const HabitsContext = createContext<HabitsContextType | undefined>(undefined);

export const HabitsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [habits, dispatch] = useReducer(habitsReducer, []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Привычки грузятся один раз на всё приложение, поэтому /stats работает и при прямом заходе
  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const habitsData = await habitsApi.getHabits();
      dispatch({ type: 'SET_HABITS', habits: habitsData });
    } catch (e) {
      console.error('Ошибка загрузки привычек:', e);
      setError('Не удалось загрузить привычки. Проверьте, что сервер запущен командой npm run server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return (
    <HabitsContext.Provider value={{ habits, dispatch, loading, error, reload }}>
      {children}
    </HabitsContext.Provider>
  );
};

export const useHabits = (): HabitsContextType => {
  const context = useContext(HabitsContext);
  if (context === undefined) {
    throw new Error('useHabits must be used within a HabitsProvider');
  }
  return context;
};
