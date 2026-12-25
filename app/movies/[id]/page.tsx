import { Suspense } from "react";
import Link from "next/link";
import { getMovieById } from "@/lib/tmdb";
import PosterPreview from "@/components/PosterPreview";
import MovieInfo from "@/components/MovieInfo";

interface MoviePageProps {
    params: Promise<{ id: string }>;
}

export default function MoviePage({
                                      params,
                                  }: MoviePageProps) {
    return (
        <Suspense fallback={<p>Завантаження фільму...</p>}>
            <MoviePageContent params={params} />
        </Suspense>
    );
}

async function MoviePageContent({
                                    params,
                                }: MoviePageProps) {
    const { id } = await params;

    const movie = await getMovieById(id);

    return (
        <main
            style={{
                padding: "30px",
                maxWidth: "1100px",
                margin: "0 auto",
                width: "100%",
            }}
        >
            <Link
                href="/"
                style={{
                    display: "inline-block",
                    marginBottom: "30px",
                    color: "#e50914",
                    textDecoration: "none",
                    fontWeight: "bold",
                }}
            >
                ← Назад до фільмів
            </Link>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                    gap: "40px",
                    alignItems: "start",
                }}
            >
                <div style={{ maxWidth: "400px" }}>
                    <PosterPreview
                        posterPath={movie.poster_path}
                        title={movie.title}
                    />
                </div>

                <MovieInfo movie={movie} />
            </div>
        </main>
    );
}