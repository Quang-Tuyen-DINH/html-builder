import "./controls.css";

interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function ColorPicker({ label, value, onChange }: ColorPickerProps) {
  return (
    <div className="control">
      <label className="control__label">{label}</label>
      <div className="color-picker">
        <input
          type="color"
          className="color-picker__input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="color-picker__value">{value.toUpperCase()}</span>
      </div>
    </div>
  );
}
