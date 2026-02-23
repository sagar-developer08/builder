import { useState, useMemo } from "react";
import { icons, type LucideIcon } from "lucide-react";
import { Input } from "@/components/ui/input";

const POPULAR_ICONS = [
    "Star", "Heart", "Mail", "Phone", "MapPin", "Search", "Menu", "Home",
    "User", "Settings", "Link", "Image", "FileText", "Check", "X",
    "ChevronRight", "ChevronDown", "ArrowRight", "ArrowLeft", "ArrowUp",
    "ArrowDown", "Plus", "Minus", "Eye", "EyeOff", "Lock", "Unlock",
    "Bell", "Calendar", "Clock", "Download", "Upload", "Share", "Trash",
    "Edit", "Copy", "ExternalLink", "Globe", "ShoppingCart", "CreditCard",
    "Bookmark", "Tag", "Zap", "Sun", "Moon", "Cloud", "Music", "Camera",
    "Video", "Mic", "Send", "MessageCircle", "ThumbsUp", "Award",
    "Gift", "Coffee", "Smile", "Frown", "AlertCircle", "Info", "HelpCircle",
];

interface IconPickerProps {
    value: string;
    onChange: (iconName: string) => void;
}

export default function IconPicker({ value, onChange }: IconPickerProps) {
    const [search, setSearch] = useState("");

    const filteredIcons = useMemo(() => {
        const allIconNames = Object.keys(icons);
        if (!search.trim()) {
            // Show popular icons first, then rest alphabetically
            const popularSet = new Set(POPULAR_ICONS);
            const popular = POPULAR_ICONS.filter((name) => allIconNames.includes(name));
            const rest = allIconNames.filter((name) => !popularSet.has(name)).sort();
            return [...popular, ...rest];
        }
        const q = search.toLowerCase();
        return allIconNames.filter((name) => name.toLowerCase().includes(q));
    }, [search]);

    // Only show a manageable amount
    const displayIcons = filteredIcons.slice(0, 60);

    return (
        <div className="space-y-2">
            <Input
                placeholder="Search icons..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-8 text-xs"
            />
            <div className="grid grid-cols-6 gap-1 max-h-[180px] overflow-y-auto rounded border p-1.5">
                {displayIcons.length === 0 && (
                    <p className="col-span-6 text-xs text-muted-foreground text-center py-2">No icons found</p>
                )}
                {displayIcons.map((iconName) => {
                    const Ic = icons[iconName as keyof typeof icons] as LucideIcon;
                    if (!Ic) return null;
                    return (
                        <button
                            key={iconName}
                            type="button"
                            title={iconName}
                            onClick={() => onChange(iconName)}
                            className={`flex items-center justify-center p-1.5 rounded transition-colors ${value === iconName
                                    ? "border-2 border-primary bg-primary/10"
                                    : "border border-transparent hover:bg-muted"
                                }`}
                        >
                            <Ic size={16} />
                        </button>
                    );
                })}
            </div>
            {filteredIcons.length > 60 && (
                <p className="text-[10px] text-muted-foreground text-center">
                    Showing 60 of {filteredIcons.length} — search to find more
                </p>
            )}
        </div>
    );
}
