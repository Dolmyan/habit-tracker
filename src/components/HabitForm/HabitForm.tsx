import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import HabitButton from '../HabitButton/HabitButton';
import styles from './HabitForm.module.scss';

interface HabitFormProps {
  onAdd: (name: string) => Promise<void> | void;
}

const MAX_LENGTH = 60;

const HabitForm: React.FC<HabitFormProps> = ({ onAdd }) => {
  const [value, setValue] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = value.trim();
    if (!name || busy) return;
    setBusy(true);
    try {
      await onAdd(name);
      setValue('');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Новая привычка, например «Гулять 30 минут»"
        value={value}
        maxLength={MAX_LENGTH}
        onChange={(e) => setValue(e.target.value)}
        className={styles.input}
        aria-label="Название привычки"
      />
      <HabitButton
        type="submit"
        text={busy ? 'Добавляю…' : 'Добавить'}
        icon={<FiPlus />}
        size="lg"
        disabled={!value.trim() || busy}
        className={styles.button}
      />
    </form>
  );
};

export default HabitForm;
