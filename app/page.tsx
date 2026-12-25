import { Suspense } from "react";
import MoviesList from "@/components/MoviesList";
import { getGenres } from "@/lib/tmdb";

interface MoviesPageProps {
    searchParams: Promise<{
        query?: string | string[];
        sort?: string | string[];
        genre?: string | string[];
        page?: string | string[];
    }>;
}

export default function MoviesPage({
                                       searchParams,
                                   }: MoviesPageProps) {
    return (
        <Suspense fallback={<p>Завантаження сторінки...</p>}>
            <MoviesPageContent searchParams={searchParams} />
        </Suspense>
    );
}

async function MoviesPageContent({
                                     searchParams,
                                 }: MoviesPageProps) {
    const params = await searchParams;

    const query =
        typeof params.query === "string"
            ? params.query
            : "";

    const allowedSorts = [
        "popularity.desc",
        "vote_average.desc",
        "primary_release_date.desc",
        "primary_release_date.asc",
    ];

    const requestedSort =
        typeof params.sort === "string"
            ? params.sort
            : "popularity.desc";

    const sort = allowedSorts.includes(requestedSort)
        ? requestedSort
        : "popularity.desc";

    const genres = await getGenres();

    const requestedGenre =
        typeof params.genre === "string"
            ? params.genre
            : "0";

    const genreId = genres.some(
        (genre) => String(genre.id) === requestedGenre
    )
        ? Number(requestedGenre)
        : 0;

    const requestedPage =
        typeof params.page === "string"
            ? Number(params.page)
            : 1;

    const page =
        Number.isSafeInteger(requestedPage) && requestedPage > 0
            ? Math.min(requestedPage, 500)
            : 1;

    return (
        <main className="movies-main">
            <div className="movies-heading">
                <h1>🎬 Movies App</h1>
                <p>
                    Знаходь улюблені фільми,
                    переглядай рейтинги та відкривай нові історії
                </p>
            </div>

            <section className="filters-section">
                <h2>Знайти фільм</h2>

                <form
                    action="/"
                    method="GET"
                    className="filters-form"
                >
                    <div className="filter-group filter-search">
                        <label htmlFor="movie-search">
                            Назва фільму
                        </label>

                        <input
                            id="movie-search"
                            type="text"
                            name="query"
                            placeholder="Наприклад, Batman..."
                            defaultValue={query}
                        />
                    </div>

                    <div className="filter-group">
                        <label htmlFor="movie-sort">
                            Сортування
                        </label>

                        <select
                            id="movie-sort"
                            name="sort"
                            defaultValue={sort}
                        >
                            <option value="popularity.desc">
                                За популярністю
                            </option>

                            <option value="vote_average.desc">
                                За рейтингом
                            </option>

                            <option value="primary_release_date.desc">
                                Спочатку нові
                            </option>

                            <option value="primary_release_date.asc">
                                Спочатку старі
                            </option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <label htmlFor="movie-genre">
                            Жанр
                        </label>

                        <select
                            id="movie-genre"
                            name="genre"
                            defaultValue={String(genreId)}
                        >
                            <option value="0">
                                Усі жанри
                            </option>

                            {genres.map((genre) => (
                                <option
                                    key={genre.id}
                                    value={genre.id}
                                >
                                    {genre.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="search-button"
                    >
                        🔍 Знайти
                    </button>
                </form>
            </section>

            <section className="movies-section">
                <h2>
                    {query
                        ? `Результати пошуку: ${query}`
                        : "Популярні фільми"}
                </h2>

                <Suspense
                    key={`${query}-${sort}-${genreId}-${page}`}
                    fallback={<p>Завантаження фільмів...</p>}
                >
                    <MoviesList
                        query={query}
                        sort={sort}
                        genreId={genreId}
                        page={page}
                    />
                </Suspense>
            </section>
        </main>
    );
}