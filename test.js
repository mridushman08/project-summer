// 50 CURATED MOVIES DATABASE
const movies = [
    { id: 1, title: "Dune: Part Two", year: 2024, genre: "Sci-Fi", rating: 8.6, poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&auto=format&fit=crop&q=80" },
    { id: 2, title: "Oppenheimer", year: 2023, genre: "Drama", rating: 8.9, poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&auto=format&fit=crop&q=80" },
    { id: 3, title: "Interstellar", year: 2014, genre: "Sci-Fi", rating: 8.7, poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&auto=format&fit=crop&q=80" },
    { id: 4, title: "The Dark Knight", year: 2008, genre: "Action", rating: 9.0, poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&auto=format&fit=crop&q=80" },
    { id: 5, title: "Inception", year: 2010, genre: "Sci-Fi", rating: 8.8, poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80" },
    { id: 6, title: "Pulp Fiction", year: 1994, genre: "Crime", rating: 8.9, poster: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&auto=format&fit=crop&q=80" },
    { id: 7, title: "Across the Spider-Verse", year: 2023, genre: "Animation", rating: 8.7, poster: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&auto=format&fit=crop&q=80" },
    { id: 8, title: "The Batman", year: 2022, genre: "Action", rating: 7.8, poster: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=400&auto=format&fit=crop&q=80" },
    { id: 9, title: "Blade Runner 2049", year: 2017, genre: "Sci-Fi", rating: 8.0, poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&auto=format&fit=crop&q=80" },
    { id: 10, title: "Gladiator", year: 2000, genre: "Action", rating: 8.5, poster: "https://images.unsplash.com/photo-1568876694728-451bbf694b83?w=400&auto=format&fit=crop&q=80" },
    { id: 11, title: "The Matrix", year: 1999, genre: "Sci-Fi", rating: 8.7, poster: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&auto=format&fit=crop&q=80" },
    { id: 12, title: "Fight Club", year: 1999, genre: "Drama", rating: 8.8, poster: "https://images.unsplash.com/photo-1518173946687-a4c8a383392e?w=400&auto=format&fit=crop&q=80" },
    { id: 13, title: "Forrest Gump", year: 1994, genre: "Drama", rating: 8.8, poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&auto=format&fit=crop&q=80" },
    { id: 14, title: "Goodfellas", year: 1990, genre: "Crime", rating: 8.7, poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400&auto=format&fit=crop&q=80" },
    { id: 15, title: "Spirited Away", year: 2001, genre: "Animation", rating: 8.6, poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&auto=format&fit=crop&q=80" },
    { id: 16, title: "The Godfather", year: 1972, genre: "Crime", rating: 9.2, poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&auto=format&fit=crop&q=80" },
    { id: 17, title: "Parasite", year: 2019, genre: "Drama", rating: 8.5, poster: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&auto=format&fit=crop&q=80" },
    { id: 18, title: "Whiplash", year: 2014, genre: "Drama", rating: 8.5, poster: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop&q=80" },
    { id: 19, title: "The Prestige", year: 2006, genre: "Drama", rating: 8.5, poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&auto=format&fit=crop&q=80" },
    { id: 20, title: "Alien", year: 1979, genre: "Sci-Fi", rating: 8.5, poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&auto=format&fit=crop&q=80" },
    { id: 21, title: "Avengers: Endgame", year: 2019, genre: "Action", rating: 8.4, poster: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&auto=format&fit=crop&q=80" },
    { id: 22, title: "Your Name.", year: 2016, genre: "Animation", rating: 8.4, poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&auto=format&fit=crop&q=80" },
    { id: 23, title: "Coco", year: 2017, genre: "Animation", rating: 8.4, poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80" },
    { id: 24, title: "Joker", year: 2019, genre: "Crime", rating: 8.4, poster: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=400&auto=format&fit=crop&q=80" },
    { id: 25, title: "Django Unchained", year: 2012, genre: "Drama", rating: 8.5, poster: "https://images.unsplash.com/photo-1568876694728-451bbf694b83?w=400&auto=format&fit=crop&q=80" },
    { id: 26, title: "WALL-E", year: 2008, genre: "Animation", rating: 8.4, poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&auto=format&fit=crop&q=80" },
    { id: 27, title: "The Shining", year: 1980, genre: "Drama", rating: 8.4, poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&auto=format&fit=crop&q=80" },
    { id: 28, title: "Spider-Man: Into Spider-Verse", year: 2018, genre: "Animation", rating: 8.4, poster: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&auto=format&fit=crop&q=80" },
    { id: 29, title: "Princess Mononoke", year: 1997, genre: "Animation", rating: 8.3, poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&auto=format&fit=crop&q=80" },
    { id: 30, title: "Oldboy", year: 2003, genre: "Action", rating: 8.3, poster: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&auto=format&fit=crop&q=80" },
    { id: 31, title: "Mad Max: Fury Road", year: 2015, genre: "Action", rating: 8.1, poster: "https://images.unsplash.com/photo-1568876694728-451bbf694b83?w=400&auto=format&fit=crop&q=80" },
    { id: 32, title: "Monsters, Inc.", year: 2001, genre: "Animation", rating: 8.1, poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80" },
    { id: 33, title: "Logan", year: 2017, genre: "Action", rating: 8.1, poster: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=400&auto=format&fit=crop&q=80" },
    { id: 34, title: "12 Angry Men", year: 1957, genre: "Drama", rating: 9.0, poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&auto=format&fit=crop&q=80" },
    { id: 35, title: "Schindler's List", year: 1993, genre: "Drama", rating: 9.0, poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&auto=format&fit=crop&q=80" },
    { id: 36, title: "The Departed", year: 2006, genre: "Crime", rating: 8.5, poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400&auto=format&fit=crop&q=80" },
    { id: 37, title: "The Green Mile", year: 1999, genre: "Crime", rating: 8.6, poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&auto=format&fit=crop&q=80" },
    { id: 38, title: "Se7en", year: 1995, genre: "Crime", rating: 8.6, poster: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&auto=format&fit=crop&q=80" },
    { id: 39, title: "The Pianist", year: 2002, genre: "Drama", rating: 8.5, poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&auto=format&fit=crop&q=80" },
    { id: 40, title: "Terminator 2", year: 1991, genre: "Action", rating: 8.6, poster: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&auto=format&fit=crop&q=80" },
    { id: 41, title: "Back to the Future", year: 1985, genre: "Sci-Fi", rating: 8.5, poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&auto=format&fit=crop&q=80" },
    { id: 42, title: "Psycho", year: 1960, genre: "Drama", rating: 8.5, poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&auto=format&fit=crop&q=80" },
    { id: 43, title: "The Lion King", year: 1994, genre: "Animation", rating: 8.5, poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80" },
    { id: 44, title: "American History X", year: 1998, genre: "Drama", rating: 8.5, poster: "https://images.unsplash.com/photo-1518173946687-a4c8a383392e?w=400&auto=format&fit=crop&q=80" },
    { id: 45, title: "City of God", year: 2002, genre: "Crime", rating: 8.6, poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400&auto=format&fit=crop&q=80" },
    { id: 46, title: "Memento", year: 2000, genre: "Sci-Fi", rating: 8.4, poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&auto=format&fit=crop&q=80" },
    { id: 47, title: "Apocalypse Now", year: 1979, genre: "Drama", rating: 8.4, poster: "https://images.unsplash.com/photo-1568876694728-451bbf694b83?w=400&auto=format&fit=crop&q=80" },
    { id: 48, title: "Alien: Romulus", year: 2024, genre: "Sci-Fi", rating: 7.5, poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&auto=format&fit=crop&q=80" },
    { id: 49, title: "Civil War", year: 2024, genre: "Action", rating: 7.2, poster: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=400&auto=format&fit=crop&q=80" },
    { id: 50, title: "Inside Out 2", year: 2024, genre: "Animation", rating: 7.7, poster: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&auto=format&fit=crop&q=80" }
];

// APP STATE
let currentUser = null;
let currentMovieForReview = null;
let selectedStarRating = 0;
let userWatchlist = [];
let users = JSON.parse(localStorage.getItem('movieVerse_users')) || [
    { fullName: "Alex Morgan", username: "mridu", password: "123", reviews: [] }
];

// INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
    renderGrid("topPicksGrid", movies.slice(0, 8));
    renderGrid("browseGrid", movies);
    setupStarRating();
    setupSearch();
});

// SWITCH SECTIONS
function switchSection(sectionId) {
    document.querySelectorAll('.tab-section').forEach(sec => sec.classList.remove('active'));
    
    if (sectionId === 'home') document.getElementById('homeSection').classList.add('active');
    if (sectionId === 'browse') document.getElementById('browseSection').classList.add('active');
    if (sectionId === 'watchlist') {
        document.getElementById('watchlistSection').classList.add('active');
        renderWatchlist();
    }
    if (sectionId === 'profile') {
        document.getElementById('profileSection').classList.add('active');
        updateProfileView();
    }
}

// BENTO MOVIE CARD BUILDER
function createBentoCard(m) {
    const inWatchlist = userWatchlist.includes(m.id);
    return `
        <div class="bento-card-movie">
            <div class="movie-poster-box">
                <img src="${m.poster}" alt="${m.title}">
                <span class="rating-badge">★ ${m.rating}</span>
            </div>
            <div class="movie-details">
                <div>
                    <h3 class="movie-title-text">${m.title}</h3>
                    <p class="movie-meta-text">${m.year} • ${m.genre}</p>
                </div>
                <div class="card-btn-row">
                    <button class="btn-neo btn-acid" onclick="openReviewModal(${m.id})">RATE</button>
                    <button class="btn-neo btn-outline" onclick="toggleWatchlist(${m.id})">${inWatchlist ? '✓ SAVED' : '+ LIST'}</button>
                </div>
            </div>
        </div>
    `;
}

function renderGrid(containerId, list) {
    const el = document.getElementById(containerId);
    if (el) el.innerHTML = list.map(m => createBentoCard(m)).join('');
}

// AUTH LOGIC
function toggleAuthMode(mode) {
    document.getElementById('loginCard').style.display = mode === 'login' ? 'block' : 'none';
    document.getElementById('registerCard').style.display = mode === 'register' ? 'block' : 'none';
}

function showAuthModal(mode) {
    toggleAuthMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const u = document.getElementById('loginUsername').value.trim();
    const p = document.getElementById('loginPassword').value;
    const user = users.find(x => x.username === u && x.password === p);

    if (user) {
        currentUser = user;
        onLoginSuccess();
    } else {
        document.getElementById('loginError').textContent = "Invalid username or password!";
    }
});

document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const fullName = document.getElementById('regFullName').value.trim();
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value;

    if (users.find(u => u.username === username)) {
        document.getElementById('registerError').textContent = "Username already exists!";
        return;
    }

    const newUser = { fullName, username, password, reviews: [] };
    users.push(newUser);
    localStorage.setItem('movieVerse_users', JSON.stringify(users));
    currentUser = newUser;
    onLoginSuccess();
});

function onLoginSuccess() {
    document.getElementById('authSection').style.display = 'none';
    document.getElementById('appDashboard').style.display = 'block';
    document.getElementById('loggedOutNav').style.display = 'none';
    document.getElementById('loggedInNav').style.display = 'flex';
    document.getElementById('userBadgeName').textContent = currentUser.fullName.toUpperCase();
    switchSection('home');
}

function logout() {
    currentUser = null;
    document.getElementById('authSection').style.display = 'block';
    document.getElementById('appDashboard').style.display = 'none';
    document.getElementById('loggedOutNav').style.display = 'block';
    document.getElementById('loggedInNav').style.display = 'none';
}

// WATCHLIST
function toggleWatchlist(movieId) {
    if (!currentUser) return showAuthModal('login');
    const index = userWatchlist.indexOf(movieId);
    if (index > -1) {
        userWatchlist.splice(index, 1);
    } else {
        userWatchlist.push(movieId);
    }
    document.getElementById('watchlistCount').textContent = userWatchlist.length;
    renderGrid("topPicksGrid", movies.slice(0, 8));
    renderGrid("browseGrid", movies);
    if (document.getElementById('watchlistSection').classList.contains('active')) renderWatchlist();
}

function renderWatchlist() {
    const list = movies.filter(m => userWatchlist.includes(m.id));
    const emptyState = document.getElementById('emptyWatchlist');
    if (list.length === 0) {
        emptyState.style.display = 'block';
        document.getElementById('watchlistGrid').innerHTML = '';
    } else {
        emptyState.style.display = 'none';
        renderGrid('watchlistGrid', list);
    }
}

// GENRE FILTER
function filterGenre(genre) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.textContent.includes(genre.toUpperCase()));
    });
    const filtered = genre === 'All' ? movies.slice(0, 8) : movies.filter(m => m.genre === genre);
    renderGrid('topPicksGrid', filtered);
}

// SEARCH
function setupSearch() {
    document.getElementById('searchInput').addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        if (!currentUser) return;
        switchSection('browse');
        const results = movies.filter(m => m.title.toLowerCase().includes(query) || m.genre.toLowerCase().includes(query));
        renderGrid('browseGrid', results);
        document.getElementById('movieCountTag').textContent = results.length;
    });
}

// MODAL & RATING
function setupStarRating() {
    document.querySelectorAll('.star-selector .star-btn').forEach(s => {
        s.addEventListener('click', function() {
            selectedStarRating = parseInt(this.dataset.val);
            document.querySelectorAll('.star-selector .star-btn').forEach(el => {
                el.classList.toggle('active', parseInt(el.dataset.val) <= selectedStarRating);
            });
        });
    });
}

function openReviewModal(movieId) {
    if (!currentUser) return showAuthModal('login');
    currentMovieForReview = movies.find(m => m.id === movieId);
    selectedStarRating = 0;
    document.querySelectorAll('.star-selector .star-btn').forEach(el => el.classList.remove('active'));
    document.getElementById('reviewText').value = '';
    document.getElementById('modalMovieTitle').textContent = currentMovieForReview.title.toUpperCase();
    document.getElementById('reviewModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('reviewModal').style.display = 'none';
}

function submitReview() {
    if (!selectedStarRating) return alert("Please select a star rating!");
    const txt = document.getElementById('reviewText').value.trim();
    currentUser.reviews.push({
        title: currentMovieForReview.title,
        rating: selectedStarRating,
        text: txt || "No written review.",
        date: new Date().toLocaleDateString()
    });

    const userIndex = users.findIndex(u => u.username === currentUser.username);
    if (userIndex > -1) {
        users[userIndex] = currentUser;
        localStorage.setItem('movieVerse_users', JSON.stringify(users));
    }

    closeModal();
    alert("Review saved to your archive!");
}

function updateProfileView() {
    document.getElementById('profileName').textContent = currentUser.fullName;
    document.getElementById('profileUsername').textContent = `@${currentUser.username}`;
    document.getElementById('avatarLetter').textContent = currentUser.fullName.charAt(0).toUpperCase();

    const list = document.getElementById('userReviewsList');
    if (currentUser.reviews.length === 0) {
        list.innerHTML = `<p style="color:var(--text-dim)">NO SUBMITTED REVIEWS YET.</p>`;
    } else {
        list.innerHTML = currentUser.reviews.map(r => `
            <div class="review-card">
                <div class="review-header">
                    <strong class="acid-text">${r.title.toUpperCase()}</strong>
                    <span style="color:var(--acid-yellow)">${'★'.repeat(r.rating)}</span>
                </div>
                <p style="font-size:0.95rem;">"${r.text}"</p>
                <span style="font-size:0.75rem; color:var(--text-dim); display:block; margin-top:8px;">LOGGED ON ${r.date}</span>
            </div>
        `).join('');
    }
}