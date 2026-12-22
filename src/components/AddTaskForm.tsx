import { Button } from "./Button";
import { Field } from "./Field";
import type { FormEvent } from "react";
import type { Dispatch, SetStateAction } from "react";

interface Props {
  addTask(): void;
  newTaskTitle: string;
  setNewTaskTitle: Dispatch<SetStateAction<string>>;
}

export const AddTaskForm = (props: Props) => {
  const { addTask, setNewTaskTitle, newTaskTitle } = props;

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
      onInput={(event ) => setNewTaskTitle(event.currentTarget.value) }
      />
      <Button type="submit">Add</Button>
    </form>
  );
};
