export const getImageUrl = (path) => {
    if (!path) return "";

    // Absolute URLs (Cloudinary, external images, etc.)
    if (
        path.startsWith("http") ||
        path.startsWith("data:") ||
        path.startsWith("blob:")
    ) {
        return path;
    }

    const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    // Backend uploaded images
    if (path.startsWith("/uploads")) {
        return `${baseUrl}${path}`;
    }

    return path;
};
// export const getImageUrl = (path) => {
//     if (!path) return '';
//     // Cloudinary URLs and absolute URLs are returned as is
//     if (path.startsWith('http') || path.startsWith('data:') || path.startsWith('blob:')) return path;

//     // Fallback for any legacy local uploads
//     const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
//     if (path.startsWith('/uploads')) return `${baseUrl}${path}`;

//     return path;
// };
