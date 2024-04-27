# 🎬 PopcornTime: Movie Search & Watchlist

A dynamic React application that allows users to search for movies using the **OMDb API**, rate them with a custom interactive star system, and manage a personal "To-Watch" list.

---

## 🚀 Key Features

- **Real-time Search:** Search for movies as you type with built-in protection against race conditions.
- **Custom Star Rating:** A reusable interactive component for personal movie evaluation.
- **Data Sanitization:** Automatically filters out duplicate entries and handles missing image posters gracefully.
- **Watchlist Management:** Add movies to your list with specific metadata (personal rating, IMDB score, runtime) and remove them as needed.
- **Robust Error Handling:** Custom handling for network errors, API-specific failures (e.g., "Movie not found"), and image load failures.

---

## 🛠️ Technical Highlights

### ⚡ Performance & Optimization

- **AbortController:** Implemented inside `useEffect` to cancel pending API requests during fast typing, preventing memory leaks and race conditions.
- **Early Returns:** Used throughout components to maintain "Clean Code" standards and avoid nested ternary operators.
- **Efficient State Management:** Utilized "Lifting State Up" to sync data between the search results, movie details, and the global watchlist.

### 🛡️ Data Integrity

- **Deduplication:** Uses a `Map` object to ensure the movie list contains only unique `imdbID` entries.
- **Image Fallbacks:** Custom `onError` handlers combined with local asset checks to prevent "infinite loop" crashes if a fallback image is missing.
- **Type Casting:** Sanitizes API strings into usable numbers (e.g., converting `"120 min"` to `120`) for calculations in the summary.

---

## 📦 Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone [https://github.com/your-username/popcorntime.git](https://github.com/your-username/popcorntime.git)
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Add your API Key:**
    Replace the `APIKey` constant in `App.js` and `MoviDetails.js` with your [OMDb API Key](http://www.omdbapi.com/apikey.aspx).

4.  **Start the app:**
    ```bash
    npm start
    ```

---

## 📁 Project Structure

| Component               | Responsibility                                           |
| :---------------------- | :------------------------------------------------------- |
| **App.js**              | Main state hub (Search, Watchlist, Selection).           |
| **MoviDetails.js**      | Fetches and displays detailed info for a single movie.   |
| **MoviList.js**         | Renders the search results with loading/error states.    |
| **StarRating.js**       | Reusable logic for the 1-10 star rating system.          |
| **ToWatchMovieList.js** | Manages the display and deletion of user-tracked movies. |

---

## 📝 Learnings

This project served as a deep dive into:

- Asynchronous JavaScript and the `fetch` API.
- The `useEffect` lifecycle and importance of cleanup functions.
- Handling the "Objects are not valid as a React child" error through proper state shaping.
- The difference between function references and inline arrow functions in event handlers.

---

_Enjoy tracking your cinema journey!_ 🍿
