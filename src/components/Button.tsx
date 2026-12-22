import type { ReactNode } from "react";

interface Props {
  className?: string;
  type: "button" | "submit" | "reset";
  children: string | ReactNode;
}

export const Button = (props: Props) => {
  const { className, type = "button", children } = props;
  return (
    <button className={`button ${className}`} type={type}>
      {children}
    </button>
  );
};
