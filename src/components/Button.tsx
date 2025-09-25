import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  onClick?: () => void;
}

export function Button({ children, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 transition"
    >
      {children}
    </button>
  );
}
