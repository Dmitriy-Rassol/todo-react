import type { FormEventHandler, Ref } from "react";

interface Props {
  id: string | undefined;
  label: string;
  type?: string;
  className: string;
  onInput?: FormEventHandler<HTMLInputElement>;
  value?: string;
  ref?: Ref<HTMLInputElement>;
}

export const Field = (props: Props) => {
  const { id, label, type = "text", className, onInput, value, ref } = props;
  return (
    <div className={`${className} field`}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <input
        className="field__input"
        id={id}
        placeholder=" "
        autoComplete="off"
        type={type}
        value={value}
        onInput={onInput}
        ref={ref}
      />
    </div>
  );
};
