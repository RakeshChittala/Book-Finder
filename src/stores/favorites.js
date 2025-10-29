import { writable } from 'svelte/store';

// Initialize favorites from localStorage if available
function createFavorites() {
    let initialFavorites = [];
    
    // Only access localStorage in the browser
    if (typeof window !== 'undefined') {
        try {
            const stored = localStorage.getItem('bookFinder_favorites');
            if (stored) {
                initialFavorites = JSON.parse(stored);
            }
        } catch (error) {
            console.warn('Failed to load favorites from localStorage:', error);
        }
    }

    const { subscribe, set, update } = writable(initialFavorites);

    return {
        subscribe,
        
        // Add a book to favorites
        add: (book) => {
            update(favorites => {
                // Check if book is already in favorites
                const isAlreadyFavorite = favorites.some(fav => fav.id === book.id);
                if (!isAlreadyFavorite) {
                    const newFavorites = [...favorites, book];
                    // Save to localStorage
                    if (typeof window !== 'undefined') {
                        try {
                            localStorage.setItem('bookFinder_favorites', JSON.stringify(newFavorites));
                        } catch (error) {
                            console.warn('Failed to save favorites to localStorage:', error);
                        }
                    }
                    return newFavorites;
                }
                return favorites;
            });
        },
        
        // Remove a book from favorites
        remove: (bookId) => {
            update(favorites => {
                const newFavorites = favorites.filter(book => book.id !== bookId);
                // Save to localStorage
                if (typeof window !== 'undefined') {
                    try {
                        localStorage.setItem('bookFinder_favorites', JSON.stringify(newFavorites));
                    } catch (error) {
                        console.warn('Failed to save favorites to localStorage:', error);
                    }
                }
                return newFavorites;
            });
        },
        
        // Toggle favorite status
        toggle: (book) => {
            update(favorites => {
                const index = favorites.findIndex(fav => fav.id === book.id);
                let newFavorites;
                
                if (index >= 0) {
                    // Remove from favorites
                    newFavorites = favorites.filter(fav => fav.id !== book.id);
                } else {
                    // Add to favorites
                    newFavorites = [...favorites, book];
                }
                
                // Save to localStorage
                if (typeof window !== 'undefined') {
                    try {
                        localStorage.setItem('bookFinder_favorites', JSON.stringify(newFavorites));
                    } catch (error) {
                        console.warn('Failed to save favorites to localStorage:', error);
                    }
                }
                return newFavorites;
            });
        },
        
        // Check if a book is in favorites
        isFavorite: (bookId, currentFavorites) => {
            return currentFavorites.some(book => book.id === bookId);
        }
    };
}

export const favorites = createFavorites();