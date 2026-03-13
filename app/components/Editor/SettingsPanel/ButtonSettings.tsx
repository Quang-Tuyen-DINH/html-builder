import type { ButtonElement, TextAlign } from "../../../types";
import { useEditorStore } from "../../../store/editorStore";
import { ColorPicker } from "../controls/ColorPicker";
import { SliderControl } from "../controls/SliderControl";
import { TextInputControl } from "../controls/TextInputControl";
import { RadioGroup } from "../controls/RadioGroup";

interface ButtonSettingsProps {
  element: ButtonElement;
}

export function ButtonSettings({ element }: ButtonSettingsProps) {
  const { updateElement } = useEditorStore();
  const update = (patch: Partial<ButtonElement>) =>
    updateElement(element.id, patch);

  return (
    <>
      <TextInputControl
        label="Label"
        value={element.content}
        onChange={(v) => update({ content: v })}
      />
      <TextInputControl
        label="Link URL"
        value={element.href}
        placeholder="https://example.com"
        onChange={(v) => update({ href: v })}
      />
      <RadioGroup<TextAlign>
        label="Alignment"
        value={element.textAlign}
        options={[
          { value: "left", label: "Left" },
          { value: "center", label: "Center" },
          { value: "right", label: "Right" },
        ]}
        onChange={(v) => update({ textAlign: v })}
      />
      <ColorPicker
        label="Text color"
        value={element.color}
        onChange={(v) => update({ color: v })}
      />
      <ColorPicker
        label="Background color"
        value={element.backgroundColor}
        onChange={(v) => update({ backgroundColor: v })}
      />
      <SliderControl
        label="Border radius"
        value={element.borderRadius}
        min={0}
        max={100}
        unit="px"
        onChange={(v) => update({ borderRadius: v })}
      />
      <SliderControl
        label="Font size"
        value={element.fontSize}
        min={12}
        max={24}
        unit="px"
        onChange={(v) => update({ fontSize: v })}
      />
    </>
  );
}
