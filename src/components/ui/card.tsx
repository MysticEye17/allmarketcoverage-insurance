import * as React from "react";

interface CardProps extends React.ComponentPropsWithoutRef<"div"> {}

export function Card({ className = "", ...props }: CardProps) {
  return <div className={`${className}`.trim()} {...props} />;
}

export function CardContent({ className = "", ...props }: CardProps) {
  return <div className={`${className}`.trim()} {...props} />;
}
