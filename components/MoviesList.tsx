import Link from "next/link";
import { getMovies } from "@/lib/tmdb";
import MoviesListCard from "./MoviesListCard";

interface MoviesListProps {
    query?: string;
    sort?: string;
    genreId?: number;
    page?: number;
}

export default async function MoviesList({
                                             query = "",
                                             sort = "popularity.desc",
                                             genreId = 0,
                                             page = 1,
                                         }: MoviesListProps) {
    const result = await getMovies(query, sort, genreId, page);

    const { movies, totalPages } = result;
    const currentPage = result.page;

    function createPageUrl(newPage: number) {
        const params = new URLSearchParams();

        if (query) {
            params.set("query", query);
        }

        params.set("sort", sort);

        if (genreId > 0) {
            params.set("genre", String(genreId));
        }

        params.set("page", String(newPage));

        return `/?${params.toString()}`;
    }

    const buttonStyle = {
        padding: "12px 20px",
        backgroundColor: "#2563eb",
        color: "white",
        textDecoration: "none",
        borderRadius: "8px",
    };

    return (
        <div>
            {movies.length === 0 ? (
                <p>На цій сторінці фільмів не знайдено.</p>
            ) : (
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit, minmax(250px, 1fr))",
                        gap: "20px",
                    }}
                >
                    {movies.map((movie) => (
                        <MoviesListCard
                            key={movie.id}
                            movie={movie}
                        />
                    ))}
                </div>
            )}

            {totalPages > 1 && (
                <nav
                    aria-label="Сторінки фільмів"
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "20px",
                        marginTop: "40px",
                        flexWrap: "wrap",
                    }}
                >
                    {currentPage > 1 && (
                        <Link
                            href={createPageUrl(currentPage - 1)}
                            style={buttonStyle}
                        >
                            ← Попередня
                        </Link>
                    )}

                    <span>
                        Сторінка {currentPage} з {totalPages}
                    </span>

                    {currentPage < totalPages && (
                        <Link
                            href={createPageUrl(currentPage + 1)}
                            style={buttonStyle}
                        >
                            Наступна →
                        </Link>
                    )}
                </nav>
            )}
        </div>
    );
}