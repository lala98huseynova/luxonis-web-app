"use client";
import { useState } from "react";
import { Product } from "../../../src/types/product";

type CameraOption = keyof Product["specifications"];

interface CameraOptionProps {
  specifications: Product["specifications"];
}

const CameraOptions = ({ specifications }: CameraOptionProps) => {
  const options = Object.keys(specifications) as CameraOption[];
  const [selected, setSelected] = useState<CameraOption>(options[0]);

  return (
    <div className="space-y-2">
      <h3 className="text-lg font-bold">
        RGB Camera: {specifications[selected]}
      </h3>
      <div className="flex gap-2">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => setSelected(option)}
            className={`px-3 py-1 border rounded ${
              selected === option ? "bg-[#5724e8] text-white" : "bg-gray-100"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CameraOptions;
