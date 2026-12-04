export function Image({ src, alt }) {
    return (
        <img
            src={src}
            alt={alt}
            className="w-16 h-16 rounded-lg object-cover shrink-0"
        />
    );
}