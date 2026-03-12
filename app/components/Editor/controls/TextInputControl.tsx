import "./controls.css";

interface TextInputControlProps {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

export function TextInputControl({
  label,
  value,
  placeholder,
  onChange,
}: TextInputControlProps) {
  return (
    <div className="control">
      <label className="control__label">{label}</label>
      <input
        type="text"
        className="text-input"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
