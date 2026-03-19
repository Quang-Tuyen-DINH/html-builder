import { useEffect, useState } from "react";
import { useDebounce } from "../../../hooks/useDebounce";
import "./controls.css";

interface TextInputControlProps {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  debounceMs?: number;
}

export function TextInputControl({
  label,
  value,
  placeholder,
  onChange,
  debounceMs = 300,
}: TextInputControlProps) {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const debouncedValue = useDebounce(localValue, debounceMs);

  useEffect(() => {
    if (debouncedValue !== value) onChange(debouncedValue);
  }, [debouncedValue, value, onChange]);

  return (
    <div className="control">
      <label className="control__label">{label}</label>
      <input
        type="text"
        className="text-input"
        value={localValue}
        placeholder={placeholder}
        onChange={(e) => setLocalValue(e.target.value)}
      />
    </div>
  );
}
