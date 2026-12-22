interface Props {
  total: number;
  done: number;
  onDeleteallButtonClick(): void 
}

export const ToDoInfo = (props: Props) => {
  const { total, done, onDeleteallButtonClick } = props;

  const hasTasks: boolean = total > 0;


  return (
    <div className="todo__info">
      <div className="todo__total-tasks">
        Total tasks: <span>{done}</span> from <span>{total}</span>
      </div>
      {hasTasks && (
        <button className="todo__delete-all-button" type="button" onClick={ onDeleteallButtonClick}>
          Delete all
        </button>
      )}
    </div>
  );
};
