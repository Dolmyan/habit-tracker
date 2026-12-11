import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiBarChart2, FiCheckCircle, FiEdit3, FiPlusCircle } from 'react-icons/fi';
import styles from './HomePage.module.scss';

const features = [
  { icon: <FiPlusCircle />, title: 'Добавляйте', text: 'Любые привычки: вода, книги, спорт, языки' },
  { icon: <FiCheckCircle />, title: 'Отмечайте', text: 'Каждое выполнение добавляет 10% прогресса' },
  { icon: <FiEdit3 />, title: 'Меняйте', text: 'Переименуйте или удалите привычку в один клик' },
  { icon: <FiBarChart2 />, title: 'Анализируйте', text: 'Статистика считает прогресс и лучшие результаты' },
];

const HomePage: React.FC = () => {
  return (
    <div className={styles.homePage}>
      <div className={styles.hero}>
        <motion.img
          src={`${process.env.PUBLIC_URL}/images/logo.png`}
          alt="Логотип Habit Tracker"
          className={styles.logo}
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 160, damping: 14 }}
        />
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          Добро пожаловать в Habit Tracker!
        </motion.h1>
        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Создавайте привычки, отмечайте каждый шаг и смотрите, как растёт прогресс.
        </motion.p>
        <motion.div
          className={styles.actions}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.45 }}
        >
          <NavLink to="/habits" className={styles.link}>
            Создать привычку <FiArrowRight />
          </NavLink>
          <NavLink to="/stats" className={styles.secondaryLink}>
            Статистика
          </NavLink>
        </motion.div>
      </div>

      <motion.ul
        className={styles.features}
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 0.6 } } }}
      >
        {features.map((item) => (
          <motion.li
            key={item.title}
            className={styles.feature}
            variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
            whileHover={{ y: -6 }}
          >
            <span className={styles.featureIcon}>{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
};

export default HomePage;
