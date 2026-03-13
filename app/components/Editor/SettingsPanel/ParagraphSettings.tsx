import type { ParagraphElement, TextAlign } from "../../../types";
import { useEditorStore } from "../../../store/editorStore";
import { ColorPicker } from "../controls/ColorPicker";
import { SliderControl } from "../controls/SliderControl";
import { RadioGroup } from "../controls/RadioGroup";
import { TextAreaControl } from "../controls/TextAreaControl";

interface ParagraphSettingsProps {
  element: ParagraphElement;
}

export function ParagraphSettings({ element }: ParagraphSettingsProps) {
  const { updateElement } = useEditorStore();
  const update = (patch: Partial<ParagraphElement>) =>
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
        min={12}
        max={32}
        unit="px"
        onChange={(v) => update({ fontSize: v })}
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
        rows={5}
        onChange={(v) => update({ content: v })}
      />
    </>
  );
}
