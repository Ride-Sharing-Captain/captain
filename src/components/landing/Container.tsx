import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-[calc(100%-3.5rem)] max-w-[1180px] max-[720px]:w-[calc(100%-2.25rem)] max-[380px]:w-[calc(100%-1.5rem)] ${className}`}
    >
      {children}
    </div>
  );
}
