const API_URL = "https://api.themoviedb.org/3";

export interface Movie {
    id: number;
    title: string;
    overview: string;
    poster_path: string | null;
    vote_average: number;
    release_date: string;
    genre_ids: number[];
    popularity: number;
}

export interface Genre {
    id: number;
    name: string;
}

interface MoviesResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}

interface GenresResponse {
    genres: Genre[];
}

export interface MoviesResult {
    movies: Movie[];
    page: number;
    totalPages: number;
}


export async function getGenres(): Promise<Genre[]> {
    const token = process.env.TMDB_TOKEN;

    if (!token) {
        throw new Error("TMDB_TOKEN не найден");
    }

    const response = await fetch(
        `${API_URL}/genre/movie/list?language=uk-UA`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                accept: "application/json",
            },
            cache: "no-store",
        }
    );

    if (!response.ok) {
        throw new Error("Не вдалося завантажити жанри");
    }

    const data: GenresResponse = await response.json();

    return data.genres;
}

export async function getMovies(
    query = "",
    sort = "popularity.desc",
    genreId = 0,
    page = 1
): Promise<MoviesResult> {
    const token = process.env.TMDB_TOKEN;

    if (!token) {
        throw new Error("TMDB_TOKEN не найден");
    }

    const search = query.trim();

    const allowedSorts = [
        "popularity.desc",
        "vote_average.desc",
        "primary_release_date.desc",
        "primary_release_date.asc",
    ];

    const selectedSort = allowedSorts.includes(sort)
        ? sort
        : "popularity.desc";

    const selectedGenre =
        Number.isSafeInteger(genreId) && genreId > 0
            ? genreId
            : 0;

    const selectedPage =
        Number.isSafeInteger(page) && page > 0
            ? Math.min(page, 500)
            : 1;

    let url = "";

    if (search) {
        url =
            `${API_URL}/search/movie?query=${encodeURIComponent(search)}` +
            `&language=uk-UA&page=${selectedPage}`;
    } else {
        url =
            `${API_URL}/discover/movie?language=uk-UA` +
            `&page=${selectedPage}&sort_by=${selectedSort}`;

        if (selectedGenre) {
            url += `&with_genres=${selectedGenre}`;
        }
    }

    const response = await fetch(url, {
        headers: {
            Authorization: `Bearer ${token}`,
            accept: "application/json",
        },
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error("Не вдалося завантажити фільми");
    }

    const data: MoviesResponse = await response.json();

    let movies = data.results;

    if (search) {
        if (selectedGenre) {
            movies = movies.filter((movie) =>
                movie.genre_ids.includes(selectedGenre)
            );
        }

        movies = [...movies];

        if (selectedSort === "popularity.desc") {
            movies.sort((a, b) => b.popularity - a.popularity);
        }

        if (selectedSort === "vote_average.desc") {
            movies.sort((a, b) => b.vote_average - a.vote_average);
        }

        if (selectedSort === "primary_release_date.desc") {
            movies.sort((a, b) =>
                b.release_date.localeCompare(a.release_date)
            );
        }

        if (selectedSort === "primary_release_date.asc") {
            movies.sort((a, b) =>
                a.release_date.localeCompare(b.release_date)
            );
        }
    }

    return {
        movies,
        page: data.page,
        totalPages: Math.min(data.total_pages, 500),
    };
}

export interface MovieDetails extends Movie {
    runtime: number | null;
    genres: Genre[];
    tagline: string;
    backdrop_path: string | null;
}

export async function getMovieById(
    id: string
): Promise<MovieDetails> {
    const token = process.env.TMDB_TOKEN;

    if (!token) {
        throw new Error("TMDB_TOKEN не найден");
    }

    const response = await fetch(
        `${API_URL}/movie/${id}?language=uk-UA`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                accept: "application/json",
            },
            cache: "no-store",
        }
    );

    if (!response.ok) {
        throw new Error("Не вдалося завантажити фільм");
    }

    return response.json();
}