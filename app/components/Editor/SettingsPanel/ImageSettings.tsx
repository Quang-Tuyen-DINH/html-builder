import type { ImageElement } from "../../../types";
import { useEditorStore } from "../../../store/editorStore";
import { TextInputControl } from "../controls/TextInputControl";
import { SliderControl } from "../controls/SliderControl";

interface ImageSettingsProps {
  element: ImageElement;
}

export function ImageSettings({ element }: ImageSettingsProps) {
  const { updateElement } = useEditorStore();
  const update = (patch: Partial<ImageElement>) =>
    updateElement(element.id, patch);

  return (
    <>
      <TextInputControl
        label="Image URL"
        value={element.src}
        placeholder="https://example.com/image.jpg"
        onChange={(v) => update({ src: v })}
      />
      <TextInputControl
        label="Alt text"
        value={element.alt}
        placeholder="Describe the image"
        onChange={(v) => update({ alt: v })}
      />
      <SliderControl
        label="Border radius"
        value={element.borderRadius}
        min={0}
        max={200}
        unit="px"
        onChange={(v) => update({ borderRadius: v })}
      />
    </>
  );
}
