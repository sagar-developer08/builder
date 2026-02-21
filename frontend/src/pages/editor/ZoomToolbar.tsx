import { useEditor } from "@/contexts/EditorContext";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Maximize, RotateCcw } from "lucide-react";

export default function ZoomToolbar() {
    const { state, dispatch } = useEditor();
    const zoom = state.editor.zoom;
    const pct = Math.round(zoom * 100);

    return (
        <div
            style={{
                position: "fixed",
                bottom: "1rem",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 900,
                display: "flex",
                alignItems: "center",
                gap: "0.25rem",
                padding: "0.25rem 0.5rem",
                borderRadius: "9999px",
                background: "rgba(255,255,255,0.85)",
                backdropFilter: "blur(12px)",
                border: "1px solid hsl(var(--border))",
                boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
            }}
        >
            <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-full"
                onClick={() => dispatch({ type: "ZOOM_OUT" })}
                disabled={zoom <= 0.25}
                title="Zoom Out (Ctrl + Scroll Down)"
            >
                <Minus size={14} />
            </Button>

            <span
                className="text-xs font-medium tabular-nums select-none"
                style={{ minWidth: "3rem", textAlign: "center" }}
            >
                {pct}%
            </span>

            <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-full"
                onClick={() => dispatch({ type: "ZOOM_IN" })}
                disabled={zoom >= 2}
                title="Zoom In (Ctrl + Scroll Up)"
            >
                <Plus size={14} />
            </Button>

            <div style={{ width: 1, height: 16, background: "hsl(var(--border))", margin: "0 0.25rem" }} />

            <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-full"
                onClick={() => dispatch({ type: "SET_ZOOM", payload: { zoom: 0.5 } })}
                title="Fit to Screen (50%)"
            >
                <Maximize size={14} />
            </Button>

            <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-full"
                onClick={() => dispatch({ type: "ZOOM_RESET" })}
                title="Reset to 100%"
            >
                <RotateCcw size={14} />
            </Button>
        </div>
    );
}
