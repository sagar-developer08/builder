import { EditorElement } from "@/contexts/EditorContext";
import ElementWrapper from "./ElementWrapper";
import { icons, Star } from "lucide-react";

export default function IconElement({ element }: { element: EditorElement }) {
  if (Array.isArray(element.content)) return null;
  const content = element.content as { iconName?: string; href?: string };
  const name = content.iconName || "Star";
  const href = content.href?.trim();
  const IconComponent = (icons as Record<string, typeof Star>)[name] || Star;

  // Parse size from fontSize style, handling px and rem units
  let size = 24;
  if (element.styles?.fontSize) {
    const raw = String(element.styles.fontSize);
    if (raw.endsWith("rem")) {
      size = Math.round(parseFloat(raw) * 16) || 24;
    } else {
      size = parseInt(raw, 10) || 24;
    }
  }

  const { fontSize: _fs, ...iconStyles } = element.styles || {};
  const icon = <IconComponent size={size} className="shrink-0" style={iconStyles} />;

  return (
    <ElementWrapper element={element} className="!w-fit !h-fit inline-flex">
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex">
          {icon}
        </a>
      ) : (
        icon
      )}
    </ElementWrapper>
  );
}
