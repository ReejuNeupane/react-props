import { useState } from "react";

function Buttons({ text, color, size, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 
        ${size === "small" ? "text-xs" : ""} 
        ${size === "large" ? "text-xl" : ""} 
        ${color === "primary" ? "bg-blue-500 hover:bg-blue-600 text-white" : ""} 
        ${color === "secondary" ? "bg-gray-500 hover:bg-gray-600 text-white" : ""}
        ${color === "danger" ? "bg-red-500 hover:bg-red-600 text-white" : ""}
        ${color === "success" ? "bg-green-500 hover:bg-green-600 text-white" : ""}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      `}
    >
      {text}
    </button>
  );
}

function BasicProps() {
  const [clickCount, setClickCount] = useState(0);
  return (
    <section className="p-8 bg-white rounded-xl shadow-2xl">
      <h1 className="text-blue-600 uppercase text-xl font-bold pb-3">
        Basic Props
      </h1>
      <p className="text-sm text-gray-600">
        In React, props (short for "properties") are read-only inputs passed
        from a parent component to a child component to transfer data and
        customize behavior.
      </p>
      <div className="space-y-4 pt-3">
        <h3>Different Colors</h3>
        <div className="flex flex-wrap gap-3">
          <Buttons
            text="Primary Button"
            color="primary"
            onClick={() => setClickCount(clickCount + 1)}
          />
          <Buttons
            text="Secondary Button"
            color="secondary"
            onClick={() => setClickCount(clickCount + 1)}
          />
          <Buttons
            text="Danger Button"
            color="danger"
            onClick={() => setClickCount(clickCount + 1)}
          />
          <Buttons
            text="Success Button"
            color="success"
            onClick={() => setClickCount(clickCount + 1)}
          />
        </div>
      </div>

      <div className="space-y-4 pt-3">
        <h3>Different Sizes </h3>
        <div className="flex flex-wrap items-start gap-3">
          <Buttons
            text="Small"
            size="small"
            color="primary"
            onClick={() => setClickCount(clickCount + 1)}
          />
          <Buttons
            text="Medium(default)"
            color="primary"
            onClick={() => setClickCount(clickCount + 1)}
          />
          <Buttons
            text="Large"
            size="large"
            color="primary"
            onClick={() => setClickCount(clickCount + 1)}
          />
        </div>
      </div>
      <div className="space-y-4 pt-3">
        <h3>Disabled</h3>
        <div className="flex flex-wrap gap-3">
          <Buttons
            text="Enabled"
            color="primary"
            onClick={() => setClickCount(clickCount + 1)}
          />
          <Buttons
            text="Disabled"
            disabled={true}
            color="primary"
            onClick={() => setClickCount(clickCount + 1)}
          />
        </div>
      </div>
      <div className="mt-5 bg-blue-50 py-4 px-3 rounded-xl">
        Click Count: {clickCount}
      </div>
    </section>
  );
}

export default BasicProps;
