// Sample Movie Database
const movies = [
    { id: 1, title: "Dhurandhar 2", year: 2026, duration: "2h 35m", genre: "Action", rating: 9.1, desc: "High-octane action, gripping suspense, and intense drama collide as dynamic forces face their biggest cinematic showdown yet.", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop&q=80" },
    { id: 2, title: "Cyber Pulse", year: 2025, duration: "2h 15m", genre: "Sci-Fi", rating: 8.4, desc: "A hacker discovers a subterranean digital dimension holding humanity's memory archive.", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80" },
    { id: 3, title: "Shadow Agent", year: 2024, duration: "1h 58m", genre: "Crime", rating: 8.2, desc: "An operative navigates corruption across European capitals to clear his compromised agency.", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&auto=format&fit=crop&q=80" },
    { id: 4, title: "Celestial Voyage", year: 2023, duration: "2h 40m", genre: "Sci-Fi", rating: 8.9, desc: "Explorers travel beyond the solar border in search of habitable exoplanets.", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80" },
    { id: 5, title: "Silent Echoes", year: 2024, duration: "2h 05m", genre: "Drama", rating: 7.9, desc: "A pianist loses her hearing right before a career-defining orchestral debut performance.", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop&q=80" },
    { id: 6, title: "Neo Metropolis", year: 2025, duration: "1h 50m", genre: "Animation", rating: 8.7, desc: "An animated dystopia where artificial intelligence creates art and human life imitates code.", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80" }
];

// App State
let currentUser = null;
let watchlist = [];
let reviews = [];
let selectedMovieForReview = null;
let currentRating = 5;

// DOM Initialization
document.addEventListener("DOMContentLoaded", () => {
    renderGrids(movies);

    // Form Event Listeners
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    if (loginForm) loginForm.addEventListener("submit", handleLogin);
    if (registerForm) registerForm.addEventListener("submit", handleRegister);

    // Search functionality
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = movies.filter(m => 
                m.title.toLowerCase().includes(query) || 
                m.genre.toLowerCase().includes(query) ||
                m.year.toString().includes(query)
            );
            renderGrids(filtered);
        });
    }

    // Star Selection Listener
    document.querySelectorAll(".star-btn").forEach(star => {
        star.addEventListener("click", (e) => {
            currentRating = parseInt(e.target.getAttribute("data-val"));
            updateStarUI();
        });
    });
});

// Auth Toggle & Modal Handlers
function toggleAuthMode(mode) {
    const loginCard = document.getElementById("loginCard");
    const registerCard = document.getElementById("registerCard");
    
    if (mode === 'register') {
        if (loginCard) loginCard.style.display = "none";
        if (registerCard) registerCard.style.display = "block";
    } else {
        if (registerCard) registerCard.style.display = "none";
        if (loginCard) loginCard.style.display = "block";
    }
}

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value;
    currentUser = { name: username.toUpperCase(), username: username };
    loginUserUI();
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById("regFullName").value;
    const username = document.getElementById("regUsername").value;
    currentUser = { name: name, username: username };
    loginUserUI();
}

function loginUserUI() {
    document.getElementById("authSection").style.display = "none";
    document.getElementById("appDashboard").style.display = "block";
    document.getElementById("loggedOutNav").style.display = "none";
    document.getElementById("loggedInNav").style.display = "flex";
    
    document.getElementById("userBadgeName").textContent = currentUser.name;
    document.getElementById("profileName").textContent = currentUser.name;
    document.getElementById("profileUsername").textContent = `@${currentUser.username}`;
    document.getElementById("avatarLetter").textContent = currentUser.name.charAt(0).toUpperCase();
}

function logout() {
    currentUser = null;
    watchlist = [];
    document.getElementById("authSection").style.display = "block";
    document.getElementById("appDashboard").style.display = "none";
    document.getElementById("loggedOutNav").style.display = "block";
    document.getElementById("loggedInNav").style.display = "none";
    updateWatchlistUI();
}

function switchSection(sectionId) {
    document.querySelectorAll(".tab-section").forEach(sec => sec.classList.remove("active"));
    const target = document.getElementById(sectionId + "Section");
    if (target) target.classList.add("active");
}

// Grid Renderer
function renderGrids(movieList) {
    const topGrid = document.getElementById("topPicksGrid");
    const browseGrid = document.getElementById("browseGrid");

    if (topGrid) topGrid.innerHTML = movieList.map(m => createMovieCard(m)).join('');
    if (browseGrid) browseGrid.innerHTML = movies.map(m => createMovieCard(m)).join('');
    
    const movieCountTag = document.getElementById("movieCountTag");
    if (movieCountTag) movieCountTag.textContent = movies.length;
}

function createMovieCard(movie) {
    const inWatchlist = watchlist.includes(movie.id);
    return `
        <div class="movie-card">
            <img src="${movie.img}" alt="${movie.title}">
            <div class="card-body">
                <h3 class="card-title">${movie.title}</h3>
                <p class="card-meta">${movie.year} • ${movie.genre} • ★ ${movie.rating}</p>
                <div class="card-actions">
                    <button class="btn-neo btn-acid" onclick="openReviewModal(${movie.id})">★ RATE</button>
                    <button class="btn-neo btn-outline" onclick="toggleWatchlist(${movie.id})">
                        ${inWatchlist ? '✓ SAVED' : '+ WATCHLIST'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Watchlist Logic
function toggleWatchlist(movieId) {
    const index = watchlist.indexOf(movieId);
    if (index === -1) {
        watchlist.push(movieId);
    } else {
        watchlist.splice(index, 1);
    }
    updateWatchlistUI();
    renderGrids(movies);
}

function updateWatchlistUI() {
    const watchlistCount = document.getElementById("watchlistCount");
    if (watchlistCount) watchlistCount.textContent = watchlist.length;

    const watchlistGrid = document.getElementById("watchlistGrid");
    const emptyWatchlist = document.getElementById("emptyWatchlist");
    
    const spotBtn = document.getElementById("spotlightWatchlistBtn");
    if (spotBtn) {
        spotBtn.textContent = watchlist.includes(1) ? "✓ IN WATCHLIST" : "+ WATCHLIST";
    }

    if (watchlist.length === 0) {
        if (watchlistGrid) watchlistGrid.innerHTML = "";
        if (emptyWatchlist) emptyWatchlist.style.display = "block";
    } else {
        if (emptyWatchlist) emptyWatchlist.style.display = "none";
        const savedMovies = movies.filter(m => watchlist.includes(m.id));
        if (watchlistGrid) watchlistGrid.innerHTML = savedMovies.map(m => createMovieCard(m)).join('');
    }
}

// Genre Filter
function filterGenre(genre, event) {
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    if (event && event.target) {
        event.target.classList.add("active");
    }

    if (genre === "All") {
        renderGrids(movies);
    } else {
        const filtered = movies.filter(m => m.genre === genre);
        renderGrids(filtered);
    }
}

// Review & Modal System
function openReviewModal(movieId) {
    selectedMovieForReview = movies.find(m => m.id === movieId);
    if (!selectedMovieForReview) return;

    document.getElementById("modalMovieTitle").textContent = selectedMovieForReview.title;
    document.getElementById("reviewModal").style.display = "flex";
    currentRating = 5;
    updateStarUI();
}

function closeModal() {
    document.getElementById("reviewModal").style.display = "none";
    document.getElementById("reviewText").value = "";
}

function updateStarUI() {
    document.querySelectorAll(".star-btn").forEach(star => {
        const val = parseInt(star.getAttribute("data-val"));
        if (val <= currentRating) {
            star.classList.add("active");
        } else {
            star.classList.remove("active");
        }
    });
}

function submitReview() {
    const text = document.getElementById("reviewText").value;
    if (!text) return alert("Please enter a short review!");

    reviews.push({
        movieTitle: selectedMovieForReview.title,
        rating: currentRating,
        text: text,
        date: new Date().toLocaleDateString()
    });

    renderUserReviews();
    closeModal();
    alert(`Review for ${selectedMovieForReview.title} saved!`);
}

function renderUserReviews() {
    const container = document.getElementById("userReviewsList");
    if (!container) return;

    if (reviews.length === 0) {
        container.innerHTML = `<p class="error-msg">No reviews submitted yet.</p>`;
        return;
    }

    container.innerHTML = reviews.map(r => `
        <div class="review-item">
            <h3>${r.movieTitle} — <span style="color: #FFD700;">★ ${r.rating}/5</span></h3>
            <p style="color: var(--text-muted); margin: 0.5rem 0;">"${r.text}"</p>
            <small style="color: var(--acid-green);">${r.date}</small>
        </div>
    `).join('');
}