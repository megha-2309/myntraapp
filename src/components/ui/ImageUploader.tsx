import { useState, useRef } from "react";
import { Upload, X, Loader2, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { uploadImage } from "@/lib/api";
import { toast } from "sonner";

interface ImageUploaderProps {
    value: string;                          // current image URL
    onChange: (url: string) => void;        // called with new url after upload
    label?: string;
    className?: string;
    previewSize?: "sm" | "md" | "lg";      // controls preview box
}

const sizeMap = {
    sm: "w-24 h-24",
    md: "w-36 h-36",
    lg: "w-full h-48",
};

export default function ImageUploader({
    value,
    onChange,
    label = "Upload Image",
    className,
    previewSize = "md",
}: ImageUploaderProps) {
    const [uploading, setUploading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFile = async (file: File) => {
        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image must be smaller than 5MB");
            return;
        }
        try {
            setUploading(true);
            const url = await uploadImage(file);
            onChange(url);
            toast.success("Image uploaded!");
        } catch (err: any) {
            toast.error(err?.response?.data?.error || "Image upload failed");
        } finally {
            setUploading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
        e.target.value = "";
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith("image/")) handleFile(file);
    };

    return (
        <div className={cn("space-y-2", className)}>
            {label && (
                <p className="text-sm font-medium text-foreground">{label}</p>
            )}

            {/* Preview */}
            {value && (
                <div className={cn("relative rounded-lg overflow-hidden bg-muted border", sizeMap[previewSize])}>
                    <img
                        src={value}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => ((e.target as HTMLImageElement).src = "/placeholder.svg")}
                    />
                    <button
                        type="button"
                        onClick={() => onChange("")}
                        className="absolute top-1 right-1 bg-black/60 hover:bg-black/80 text-white rounded-full p-0.5 transition"
                        title="Remove image"
                    >
                        <X className="w-3 h-3" />
                    </button>
                </div>
            )}

            {/* Drop Zone / Button */}
            <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => !uploading && inputRef.current?.click()}
                className={cn(
                    "flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-xl p-4 cursor-pointer transition-colors select-none",
                    uploading
                        ? "border-primary/50 bg-primary/5 cursor-not-allowed"
                        : "border-border hover:border-primary/60 hover:bg-muted/50"
                )}
            >
                {uploading ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin text-primary" />
                        <p className="text-xs text-muted-foreground">Uploading...</p>
                    </>
                ) : (
                    <>
                        {value ? (
                            <Upload className="w-5 h-5 text-muted-foreground" />
                        ) : (
                            <ImageIcon className="w-6 h-6 text-muted-foreground" />
                        )}
                        <p className="text-xs text-center text-muted-foreground">
                            {value ? "Click to change image" : "Click or drag & drop an image"}
                        </p>
                        <p className="text-xs text-muted-foreground/60">PNG, JPG, WebP up to 5MB</p>
                    </>
                )}
            </div>

            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={handleChange}
                className="hidden"
            />
        </div>
    );
}
