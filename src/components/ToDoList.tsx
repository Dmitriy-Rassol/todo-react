import { ToDoItem } from "./ToDoItem";
interface Props {
  tasks: Task[];
  onDeleteTaskButtonClick(taskId: string): void;
  onTaskCompleteChange(taskId: string, isDone: boolean): void;
  filteredTasks: Task[] | null;
}

type Task = {
  id: string;
  title: string;
  isDone: boolean;
};

export const ToDoList = (props: Props) => {
  const {
    tasks = [],
    onDeleteTaskButtonClick,
    onTaskCompleteChange,
    filteredTasks,
  } = props;

  if (!tasks.length) {
    return (
      <>
        <div className="todo__empty-message">Задач нет</div>
      </>
    );
  }

  if (filteredTasks?.length === 0) {
    return (
      <>
        <div className="todo__empty-message">Задач не найдено</div>
      </>
    );
  }

  return (
    <ul className="todo__list">
      {(filteredTasks ?? tasks).map((task: Task) => (
        <ToDoItem
          key={task.id}
          {...task}
          className="todo__item "
          onDeleteTaskButtonClick={onDeleteTaskButtonClick}
          onTaskCompleteChange={onTaskCompleteChange}
        />
      ))}
    </ul>
  );
};
