import { useEditorStore } from "../../../store/editorStore";
import { ColorPicker } from "../controls/ColorPicker";
import { SliderControl } from "../controls/SliderControl";

export function PageSettings() {
  const { pageSettings, updatePageSettings } = useEditorStore();

  return (
    <>
      <ColorPicker
        label="Background color"
        value={pageSettings.backgroundColor}
        onChange={(v) => updatePageSettings({ backgroundColor: v })}
      />
      <SliderControl
        label="Page width"
        value={pageSettings.maxWidth}
        min={400}
        max={1100}
        step={20}
        unit="px"
        onChange={(v) => updatePageSettings({ maxWidth: v })}
      />
    </>
  );
}
