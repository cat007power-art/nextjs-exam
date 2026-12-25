interface StarsRatingProps {
    rating: number;
}

export default function StarsRating({
                                        rating,
                                    }: StarsRatingProps) {
    const safeRating = Number.isFinite(rating)
        ? Math.max(0, Math.min(rating, 10))
        : 0;

    const stars = Math.round(safeRating / 2);

    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
            }}
        >
            <span
                aria-hidden="true"
                style={{
                    color: "#facc15",
                    fontSize: "22px",
                    letterSpacing: "2px",
                }}
            >
                {"★".repeat(stars)}
                {"☆".repeat(5 - stars)}
            </span>

            <span
                style={{
                    fontSize: "16px",
                    fontWeight: "bold",
                }}
            >
                {safeRating.toFixed(1)}/10
            </span>
        </div>
    );
}