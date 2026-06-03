import React from "react";

interface ChipButtonProps {
  label: string;
  state?: "active" | "standard";
  variant?: "tonal" | "secondary";
  onClick?: () => void;
}

export default function ChipButton({
  label,
  state = "standard",
  onClick,
}: ChipButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded-full text-sm border transition ${
        state === "active"
          ? "bg-primary text-white border-primary"
          : "bg-white text-gray-600 border-gray-300 hover:text-primary hover:border-primary"
      }`}
    >
      {label}
    </button>
  );
}
