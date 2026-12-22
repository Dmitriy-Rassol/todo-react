import type { Dispatch, FormEvent, SetStateAction } from "react";
import { Field } from "./Field";

interface Props {
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
}

export const SearchTaskForm = (props: Props) => {
  const { searchQuery,setSearchQuery } = props;

  return (
    <form className="todo__form" onSubmit={(event) => event.preventDefault()}>
      <div className="todo__field field">
        <Field
          className="todo__field"
          label="Search task"
          type="search"
          id="search-task"
          value={searchQuery}
          onInput={({ currentTarget }: FormEvent<HTMLInputElement>) =>
            setSearchQuery(currentTarget.value)
          }
        />
      </div>
    </form>
  );
};
