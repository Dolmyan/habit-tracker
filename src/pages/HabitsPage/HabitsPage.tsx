import React, { useCallback, useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Swal from 'sweetalert2';
import { FiAlertTriangle, FiBarChart2, FiCheck, FiRefreshCw } from 'react-icons/fi';
import styles from './HabitsPage.module.scss';
import Header from '../../components/Header/Header';
import HabitForm from '../../components/HabitForm/HabitForm';
import HabitList from '../../components/HabitList/HabitList';
import HabitButton from '../../components/HabitButton/HabitButton';
import { habitsApi } from '../../services/api';
import { useHabits } from '../../context/HabitsContext';

type Notice = { type: 'success' | 'error'; text: string } | null;

const HabitsPage: React.FC = () => {
  const { habits, dispatch, loading, error, reload } = useHabits();
  const [notice, setNotice] = useState<Notice>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const showNotice = useCallback((next: Notice) => {
    setNotice(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(null), 2500);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const addHabit = async (name: string) => {
    try {
      const newHabit = await habitsApi.addHabit(name);
      dispatch({ type: 'ADD_HABIT', habit: newHabit });
      showNotice({ type: 'success', text: `Привычка «${newHabit.name}» добавлена` });
    } catch (e) {
      console.error('Ошибка добавления привычки:', e);
      showNotice({ type: 'error', text: 'Не получилось добавить привычку' });
    }
  };

  const markHabit = async (id: number) => {
    const habit = habits.find((h) => h.id === id);
    if (!habit) return;
    const newProgress = Math.min(habit.progress + 10, 100);
    try {
      await habitsApi.updateHabit(id, newProgress);
      dispatch({ type: 'UPDATE_HABIT', id, progress: newProgress });
      if (newProgress === 100) {
        showNotice({ type: 'success', text: `«${habit.name}» выполнена на 100%!` });
      }
    } catch (e) {
      console.error('Ошибка обновления привычки:', e);
      showNotice({ type: 'error', text: 'Не получилось сохранить прогресс' });
    }
  };

  const deleteHabit = async (id: number) => {
    const habit = habits.find((h) => h.id === id);
    if (!habit) return;
    const result = await Swal.fire({
      title: 'Удалить привычку?',
      text: `«${habit.name}» исчезнет вместе с прогрессом.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Удалить',
      cancelButtonText: 'Оставить',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#718096',
      reverseButtons: true,
    });
    if (!result.isConfirmed) return;
    try {
      await habitsApi.deleteHabit(id);
      dispatch({ type: 'DELETE_HABIT', id });
      showNotice({ type: 'success', text: 'Привычка удалена' });
    } catch (e) {
      console.error('Ошибка удаления привычки:', e);
      showNotice({ type: 'error', text: 'Не получилось удалить привычку' });
    }
  };

  const editHabit = async (id: number, name: string) => {
    try {
      await habitsApi.updateHabitName(id, name);
      dispatch({ type: 'EDIT_HABIT_NAME', id, name });
      showNotice({ type: 'success', text: 'Название сохранено' });
    } catch (e) {
      console.error('Ошибка редактирования привычки:', e);
      showNotice({ type: 'error', text: 'Не получилось переименовать привычку' });
    }
  };

  if (loading) {
    return (
      <div className={styles.habitsPage}>
        <Header />
        <div className={styles.loading} role="status">
          <span className={styles.spinner} />
          Загрузка привычек…
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className={styles.habitsPage}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Header />
      <motion.h1
        className={styles.title}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        Ваши привычки
      </motion.h1>
      <p className={styles.description}>
        Отслеживайте привычки и достигайте целей. Двойной клик по названию или карандаш, чтобы
        переименовать.
      </p>

      {error ? (
        <motion.div
          className={styles.error}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          role="alert"
        >
          <FiAlertTriangle className={styles.errorIcon} />
          <p>{error}</p>
          <HabitButton text="Повторить" icon={<FiRefreshCw />} onClick={reload} />
        </motion.div>
      ) : (
        <>
          <HabitForm onAdd={addHabit} />
          {habits.length === 0 ? (
            <motion.div className={styles.empty} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <span className={styles.emptyIcon}>🌱</span>
              <h3>Пока нет ни одной привычки</h3>
              <p>Начните с маленькой: «Выпить стакан воды утром».</p>
            </motion.div>
          ) : (
            <HabitList
              habits={habits}
              onMark={markHabit}
              onDelete={deleteHabit}
              onEdit={editHabit}
            />
          )}
          <NavLink to="/stats" className={styles.statsLink}>
            <FiBarChart2 /> Посмотреть статистику
          </NavLink>
        </>
      )}

      <AnimatePresence>
        {notice && (
          <motion.div
            key={notice.text}
            className={`${styles.notice} ${notice.type === 'error' ? styles.noticeError : ''}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            role="status"
          >
            {notice.type === 'error' ? <FiAlertTriangle /> : <FiCheck />}
            {notice.text}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default HabitsPage;
