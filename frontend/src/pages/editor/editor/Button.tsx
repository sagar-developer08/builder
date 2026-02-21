import { EditorElement, useEditor } from "@/contexts/EditorContext";
import ElementWrapper from "./ElementWrapper";
import { Button } from "@/components/ui/button";

export default function ButtonElement({ element }: { element: EditorElement }) {
  const { state, switchPage, pages } = useEditor();
  if (Array.isArray(element.content)) return null;
  const content = element.content as { buttonLabel?: string; href?: string };
  const label = content.buttonLabel ?? "Button";
  const href = content.href?.trim();

  const handleClick = (e: React.MouseEvent) => {
    if (state.editor.previewMode && href && href.startsWith("/")) {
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
    <ElementWrapper element={element} className="!w-fit !h-fit">
      {href ? (
        <Button asChild style={element.styles}>
          <a href={href} onClick={handleClick} target={href.startsWith("/") ? "_self" : "_blank"}>
            {label}
          </a>
        </Button>
      ) : (
        <Button style={element.styles} type="button">
          {label}
        </Button>
      )}
    </ElementWrapper>
  );
}
