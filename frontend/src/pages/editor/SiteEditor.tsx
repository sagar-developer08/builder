import { useEffect, useRef, useCallback } from "react";
import { useEditor } from "@/contexts/EditorContext";
import { Button } from "@/components/ui/button";
import Recursive from "./editor/Recursive";
import styles from "./SiteEditor.module.scss";
import { cn } from "@/lib/utils";

export default function SiteEditor({ liveMode, initialContent }: { siteId?: string; liveMode?: boolean; initialContent?: string | null }) {
  const { state, dispatch, getCurrentPageContent } = useEditor();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialContent !== undefined) {
      dispatch({
        type: "LOAD_DATA",
        payload: {
          elements: initialContent ? JSON.parse(initialContent) : undefined,
          withLive: !!liveMode,
        },
      });
      if (liveMode) {
        dispatch({ type: "TOGGLE_LIVE_MODE", payload: { value: true } });
      }
      return;
    }
    const content = getCurrentPageContent();
    dispatch({
      type: "LOAD_DATA",
      payload: {
        elements: content ? JSON.parse(content) : undefined,
        withLive: false,
      },
    });
  }, [dispatch, liveMode, initialContent, state.editor.currentPageId, getCurrentPageContent]);

  const handleClick = () => dispatch({ type: "CHANGE_SELECTED_ELEMENT", payload: {} });
  const handleExitPreview = () => {
    dispatch({ type: "TOGGLE_PREVIEW_MODE" });
    dispatch({ type: "TOGGLE_LIVE_MODE" });
  };

  const isLive = state.editor.previewMode || state.editor.liveMode;
  const zoom = state.editor.zoom;

  // Ctrl+Wheel zoom handler
  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      if (isLive) return;
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      if (e.deltaY < 0) {
        dispatch({ type: "ZOOM_IN" });
      } else {
        dispatch({ type: "ZOOM_OUT" });
      }
    },
    [isLive, dispatch]
  );

  return (
    <div
      ref={wrapperRef}
      className={cn(
        styles.wrapper,
        isLive && styles.wrapperLive,
        !state.editor.previewMode && !state.editor.liveMode && "max-h-[calc(100vh-65px)]"
      )}
      onWheel={handleWheel}
    >
      <div
        className={cn(styles.canvas, isLive && styles.canvasLive)}
        style={!isLive ? { transform: `scale(${zoom})` } : undefined}
        onClick={handleClick}
      >
        <Button
          variant="default"
          size="icon"
          onClick={handleExitPreview}
          className={cn(
            styles.exitPreview,
            "w-24 h-12 rounded-lg shadow-lg",
            state.editor.previewMode ? "" : styles.exitPreviewHidden
          )}
        >
          Exit Preview
        </Button>
        {Array.isArray(state.editor.elements) &&
          state.editor.elements.map((el) => <Recursive key={el.id} element={el} />)}
      </div>
    </div>
  );
}
