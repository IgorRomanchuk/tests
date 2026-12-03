import React, {
  forwardRef,
  useId,
  useRef,
  useState,
  useImperativeHandle,
} from "react";

import "./input.css";

interface Props
  extends Omit<
    React.DetailedHTMLProps<
      React.InputHTMLAttributes<HTMLInputElement>,
      HTMLInputElement
    >,
    "type"
  > {
  icon?: React.ReactNode;
  placeholder?: string;
  floatingPlaceholder?: boolean;
  appearance?: "gray" | "white";
  password?: boolean;
  deletable?: boolean;
  type?: React.HTMLInputTypeAttribute;
  className?: string;
  inputClassName?: string;
}

const Input = forwardRef<HTMLInputElement, Props>(
  (
    {
      icon,
      placeholder,
      floatingPlaceholder,
      appearance = "white",
      password,
      deletable,
      value,
      defaultValue,
      onChange,
      className = "",
      inputClassName = "",
      type = "text",
      id,
      ...rest
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const innerRef = useRef<HTMLInputElement>(null);
    const autoId = useId();
    const inputId = id ?? autoId;

    useImperativeHandle(ref, () => innerRef.current as HTMLInputElement, []);

    const inputType = password ? (showPassword ? "text" : "password") : type;

    const isControlled = value !== undefined;
    const hasValue = isControlled
      ? Boolean(value)
      : Boolean(defaultValue ?? innerRef.current?.value);

    const handleClear = () => {
      const el = innerRef.current;
      if (!el) return;

      const nativeSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value",
      )?.set;
      nativeSetter?.call(el, "");
      el.dispatchEvent(new Event("input", { bubbles: true }));
    };

    const canClear = deletable && hasValue;

    return (
      <div className={`input-wrapper ${appearance} ${className}`.trim()}>
        {icon != null && <span className="input-icon">{icon}</span>}

        <div className="input-field">
          <input
            data-testId={id}
            ref={innerRef}
            id={inputId}
            type={inputType}
            value={value}
            defaultValue={defaultValue}
            placeholder={floatingPlaceholder && placeholder ? " " : placeholder}
            onChange={onChange}
            className={inputClassName}
            {...rest}
          />
          {floatingPlaceholder && placeholder && (
            <label htmlFor={inputId}>{placeholder}</label>
          )}
        </div>

        {canClear && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Очистить поле"
          >
            ✕
          </button>
        )}

        {password && (
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
            aria-pressed={showPassword}
          >
            {showPassword ? "Скрыть" : "Показать"}
          </button>
        )}
      </div>
    );
  },
);

export default Input;
