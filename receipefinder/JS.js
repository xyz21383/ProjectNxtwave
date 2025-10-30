const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const favoritesBtn = document.getElementById('favoritesBtn');
const techBtn = document.getElementById('techBtn');
const themeToggle = document.getElementById('themeToggle');
const recipeResults = document.getElementById('recipeResults');
const favoriteRecipes = document.getElementById('favoriteRecipes');

const detailModal = document.getElementById('detailModal');
const closeModal = document.getElementById('closeModal');
const detailImage = document.getElementById('detailImage');
const detailTitle = document.getElementById('detailTitle');
const detailCategory = document.getElementById('detailCategory');
const detailArea = document.getElementById('detailArea');
const detailInstructions = document.getElementById('detailInstructions');

const techModal = document.getElementById('techModal');
const closeTech = document.getElementById('closeTech');

const API_URL = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';

let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');

// Render Favorites
function renderFavorites() {
    favoriteRecipes.innerHTML = '';
    favorites.forEach(meal => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.innerHTML = `
          <img src='${meal.strMealThumb}' alt='${meal.strMeal}'>
          <div class='recipe-info'>
            <h3>${meal.strMeal}</h3>
            <button class='remove-btn'>Remove</button>
          </div>
        `;
        card.querySelector('.remove-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            favorites = favorites.filter(f => f.idMeal !== meal.idMeal);
            localStorage.setItem('favorites', JSON.stringify(favorites));
            renderFavorites();
        });
        card.addEventListener('click', () => showDetails(meal));
        favoriteRecipes.appendChild(card);
    });
}
renderFavorites();

// Fetch recipes
async function fetchRecipes(query) {
    const res = await fetch(API_URL + encodeURIComponent(query));
    const data = await res.json();
    return data.meals || [];
}

// Render search results
function renderRecipes(meals) {
    recipeResults.innerHTML = '';
    meals.forEach(meal => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        const isFavorite = favorites.some(f => f.idMeal === meal.idMeal);
        card.innerHTML = `
          <i class="fa-solid fa-heart heart ${isFavorite ? 'favorited' : ''}"></i>
          <img src='${meal.strMealThumb}' alt='${meal.strMeal}'>
          <div class='recipe-info'>
            <h3>${meal.strMeal}</h3>
            <p>${meal.strCategory} | ${meal.strArea}</p>
          </div>
        `;
        const heart = card.querySelector('.heart');
        heart.addEventListener('click', (e) => {
            e.stopPropagation();
            if (favorites.some(f => f.idMeal === meal.idMeal)) {
                favorites = favorites.filter(f => f.idMeal !== meal.idMeal);
                heart.classList.remove('favorited');
            } else {
                favorites.push(meal);
                heart.classList.add('favorited');
            }
            localStorage.setItem('favorites', JSON.stringify(favorites));
            renderFavorites();
        });
        card.addEventListener('click', () => showDetails(meal));
        recipeResults.appendChild(card);
    });
}

// Show Recipe Details
function showDetails(meal) {
    detailImage.src = meal.strMealThumb;
    detailTitle.textContent = meal.strMeal;
    detailCategory.textContent = meal.strCategory;
    detailArea.textContent = meal.strArea;
    detailInstructions.textContent = meal.strInstructions;
    detailModal.style.display = 'flex';
}

closeModal.addEventListener('click', () => detailModal.style.display = 'none');
window.addEventListener('click', (e) => {
    if (e.target === detailModal) detailModal.style.display = 'none';
});

// Search
searchBtn.addEventListener('click', async () => {
    const query = searchInput.value.trim();
    if (!query) return;
    const meals = await fetchRecipes(query);
    renderRecipes(meals);
});

clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    recipeResults.innerHTML = '';
});

favoritesBtn.addEventListener('click', () => {
    window.scrollTo({
        top: favoriteRecipes.offsetTop - 50,
        behavior: 'smooth'
    });
});

// Tech Stack Modal
techBtn.addEventListener('click', () => techModal.style.display = 'flex');
closeTech.addEventListener('click', () => techModal.style.display = 'none');
window.addEventListener('click', (e) => {
    if (e.target === techModal) techModal.style.display = 'none';
});

// Theme toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        themeToggle.textContent = '🌞';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});

// Persist theme
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '🌞';
}