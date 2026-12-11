import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage/HomePage';
import HabitsPage from './pages/HabitsPage/HabitsPage';
import StatsPage from './pages/StatsPage/StatsPage';
import { HabitsProvider, useHabits } from './context/HabitsContext';

// Обёртка берёт привычки из контекста и передаёт их в StatsPage пропсом
const StatsPageWithData: React.FC = () => {
  const { habits, loading, error, reload } = useHabits();
  return <StatsPage habits={habits} loading={loading} error={error} onRetry={reload} />;
};

const App: React.FC = () => {
  return (
    <HabitsProvider>
      {/* basename нужен, когда сайт открыт из подпапки (например dolmyan.ru/habit-tracker/) */}
      <BrowserRouter basename={process.env.PUBLIC_URL || '/'}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/habits" element={<HabitsPage />} />
          <Route path="/stats" element={<StatsPageWithData />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </HabitsProvider>
  );
};

export default App;
