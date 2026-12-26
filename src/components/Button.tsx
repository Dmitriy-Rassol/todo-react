import type { MouseEventHandler, ReactNode } from "react";

interface Props {
  className?: string;
  type: "button" | "submit" | "reset";
  children: string | ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export const Button = (props: Props) => {
  const { className, type = "button", children, onClick } = props;
  return (
    <button className={`button ${className}`} type={type} onClick={onClick}
>
      {children}
    </button>
  );
};
