import { EditorElement, useEditor } from "@/contexts/EditorContext";
import ElementWrapper from "./ElementWrapper";
import { Button } from "@/components/ui/button";

export default function ButtonElement({ element }: { element: EditorElement }) {
  if (Array.isArray(element.content)) return null;
  const { state, dispatch, pages, siteContent } = useEditor();
  const isLive = state.editor.liveMode || state.editor.previewMode;
  const content = element.content as { buttonLabel?: string; href?: string };
  const label = content.buttonLabel ?? "Button";
  const href = content.href?.trim();

  const isExternal = href ? /^https?:\/\//i.test(href) || /^mailto:/i.test(href) || /^tel:/i.test(href) : false;

  const handleClick = (e: React.MouseEvent) => {
    if (!isLive || !href) return;
    if (isExternal) return; // let browser handle

    e.preventDefault();
    const slug = href.replace(/^\/+/, "").replace(/\/+$/, "") || "home";

    if (slug === "home") {
      dispatch({ type: "SWITCH_PAGE", payload: { pageId: "home" } });
      if (siteContent) {
        dispatch({ type: "LOAD_DATA", payload: { elements: JSON.parse(siteContent), withLive: true } });
      }
      return;
    }

    const page = pages.find((p) => p.slug === slug || p.id === slug);
    if (page) {
      dispatch({ type: "SWITCH_PAGE", payload: { pageId: page.id } });
      dispatch({ type: "LOAD_DATA", payload: { elements: JSON.parse(page.content), withLive: true } });
    }
  };

  return (
    <ElementWrapper element={element} className="!w-fit !h-fit">
      {href ? (
        <Button asChild style={element.styles} onClick={handleClick}>
          <a
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
          >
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
