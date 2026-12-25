import { useState } from "react";

// text field with a floating label (WooCommerce blocks markup)
export default function TextInput({ id, label, className = "", defaultValue = "", onChange, ...rest }) {
  const [filled, setFilled] = useState(!!defaultValue);
  const [focused, setFocused] = useState(false);
  return (
    <div className={`wc-block-components-text-input ${className}${filled || focused ? " is-active" : ""}`}>
      <input type="text" id={id} name={id} defaultValue={defaultValue} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onChange={(e) => { setFilled(!!e.target.value); onChange?.(e); }} {...rest} />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}
