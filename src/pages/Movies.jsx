// SRS 2.2 – Movie Discovery and Browsing (TMDB Integrated)

import { useEffect, useMemo, useState } from "react";
import "./Movies.css";
import { useCart } from "../context/CartContext";

const TMDB_BASE = "https://api.themoviedb.org/3";
const TMDB_IMG = "https://image.tmdb.org/t/p/w342";

// helper: safe year
const getYear = (dateStr) => (dateStr ? String(dateStr).slice(0, 4) : "—");

function Movies({ showToast }) {
  const { addItem } = useCart();

  const [query, setQuery] = useState("avengers");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  // optional UI filters (still local)
  const [rating, setRating] = useState("All");

  const fetchMovies = async (searchText) => {
    const apiKey = process.env.REACT_APP_TMDB_API_KEY;
    if (!apiKey) {
      setErrMsg("Missing TMDB API key. Add REACT_APP_TMDB_API_KEY to your .env file.");
      return;
    }

    setLoading(true);
    setErrMsg("");

    try {
      const url =
        `${TMDB_BASE}/search/movie?api_key=${apiKey}` +
        `&query=${encodeURIComponent(searchText)}` +
        `&include_adult=false&language=en-US&page=1`;

      const res = await fetch(url);
      if (!res.ok) throw new Error(`TMDB request failed (${res.status})`);
      const data = await res.json();

      setResults(Array.isArray(data.results) ? data.results : []);
    } catch (e) {
      setErrMsg(e?.message || "Error fetching from TMDB.");
    } finally {
      setLoading(false);
    }
  };

  // initial search so /browse isn't empty
  useEffect(() => {
    fetchMovies(query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    if (rating === "All") return results;
    const min = Number(rating);
    return results.filter((m) => (m.vote_average ?? 0) >= min);
  }, [results, rating]);

  const addMovieToCart = (movie) => {
    // Treat as a rental item (flat price just for demo)
    const rentalPrice = 3.99;

    addItem({
      id: `tmdb-${movie.id}`,
      name: movie.title || "Untitled",
      price: rentalPrice,
      type: "rental",
    });

    showToast?.(`Added to cart: ${movie.title}`);
  };

  return (
    <div className="movies-page">
      <h1>Browse Movies</h1>
      <p className="subtitle">Search TMDB and explore movie details</p>

      <div className="flow-box">
        User Flow: Search TMDB → View results → Add to StreamList or Cart
      </div>

      <div className="filter-row">
        {/* Simple rating filter (vote_average) */}
        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value="All">RATING FILTER</option>
          <option value="7">7.0+</option>
          <option value="6">6.0+</option>
          <option value="5">5.0+</option>
        </select>

        <input
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies (TMDB)..."
          aria-label="Search movies"
        />

        <button
          className="primary-btn"
          onClick={() => fetchMovies(query)}
          disabled={loading || !query.trim()}
        >
          {loading ? "Searching..." : "SEARCH"}
        </button>
      </div>

      {errMsg && (
        <div style={{ marginBottom: 12, color: "#b91c1c" }}>
          {errMsg}
        </div>
      )}

      <div className="section-row">
        <h2>Results</h2>
        <button className="view-all" onClick={() => fetchMovies(query)} disabled={loading}>
          REFRESH
        </button>
      </div>

      <div className="movie-grid">
        {filtered.map((m) => (
          <div className="movie-card" key={m.id}>
            <div className="poster">
              {m.poster_path ? (
                <img
                  src={`${TMDB_IMG}${m.poster_path}`}
                  alt={m.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                "NO POSTER"
              )}
            </div>

            <div className="movie-meta">
              <div className="movie-title">{m.title}</div>

              <div className="movie-sub">
                {getYear(m.release_date)} • ⭐ {(m.vote_average ?? 0).toFixed(1)} • Votes:{" "}
                {m.vote_count ?? 0}
              </div>

              <div className="movie-desc">
                {m.overview ? m.overview : "No overview available."}
              </div>

              <div className="movie-availability">
                TMDB ID: {m.id}
              </div>
            </div>

            <div className="movie-actions">
              <button
                className="primary-btn"
                onClick={() => alert("Player page placeholder (SRS 2.4).")}
              >
                PLAY
              </button>

              <button
                className="secondary-btn"
                onClick={() => showToast?.("StreamList add is a placeholder (Week 4+).")}
                title="Add to StreamList"
              >
                <span className="material-symbols-outlined">playlist_add</span>
              </button>

              <button
                className="secondary-btn"
                onClick={() => addMovieToCart(m)}
                title="Add to Cart"
              >
                <span className="material-symbols-outlined">add_shopping_cart</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {!loading && filtered.length === 0 && !errMsg && (
        <div style={{ marginTop: 16, color: "#64748b" }}>
          No results. Try another search.
        </div>
      )}
    </div>
  );
}

export default Movies;
