import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './Header.module.scss';

const links = [
  { to: '/', label: 'Главная' },
  { to: '/habits', label: 'Привычки' },
  { to: '/stats', label: 'Статистика' },
];

const Header: React.FC = () => {
  return (
    <motion.header
      className={styles.header}
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <NavLink to="/" className={styles.brand}>
        <img src={`${process.env.PUBLIC_URL}/images/logo.png`} alt="" className={styles.logo} />
        <motion.span
          className={styles.brandName}
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
        >
          Habit Tracker
        </motion.span>
      </NavLink>
      <nav className={styles.nav}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </motion.header>
  );
};

export default Header;
