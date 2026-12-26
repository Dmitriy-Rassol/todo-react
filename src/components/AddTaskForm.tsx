import { Button } from "./Button";
import { Field } from "./Field";
import type { FormEvent, RefObject } from "react";
import type { Dispatch, SetStateAction } from "react";

interface Props {
  addTask(): void;
  newTaskTitle: string;
  setNewTaskTitle: Dispatch<SetStateAction<string>>;
  newTaskInputRef: RefObject<HTMLInputElement | null>;
}

export const AddTaskForm = (props: Props) => {
  const { addTask, newTaskInputRef, newTaskTitle,setNewTaskTitle } = props;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    addTask();
  };

  return (
    <form className="todo__form" onSubmit={onSubmit}>
      <Field
        className="todo__field"
        label="New task title"
        id="new-task"
        value={newTaskTitle}
        onInput={(event) => setNewTaskTitle(event.currentTarget.value)}
        ref={newTaskInputRef}
      />
      <Button type="submit">Add</Button>
    </form>
  );
};
