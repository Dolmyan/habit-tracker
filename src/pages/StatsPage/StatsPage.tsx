import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiAlertTriangle, FiArrowLeft, FiRefreshCw } from 'react-icons/fi';
import styles from './StatsPage.module.scss';
import Header from '../../components/Header/Header';
import HabitButton from '../../components/HabitButton/HabitButton';
import { Habit } from '../../services/api';
import { calculateAllStats, Stats } from '../../utils/statsCalculations';
import { plural } from '../../utils/plural';

interface StatsPageProps {
  habits: Habit[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const motivation = (progress: number): { title: string; text: string } => {
  if (progress >= 80) return { title: 'Вы на финишной прямой!', text: 'Почти все привычки закрыты. Так держать!' };
  if (progress >= 40) return { title: 'Продолжайте в том же духе!', text: 'Прогресс заметен. Не останавливайтесь на достигнутом!' };
  return { title: 'Каждый шаг считается', text: 'Отметьте хотя бы одну привычку сегодня, и цифры поползут вверх.' };
};

const StatsPage: React.FC<StatsPageProps> = ({ habits, loading = false, error = null, onRetry }) => {
  const stats: Stats = useMemo(() => calculateAllStats(habits), [habits]);
  const sorted = useMemo(() => [...habits].sort((a, b) => b.progress - a.progress), [habits]);
  const cta = motivation(stats.totalProgress);

  if (loading) {
    return (
      <div className={styles.statsPage}>
        <Header />
        <div className={styles.loading} role="status">
          <span className={styles.spinner} />
          Считаем статистику…
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className={styles.statsPage}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Header />

      <motion.h1
        className={styles.title}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Статистика привычек
      </motion.h1>

      <motion.p
        className={styles.description}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
      >
        Анализируйте свой прогресс и достигайте большего!
      </motion.p>

      {error ? (
        <div className={styles.error} role="alert">
          <FiAlertTriangle className={styles.errorIcon} />
          <p>{error}</p>
          {onRetry && <HabitButton text="Повторить" icon={<FiRefreshCw />} onClick={onRetry} />}
        </div>
      ) : habits.length === 0 ? (
        <motion.div className={styles.emptyState} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className={styles.emptyIcon}>📈</div>
          <h3>Нет данных для статистики</h3>
          <p>Добавьте привычки, чтобы отслеживать свой прогресс</p>
          <Link to="/habits" className={styles.emptyButton}>
            Добавить первую привычку
          </Link>
        </motion.div>
      ) : (
        <>
          <motion.div
            className={styles.statsContainer}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              className={`${styles.statCard} ${styles.progressCard}`}
              variants={itemVariants}
              whileHover={{ scale: 1.04 }}
            >
              <div className={styles.statIcon}>🎯</div>
              <h3>Общий прогресс</h3>
              <div className={styles.progressCircle}>
                <div
                  className={styles.progressFill}
                  style={{
                    background: `conic-gradient(var(--primary-color) ${
                      stats.totalProgress * 3.6
                    }deg, var(--border-color) 0deg)`,
                  }}
                />
                <span className={styles.progressText}>{stats.totalProgress}%</span>
              </div>
              <p>Средний прогресс по всем привычкам</p>
            </motion.div>

            <motion.div
              className={`${styles.statCard} ${styles.completedCard}`}
              variants={itemVariants}
              whileHover={{ scale: 1.04 }}
            >
              <div className={styles.statIcon}>✨</div>
              <h3>Выполнено сегодня</h3>
              <div className={styles.bigNumber}>{stats.completedToday}</div>
              <p>
                из {stats.totalHabits}{' '}
                {stats.totalHabits % 10 === 1 && stats.totalHabits % 100 !== 11 ? 'привычки' : 'привычек'}
              </p>
            </motion.div>

            <motion.div
              className={`${styles.statCard} ${styles.bestCard}`}
              variants={itemVariants}
              whileHover={{ scale: 1.04 }}
            >
              <div className={styles.statIcon}>🥇</div>
              <h3>Лучшая привычка</h3>
              {stats.bestHabit ? (
                <>
                  <div className={styles.bestHabitName}>{stats.bestHabit.name}</div>
                  <div className={styles.bestProgress}>{stats.bestHabit.progress}%</div>
                </>
              ) : (
                <p>Нет данных</p>
              )}
            </motion.div>

            <motion.div
              className={`${styles.statCard} ${styles.streakCard}`}
              variants={itemVariants}
              whileHover={{ scale: 1.04 }}
            >
              <div className={styles.statIcon}>⚡</div>
              <h3>Серия успехов</h3>
              <div className={styles.bigNumber}>{stats.streak}</div>
              <p>{plural(stats.streak, ['день', 'дня', 'дней'])} продуктивности</p>
            </motion.div>
          </motion.div>

          <motion.section
            className={styles.chart}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2>Прогресс по привычкам</h2>
            <ul className={styles.bars}>
              {sorted.map((habit, i) => (
                <li key={habit.id} className={styles.barRow}>
                  <span className={styles.barLabel} title={habit.name}>
                    {habit.name}
                  </span>
                  <span className={styles.barTrack}>
                    <motion.span
                      className={`${styles.barFill} ${habit.progress >= 100 ? styles.barDone : ''}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${habit.progress}%` }}
                      transition={{ delay: 0.7 + i * 0.08, duration: 0.7, ease: 'easeOut' }}
                    />
                  </span>
                  <span className={styles.barValue}>{habit.progress}%</span>
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.div
            className={styles.ctaSection}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h2>{cta.title}</h2>
            <p>{cta.text}</p>
            <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}>
              <Link to="/habits" className={styles.ctaButton}>
                <FiArrowLeft /> Вернуться к привычкам
              </Link>
            </motion.div>
          </motion.div>
        </>
      )}
    </motion.div>
  );
};

export default StatsPage;
