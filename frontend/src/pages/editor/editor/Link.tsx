import { EditorElement, useEditor } from "@/contexts/EditorContext";
import ElementWrapper from "./ElementWrapper";

export default function LinkElement({ element }: { element: EditorElement }) {
  const { state, switchPage, pages } = useEditor();
  if (Array.isArray(element.content)) return null;
  const content = element.content as { innerText?: string; href?: string };
  const text = content.innerText ?? "Link";
  const href = content.href?.trim() || "#";

  const handleClick = (e: React.MouseEvent) => {
    if (state.editor.previewMode && href.startsWith("/")) {
      e.preventDefault();
      const slug = href.substring(1);
      if (!slug || slug === "home") {
        switchPage("home");
      } else {
        const page = pages.find((p) => p.slug === slug);
        if (page) {
          switchPage(page.id);
        }
      }
    }
  };

  return (
    <ElementWrapper element={element} className="!w-fit !h-fit inline-flex">
      <a
        href={href}
        onClick={handleClick}
        target={href.startsWith("/") ? "_self" : "_blank"}
        rel="noopener noreferrer"
        style={element.styles}
        className="inline"
      >
        {text}
      </a>
    </ElementWrapper>
  );
}
