import { useEffect, useState } from "react";
import { useDebounce } from "../../../hooks/useDebounce";
import "./controls.css";

interface TextAreaControlProps {
  label: string;
  value: string;
  rows?: number;
  onChange: (value: string) => void;
  debounceMs?: number;
}

export function TextAreaControl({
  label,
  value,
  rows = 4,
  onChange,
  debounceMs = 300,
}: TextAreaControlProps) {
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
      <textarea
        className="textarea"
        value={localValue}
        rows={rows}
        onChange={(e) => setLocalValue(e.target.value)}
      />
    </div>
  );
}
