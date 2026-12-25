interface PosterPreviewProps {
    posterPath: string | null;
    title: string;
}

export default function PosterPreview({
                                          posterPath,
                                          title,
                                      }: PosterPreviewProps) {
    if (!posterPath) {
        return <p>Постер відсутній</p>;
    }

    return (
        <img
            src={`https://image.tmdb.org/t/p/w500${posterPath}`}
            alt={title}
            width={250}
            style={{
                width: "100%",
                height: "auto",
                objectFit: "contain",
                borderRadius: "10px",
                display: "block",
            }}
        />
    );
}