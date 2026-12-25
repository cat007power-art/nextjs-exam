import type { MovieDetails } from "@/lib/tmdb";
import StarsRating from "./StarsRating";
import GenreBadge from "./GenreBadge";

interface MovieInfoProps {
    movie: MovieDetails;
}

export default function MovieInfo({
                                      movie,
                                  }: MovieInfoProps) {
    return (
        <section>
            <h1
                style={{
                    fontSize: "32px",
                    marginBottom: "15px",
                }}
            >
                {movie.title}
            </h1>

            {movie.tagline && (
                <p
                    style={{
                        fontStyle: "italic",
                        color: "#9ca3af",
                        marginBottom: "20px",
                    }}
                >
                    {movie.tagline}
                </p>
            )}

            <StarsRating rating={movie.vote_average} />

            <p style={{ marginTop: "20px" }}>
                <strong>Дата виходу:</strong>{" "}
                {movie.release_date || "Невідомо"}
            </p>

            <p>
                <strong>Тривалість:</strong>{" "}
                {movie.runtime
                    ? `${movie.runtime} хв`
                    : "Невідомо"}
            </p>

            <h2 style={{ marginTop: "25px" }}>
                Жанри
            </h2>

            <div
                style={{
                    display: "flex",
                    gap: "10px",
                    flexWrap: "wrap",
                    marginTop: "15px",
                }}
            >
                {movie.genres.map((genre) => (
                    <GenreBadge
                        key={genre.id}
                        id={genre.id}
                        name={genre.name}
                    />
                ))}
            </div>

            <h2 style={{ marginTop: "30px" }}>
                Опис фільму
            </h2>

            <p
                style={{
                    lineHeight: "1.8",
                    marginTop: "15px",
                }}
            >
                {movie.overview || "Опис відсутній"}
            </p>
        </section>
    );
}