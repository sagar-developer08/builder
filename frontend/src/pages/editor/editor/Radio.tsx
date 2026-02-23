import { useRef, useEffect, useState } from "react";
import { EditorElement, useEditor } from "@/contexts/EditorContext";
import ElementWrapper from "./ElementWrapper";
import { Label } from "@/components/ui/label";

export default function RadioElement({ element }: { element: EditorElement }) {
  const { state } = useEditor();
  const isLive = state.editor.liveMode || state.editor.previewMode;
  const radioRef = useRef<HTMLInputElement>(null);
  const [parentId, setParentId] = useState<string>("");

  // Walk up the DOM to find the nearest parent container's data-element-id
  useEffect(() => {
    if (!radioRef.current) return;
    let node: HTMLElement | null = radioRef.current.parentElement;
    while (node) {
      const eid = node.getAttribute("data-element-id");
      if (eid && eid !== element.id) {
        setParentId(eid);
        return;
      }
      node = node.parentElement;
    }
  }, [element.id]);

  if (Array.isArray(element.content)) return null;
  const content = element.content as { innerText?: string; name?: string; value?: string };
  const label = content.innerText ?? "Radio";
  // Scope radio group name by parent container so each container has independent groups
  const baseName = content.name || "radio";
  const name = parentId ? `${baseName}_${parentId}` : baseName;
  const value = content.value ?? "option1";

  return (
    <ElementWrapper element={element} className="!w-fit !h-fit">
      <div className="flex items-center gap-2">
        {isLive ? (
          <input
            ref={radioRef}
            type="radio"
            name={name}
            value={value}
            className="h-4 w-4"
            style={element.styles}
          />
        ) : (
          <input
            ref={radioRef}
            type="radio"
            name={name}
            value={value}
            checked={false}
            readOnly
            className="h-4 w-4"
            style={element.styles}
          />
        )}
        <Label className="text-sm">{label}</Label>
      </div>
    </ElementWrapper>
  );
}

