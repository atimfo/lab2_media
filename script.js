const ACCESS_KEY = 'hyxkp8VwOa_zKnA9rCW3GKYphWL82bygg9hgEjBW7Z8';

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const orientationFilter = document.getElementById('orientationFilter');
const gallery = document.getElementById('gallery');
const errorDiv = document.getElementById('error');

let currentQuery = '';

searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

orientationFilter.addEventListener('change', () => {
    if (currentQuery) {
        performSearch();
    }
});

function performSearch() {
    const query = searchInput.value.trim();
    
    if (!query) {
        showError('Введите запрос...');
        return;
    }
    
    currentQuery = query;
    searchPhotos(query);
}

async function searchPhotos(query) {
    hideError();
    gallery.innerHTML = '';
    
    const orientation = orientationFilter.value;
    let url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=12&client_id=${ACCESS_KEY}`;
    
    if (orientation) {
        url += `&orientation=${orientation}`;
    }
    
    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('Ошибка при загрузке данных');
        }
        
        const data = await response.json();
        
        if (data.results.length === 0) {
            showError('Ничего не найдено');
            return;
        }
        
        displayPhotos(data.results);
        
    } catch (error) {
        showError('Ошибка ' + error.message);
    }
}

function displayPhotos(photos) {
    photos.forEach(photo => {
        const photoCard = document.createElement('div');
        photoCard.className = 'photo-card';
        
        const description = photo.alt_description || photo.description || 'Без описания';
        const authorName = photo.user.name || 'Без имени';
        
        photoCard.innerHTML = `
            <img src="${photo.urls.small}" alt="${description}">
            <div class="photo-info">
                <div class="photo-description">${description}</div>
                <div class="photo-author">Автор: ${authorName}</div>
            </div>
        `;
        
        gallery.appendChild(photoCard);
    });
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

function hideError() {
    errorDiv.style.display = 'none';
}
