import Link from "next/link";
import type { Movie } from "@/lib/tmdb";
import PosterPreview from "./PosterPreview";
import StarsRating from "./StarsRating";

interface MoviesListCardProps {
    movie: Movie;
}

export default function MoviesListCard({
                                           movie,
                                       }: MoviesListCardProps) {
    return (
        <Link
            href={`/movies/${movie.id}`}
            className="movie-card-link"
        >
            <article className="movie-card">
                <div className="movie-card-poster">
                    <PosterPreview
                        posterPath={movie.poster_path}
                        title={movie.title}
                    />
                </div>

                <div className="movie-card-content">
                    <h3 className="movie-card-title">
                        {movie.title}
                    </h3>

                    <StarsRating
                        rating={movie.vote_average}
                    />

                    <p className="movie-card-date">
                        📅 {movie.release_date || "Дата невідома"}
                    </p>

                    <p className="movie-card-description">
                        {movie.overview || "Опис відсутній"}
                    </p>
                </div>
            </article>
        </Link>
    );
}