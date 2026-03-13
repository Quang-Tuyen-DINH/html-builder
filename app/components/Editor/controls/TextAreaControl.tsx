import "./controls.css";

interface TextAreaControlProps {
  label: string;
  value: string;
  rows?: number;
  onChange: (value: string) => void;
}

export function TextAreaControl({
  label,
  value,
  rows = 4,
  onChange,
}: TextAreaControlProps) {
  return (
    <div className="control">
      <label className="control__label">{label}</label>
      <textarea
        className="textarea"
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
