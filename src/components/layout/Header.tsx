import { ListTodo } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <ListTodo className={styles.icon} size={32} />
          <h1 className={styles.title}>Todo App</h1>
        </div>
      </div>
    </header>
  );
}