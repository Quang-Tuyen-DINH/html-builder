import type { SpacerElement } from "../../../types";
import { useEditorStore } from "../../../store/editorStore";
import { SliderControl } from "../controls/SliderControl";

interface SpacerSettingsProps {
  element: SpacerElement;
}

export function SpacerSettings({ element }: SpacerSettingsProps) {
  const { updateElement } = useEditorStore();

  return (
    <SliderControl
      label="Height"
      value={element.height}
      min={4}
      max={120}
      unit="px"
      onChange={(v) => updateElement(element.id, { height: v })}
    />
  );
}
