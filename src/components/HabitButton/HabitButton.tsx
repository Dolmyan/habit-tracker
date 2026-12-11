import React from 'react';
import { motion } from 'framer-motion';
import styles from './HabitButton.module.scss';

interface HabitButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
  variant?: 'primary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit';
  disabled?: boolean;
  title?: string;
  hideText?: boolean;
}

const HabitButton: React.FC<HabitButtonProps> = ({
  text,
  onClick,
  className = '',
  icon,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  title,
  hideText = false,
}) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      title={title ?? (hideText ? text : undefined)}
      aria-label={hideText ? text : undefined}
      className={`${styles.button} ${styles[variant]} ${styles[size]} ${
        hideText ? styles.iconOnly : ''
      } ${className}`}
      whileHover={disabled ? undefined : { scale: 1.05 }}
      whileTap={disabled ? undefined : { scale: 0.95 }}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      {!hideText && <span className={styles.text}>{text}</span>}
    </motion.button>
  );
};

export default HabitButton;
