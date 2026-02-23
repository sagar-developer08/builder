import { EditorElement, useEditor } from "@/contexts/EditorContext";
import ElementWrapper from "./ElementWrapper";

export default function LinkElement({ element }: { element: EditorElement }) {
  if (Array.isArray(element.content)) return null;
  const { state, dispatch, pages, siteContent } = useEditor();
  const isLive = state.editor.liveMode || state.editor.previewMode;
  const content = element.content as { innerText?: string; href?: string };
  const text = content.innerText ?? "Link";
  const href = content.href?.trim() || "#";

  // Determine if this is an external link
  const isExternal = /^https?:\/\//i.test(href) || /^mailto:/i.test(href) || /^tel:/i.test(href);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // In editor mode, prevent navigation
    if (!isLive) {
      e.preventDefault();
      return;
    }

    // External links — let browser open in new tab
    if (isExternal) return;

    // Internal page navigation
    e.preventDefault();

    // Normalise href to a slug: "/about" -> "about", "/" or "" -> "home"
    const slug = href.replace(/^\/+/, "").replace(/\/+$/, "") || "home";

    // Navigate to home page
    if (slug === "home") {
      dispatch({ type: "SWITCH_PAGE", payload: { pageId: "home" } });
      if (siteContent) {
        dispatch({ type: "LOAD_DATA", payload: { elements: JSON.parse(siteContent), withLive: true } });
      }
      return;
    }

    // Navigate to a specific page by slug or id
    const page = pages.find((p) => p.slug === slug || p.id === slug);
    if (page) {
      dispatch({ type: "SWITCH_PAGE", payload: { pageId: page.id } });
      dispatch({ type: "LOAD_DATA", payload: { elements: JSON.parse(page.content), withLive: true } });
    }
  };

  return (
    <ElementWrapper element={element} className="!w-fit !h-fit inline-flex">
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        style={element.styles}
        className="inline cursor-pointer"
        onClick={handleClick}
      >
        {text}
      </a>
    </ElementWrapper>
  );
}
