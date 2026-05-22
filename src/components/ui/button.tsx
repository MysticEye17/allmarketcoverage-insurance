import * as React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  className?: string;
  size?: string;
  variant?: string;
  children: React.ReactNode;
}

export function Button({ asChild = false, className = "", children, ...props }: ButtonProps) {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: [className, (children.props as { className?: string }).className].filter(Boolean).join(" "),
      ...props,
    });
  }

  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}
