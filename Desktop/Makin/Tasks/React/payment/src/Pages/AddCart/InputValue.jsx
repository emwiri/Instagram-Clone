import React from "react";

const InputValue = ({ label, type, id, placeholder ,pattern,value,onChange,disabled  }) => {
  return (
    <div className="flex flex-col items-end gap-1">
      <label htmlFor={id} className="text-gray-700 font-medium">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        pattern={pattern}
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-0 focus:ring-1 focus:ring-blue-500"
        value={value}
        onChange={onChange}
        disabled = {disabled}
      />
    </div>
  );
};

export default InputValue;
