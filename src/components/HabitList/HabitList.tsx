import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCheck, FiCheckCircle, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import HabitButton from '../HabitButton/HabitButton';
import { Habit } from '../../types/habits';
import styles from './HabitList.module.scss';

interface HabitListProps {
  habits: Habit[];
  onMark: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, name: string) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, x: -100, transition: { duration: 0.3 } },
};

const HabitList: React.FC<HabitListProps> = ({ habits, onMark, onDelete, onEdit }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleEditStart = (habit: Habit) => {
    setEditingId(habit.id);
    setEditValue(habit.name);
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditValue('');
  };

  const handleEditSave = (habit: Habit) => {
    const name = editValue.trim();
    if (name && name !== habit.name) {
      onEdit(habit.id, name);
    }
    handleEditCancel();
  };

  const handleKeyDown = (e: React.KeyboardEvent, habit: Habit) => {
    if (e.key === 'Enter') {
      handleEditSave(habit);
    } else if (e.key === 'Escape') {
      handleEditCancel();
    }
  };

  return (
    <motion.div
      className={styles.habitContainer}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <AnimatePresence mode="popLayout">
        {habits.map((habit) => {
          const isEditing = editingId === habit.id;
          const isDone = habit.progress >= 100;

          return (
            <motion.div
              key={habit.id}
              layout
              className={`${styles.habitCard} ${isDone ? styles.done : ''} ${
                isEditing ? styles.editing : ''
              }`}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              whileHover={{ y: isEditing ? 0 : -4 }}
            >
              {isEditing ? (
                <div className={styles.editContainer}>
                  <input
                    type="text"
                    value={editValue}
                    maxLength={60}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, habit)}
                    onFocus={(e) => e.target.select()}
                    className={styles.editInput}
                    aria-label="Новое название привычки"
                    autoFocus
                  />
                  <div className={styles.editActions}>
                    <HabitButton
                      text="Сохранить"
                      icon={<FiCheck />}
                      size="sm"
                      onClick={() => handleEditSave(habit)}
                      disabled={!editValue.trim()}
                    />
                    <HabitButton
                      text="Отменить"
                      icon={<FiX />}
                      size="sm"
                      variant="ghost"
                      onClick={handleEditCancel}
                    />
                  </div>
                </div>
              ) : (
                <div className={styles.nameRow}>
                  <span
                    className={styles.habitName}
                    onDoubleClick={() => handleEditStart(habit)}
                    title="Двойной клик, чтобы переименовать"
                  >
                    {habit.name}
                  </span>
                  <button
                    type="button"
                    className={styles.pencil}
                    onClick={() => handleEditStart(habit)}
                    aria-label={`Переименовать «${habit.name}»`}
                    title="Переименовать"
                  >
                    <FiEdit2 />
                  </button>
                </div>
              )}

              <div className={styles.progressRow}>
                <span className={styles.habitProgress}>
                  {isDone ? 'Выполнено!' : `Прогресс: ${habit.progress}%`}
                </span>
                <span className={styles.percent}>{habit.progress}%</span>
              </div>
              <div className={styles.progressTrack}>
                <motion.div
                  className={styles.progressBar}
                  initial={false}
                  animate={{ width: `${habit.progress}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                />
              </div>

              <div className={styles.buttonGroup}>
                <HabitButton
                  text="Удалить"
                  icon={<FiTrash2 />}
                  size="sm"
                  variant="danger"
                  hideText
                  onClick={() => onDelete(habit.id)}
                  className={styles.deleteButton}
                />
                <HabitButton
                  text={isDone ? 'Готово' : 'Отметить выполнение'}
                  icon={<FiCheckCircle />}
                  size="lg"
                  onClick={() => onMark(habit.id)}
                  disabled={isDone}
                  className={styles.habitButton}
                />
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </motion.div>
  );
};

export default HabitList;
