import { FilterType } from '@/types';
import clsx from 'clsx';
import styles from './TodoFilters.module.css';

type TodoFiltersProps = {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeTodosCount: number;
  completedTodosCount: number;
  onClearCompleted: () => void;
};

export default function TodoFilters({
  currentFilter,
  onFilterChange,
  activeTodosCount,
  completedTodosCount,
  onClearCompleted,
}: TodoFiltersProps) {
  const filters: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.stats}>
        <span className={styles.stat}>
          {activeTodosCount} active
        </span>
        <span className={styles.stat}>
          {completedTodosCount} completed
        </span>
      </div>
      <div className={styles.filters}>
        {filters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            className={clsx(
              styles.filterButton,
              currentFilter === filter.value && styles.active
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>
      {completedTodosCount > 0 && (
        <button onClick={onClearCompleted} className={styles.clearButton}>
          Clear completed
        </button>
      )}
    </div>
  );
}