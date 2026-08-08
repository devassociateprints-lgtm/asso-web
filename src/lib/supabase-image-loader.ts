"use client";

const SUPABASE_OBJECT_PATH = "/storage/v1/object/public/";
const SUPABASE_RENDER_PATH = "/storage/v1/render/image/public/";

type SupabaseImageLoaderProps = {
  src: string;
  width: number;
  quality?: number;
};

export default function supabaseImageLoader({
  src,
  width,
  quality,
}: SupabaseImageLoaderProps) {
  if (!src.includes(SUPABASE_OBJECT_PATH)) {
    const separator = src.includes("?") ? "&" : "?";
    return `${src}${separator}w=${width}`;
  }

  const renderUrl = src.replace(SUPABASE_OBJECT_PATH, SUPABASE_RENDER_PATH);
  const separator = renderUrl.includes("?") ? "&" : "?";
  return `${renderUrl}${separator}width=${width}&resize=contain&quality=${quality ?? 75}`;
}
