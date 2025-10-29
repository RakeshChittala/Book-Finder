<script>
  import { favorites } from '../stores/favorites.js';
  import BookCard from './BookCard.svelte';

  $: favoriteBooks = $favorites;

  function clearAllFavorites() {
    if (confirm('Are you sure you want to remove all books from your favorites?')) {
      favoriteBooks.forEach(book => {
        favorites.remove(book.id);
      });
    }
  }
</script>

<div class="max-w-6xl mx-auto px-4">
  <!-- Header Section -->
  <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
    <div>
      <h1 class="text-3xl font-bold text-gray-900 mb-2">My Favorite Books</h1>
      <p class="text-gray-600">
        {#if favoriteBooks.length === 0}
          Your wishlist is empty
        {:else if favoriteBooks.length === 1}
          You have 1 book in your wishlist
        {:else}
          You have {favoriteBooks.length} books in your wishlist
        {/if}
      </p>
    </div>
    
    {#if favoriteBooks.length > 0}
      <button
        on:click={clearAllFavorites}
        class="px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 hover:border-red-300 transition-colors duration-200 text-sm font-medium"
      >
        Clear All Favorites
      </button>
    {/if}
  </div>

  <!-- Content Section -->
  {#if favoriteBooks.length === 0}
    <!-- Empty State -->
    <div class="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-200">
      <div class="text-gray-300 text-6xl mb-6">💙</div>
      <h3 class="text-xl font-semibold text-gray-900 mb-3">No favorite books yet</h3>
      <p class="text-gray-600 mb-6 max-w-md mx-auto">
        Start building your personal library by adding books to your favorites from the search page.
      </p>
      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          on:click={() => {
            if (typeof window !== 'undefined') {
              window.dispatchEvent(new CustomEvent('changeView', { detail: 'search' }));
            }
          }}
          class="btn-primary inline-flex items-center justify-center"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Search for Books
        </button>
      </div>
    </div>
  {:else}
    <!-- Books Grid -->
    <div class="animate-fade-in">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {#each favoriteBooks as book (book.id)}
          <div class="animate-slide-up relative">
            <BookCard {book} showRemoveFromFavorites={true} />
            
            <!-- Remove from favorites overlay button -->
            <div class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <button
                on:click={() => favorites.remove(book.id)}
                class="bg-red-500 hover:bg-red-600 text-white rounded-full p-2 shadow-lg transition-all duration-200 transform hover:scale-110"
                title="Remove from favorites"
                aria-label="Remove {book.title} from favorites"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        {/each}
      </div>
      
      <!-- Summary Statistics -->
      <div class="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Your Reading Stats</h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="text-center">
            <div class="text-2xl font-bold text-blue-600">{favoriteBooks.length}</div>
            <div class="text-sm text-gray-600">Books Saved</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold text-green-600">
              {[...new Set(favoriteBooks.map(book => book.author))].length}
            </div>
            <div class="text-sm text-gray-600">Authors</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold text-purple-600">
              {favoriteBooks.filter(book => book.publishYear && parseInt(book.publishYear) > new Date().getFullYear() - 5).length}
            </div>
            <div class="text-sm text-gray-600">Recent Books</div>
          </div>
        </div>
      </div>
    </div>
  {/if}
</div>

<style>
  /* Add group class to the card containers */
  :global(.group:hover .opacity-0) {
    opacity: 1;
  }
</style>