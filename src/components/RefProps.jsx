import { useRef, forwardRef } from "react";

//Input component that accepts a ref prop
const CustomInput = forwardRef(({ label, placeholder, className }, ref) => {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 font-medium mb-2">{label}</label>
      <input
        ref={ref}
        type="text"
        placeholder={placeholder}
        className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
      />
    </div>
  );
});

//The displayName property in JavaScript is a non-standard property used primarily by debugging tools, browsers, and libraries like React to show a human-readable name for a function or component
CustomInput.displayName = "CustomInput";

function RefProps() {
  const inputRef = useRef(null);
  const secondInputRef = useRef(null);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const getInputValue = () => {
    if (inputRef.current) {
      alert(`Input value: ${inputRef.current.value}`);
    }
  };

  const clearInput = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.focus();
    }
  };

  const focusSecondInput = () => {
    secondInputRef.current?.focus();
  };

  return (
    <section className="p-8 bg-white rounded-xl shadow-lg">
      <h2>RefProps</h2>
      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. A fugit eaque
        vitae illum incidunt eius totam! Unde sunt, laudantium libero ad
        accusamus sint odit vel, reiciendis modi doloribus harum aspernatur!
      </p>

      <div>
        <div>
          <h3>Try it out</h3>
          <CustomInput
            ref={inputRef}
            label="First Input with ref"
            placeholder="Type something..."
          />
          <CustomInput
            ref={secondInputRef}
            label="Second Input with ref"
            placeholder="Type something else..."
          />
          <div className="flex, flex-wrap gap-3 mt-4">
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition mr-4"
              onClick={focusInput}
            >
              Focus First Input
            </button>
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition mr-4"
              onClick={getInputValue}
            >
              Get First Input Value
            </button>
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition mr-4"
              onClick={clearInput}
            >
              Clear first Input
            </button>
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition mr-4"
              onClick={focusSecondInput}
            >
              Focus Second Input
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RefProps;
