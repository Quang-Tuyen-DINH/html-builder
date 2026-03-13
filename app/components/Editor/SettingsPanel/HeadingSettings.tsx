import type { HeadingElement, FontWeight, TextAlign } from "../../../types";
import { useEditorStore } from "../../../store/editorStore";
import { ColorPicker } from "../controls/ColorPicker";
import { SliderControl } from "../controls/SliderControl";
import { RadioGroup } from "../controls/RadioGroup";
import { TextAreaControl } from "../controls/TextAreaControl";

interface HeadingSettingsProps {
  element: HeadingElement;
}

export function HeadingSettings({ element }: HeadingSettingsProps) {
  const { updateElement } = useEditorStore();
  const update = (patch: Partial<HeadingElement>) =>
    updateElement(element.id, patch);

  return (
    <>
      <ColorPicker
        label="Color"
        value={element.color}
        onChange={(v) => update({ color: v })}
      />
      <SliderControl
        label="Font size"
        value={element.fontSize}
        min={14}
        max={72}
        unit="px"
        onChange={(v) => update({ fontSize: v })}
      />
      <RadioGroup<FontWeight>
        label="Font weight"
        value={element.fontWeight}
        options={[
          { value: "light", label: "Light" },
          { value: "regular", label: "Regular" },
          { value: "bold", label: "Bold" },
        ]}
        onChange={(v) => update({ fontWeight: v })}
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
      <TextAreaControl
        label="Content"
        value={element.content}
        onChange={(v) => update({ content: v })}
      />
    </>
  );
}
