import { useState } from "react";
import { EditorElement, useEditor } from "@/contexts/EditorContext";
import ElementWrapper from "./ElementWrapper";
import { Label } from "@/components/ui/label";

export default function CheckboxElement({ element }: { element: EditorElement }) {
  const { state } = useEditor();
  const isLive = state.editor.liveMode || state.editor.previewMode;
  if (Array.isArray(element.content)) return null;
  const content = element.content as { innerText?: string; checked?: boolean };
  const label = content.innerText ?? "Checkbox";
  const configuredChecked = content.checked === true;

  const [localChecked, setLocalChecked] = useState(configuredChecked);

  return (
    <ElementWrapper element={element} className="!w-fit !h-fit">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isLive ? localChecked : configuredChecked}
          onChange={isLive ? () => setLocalChecked((prev) => !prev) : undefined}
          readOnly={!isLive}
          className="h-4 w-4 rounded border-input"
          style={element.styles}
        />
        <Label className="text-sm">{label}</Label>
      </div>
    </ElementWrapper>
  );
}
