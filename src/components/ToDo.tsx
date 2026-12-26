import { useState, useEffect, useRef } from "react";
import { AddTaskForm } from "./AddTaskForm";
import { SearchTaskForm } from "./SearchTaskForm";
import { ToDoInfo } from "./ToDoInfo";
import { ToDoList } from "./ToDoList";
import { Button } from "./Button";

type Task = {
  id: string;
  title: string;
  isDone: boolean;
};

export const ToDo = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks
      ? JSON.parse(savedTasks)
      : [
          { id: "task-1", title: "React", isDone: false },
          { id: "task-2", title: "JS", isDone: true },
          { id: "task-3", title: "TS", isDone: true },
          { id: "task-4", title: "Vue", isDone: true },
        ];
  });
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const newTaskInputRef = useRef<HTMLInputElement | null>(null);
  const firstRefIncomplete = useRef<HTMLLIElement>(null);
  const firstIncompletetaskId: string | undefined = tasks.find(
    ({ isDone }) => !isDone,
  )?.id;

  const deleteAllTasks = () => {
    const isConfirm = confirm("Удаляем?");

    if (isConfirm) {
      setTasks([]);
    }
  };

  const deleteTask = (taskId: string) => {
    setTasks(tasks.filter((task: Task) => task.id !== taskId));
  };

  const toogleTaskId = (taskId: string, isDone: boolean) => {
    setTasks(
      tasks.map((task: Task) => {
        if (task.id === taskId) {
          return { ...task, isDone };
        }

        return task;
      }),
    );
  };

  const addTask = () => {
    if (newTaskTitle.trim().length > 0) {
      const newTask: Task = {
        id: crypto?.randomUUID() ?? Date.now().toString(),
        title: newTaskTitle,
        isDone: false,
      };

      setTasks([...tasks, newTask]);
      setNewTaskTitle("");
      setSearchQuery("");
      newTaskInputRef.current?.focus();
    }
  };

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    newTaskInputRef.current?.focus();
  }, []);

  const clearSearchQuery: string = searchQuery.trim().toLowerCase();
  const filteredTasks: Task[] | null =
    clearSearchQuery.length > 0
      ? tasks.filter(({ title }) =>
          title.toLowerCase().includes(clearSearchQuery),
        )
      : null;

  return (
    <div className="todo">
      <h1 className="todo__title">To Do List</h1>
      <AddTaskForm
        addTask={addTask}
        newTaskTitle={newTaskTitle}
        setNewTaskTitle={setNewTaskTitle}
        newTaskInputRef={newTaskInputRef}
      />
      <SearchTaskForm
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <ToDoInfo
        total={tasks.length}
        done={tasks.filter((task: Task) => task.isDone).length}
        onDeleteallButtonClick={deleteAllTasks}
      />
      <Button
        type="button"
        onClick={() => {
          firstRefIncomplete.current?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }}
      >
        Показать первую невыполненную задачу
      </Button>
      <ToDoList
        tasks={tasks}
        filteredTasks={filteredTasks}
        firstRefIncomplete={firstRefIncomplete}
        firstIncompletetaskId={firstIncompletetaskId}
        onDeleteTaskButtonClick={deleteTask}
        onTaskCompleteChange={toogleTaskId}
      />
    </div>
  );
};
