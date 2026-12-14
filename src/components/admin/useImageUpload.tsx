"use client";

import React, { useRef, useState } from "react";
import { IMAGE_ACCEPT, MAX_IMAGES_PER_UPLOAD, uploadImages } from "@/lib/admin/imageLinks";

/** Uploads photos picked from this device, or dropped onto `dropHandlers`, to UploadThing. */
export function useImageUpload(multiple: boolean, onUploaded: (urls: string[]) => void) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");

  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    const limit = multiple ? MAX_IMAGES_PER_UPLOAD : 1;
    setUploading(Math.min(files.length, limit));
    setError("");
    try {
      const urls = await uploadImages(files, limit);
      if (urls.length) onUploaded(urls);
      else setError("Choose a JPG, PNG, WEBP or GIF photo.");
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Upload failed. Try again.");
    } finally {
      setUploading(0);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const dropHandlers = {
    onDragEnter: (event: React.DragEvent) => { event.preventDefault(); setDragActive(true); },
    onDragOver: (event: React.DragEvent) => event.preventDefault(),
    onDragLeave: () => setDragActive(false),
    onDrop: (event: React.DragEvent) => { event.preventDefault(); setDragActive(false); if (!uploading) void upload(event.dataTransfer.files); },
  };

  const fileInput = (
    <input ref={inputRef} type="file" accept={IMAGE_ACCEPT} multiple={multiple} onChange={(event) => void upload(event.target.files)} className="hidden" />
  );

  return { uploading, dragActive, error, dropHandlers, fileInput, pick: () => inputRef.current?.click() };
}
