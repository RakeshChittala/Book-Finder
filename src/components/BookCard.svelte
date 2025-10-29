<script>
  import { favorites } from '../stores/favorites.js';
  
  // Props - data passed from parent component
  export let book
  export let showRemoveFromFavorites = false
  
  // Fallback image for books without covers
  let imageError = false
  
  // Reactive statement to check if book is favorited
  $: isFavorite = favorites.isFavorite(book.id, $favorites)
  
  function handleImageError() {
    imageError = true
  }
  
  // Format publication year
  function formatYear(year) {
    return year === 'Unknown Year' ? '—' : year
  }
  
  // Truncate long titles
  function truncateTitle(title, maxLength = 50) {
    if (title.length <= maxLength) return title
    return title.substring(0, maxLength) + '...'
  }
  
  // Generate fallback cover with initials
  function getInitials(title) {
    return title
      .split(' ')
      .map(word => word[0])
      .join('')
      .substring(0, 2)
      .toUpperCase()
  }
  
  // Toggle favorite status
  function toggleFavorite(event) {
    event.stopPropagation(); // Prevent triggering parent click events
    favorites.toggle(book);
  }
</script>

<article class="card h-full flex flex-col group cursor-pointer transform transition-all duration-200 hover:scale-105 hover:shadow-lg">
  <!-- Book Cover -->
  <div class="relative aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-xl overflow-hidden">
    {#if book.cover && !imageError}
      <img
        src={book.cover}
        alt="Cover of {book.title}"
        on:error={handleImageError}
        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        loading="lazy"
      />
    {:else}
      <!-- Fallback cover with book initials -->
      <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">
        <div class="text-center">
          <div class="text-4xl font-bold text-blue-600 mb-2">
            {getInitials(book.title)}
          </div>
          <div class="text-blue-500 text-xs font-medium px-2">
            NO COVER
          </div>
        </div>
      </div>
    {/if}
    
    <!-- Favorite Heart Button -->
    {#if !showRemoveFromFavorites}
      <button
        on:click={toggleFavorite}
        class="absolute top-3 right-3 p-2 rounded-full bg-white bg-opacity-90 hover:bg-opacity-100 shadow-md transition-all duration-200 transform hover:scale-110 z-10"
        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        aria-label={isFavorite ? `Remove ${book.title} from favorites` : `Add ${book.title} to favorites`}
      >
        <svg 
          class="w-5 h-5 transition-colors duration-200 {isFavorite ? 'text-red-500 fill-current' : 'text-gray-400 hover:text-red-400'}" 
          viewBox="0 0 24 24"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>
    {/if}
    
    <!-- Overlay with quick info on hover -->
    <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-end">
      <div class="w-full p-3 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-200">
        <div class="text-xs font-medium">
          Published: {formatYear(book.publishYear)}
        </div>
      </div>
    </div>
  </div>
  
  <!-- Book Information -->
  <div class="p-4 flex-grow flex flex-col">
    <!-- Title -->
    <h3 class="font-semibold text-gray-900 text-lg leading-tight mb-2 line-clamp-2" title={book.title}>
      {truncateTitle(book.title)}
    </h3>
    
    <!-- Author -->
    <p class="text-gray-600 text-sm mb-2 flex-grow" title={book.author}>
      by <span class="font-medium">{book.author}</span>
    </p>
    
    <!-- Metadata -->
    <div class="flex items-center justify-between text-xs text-gray-500 mt-auto pt-2 border-t border-gray-100">
      <span class="bg-gray-100 px-2 py-1 rounded-full">
        {formatYear(book.publishYear)}
      </span>
      
      {#if book.isbn}
        <span class="font-mono text-xs">
          ISBN: {book.isbn}
        </span>
      {/if}
    </div>
  </div>
  
  <!-- Action Footer -->
  <div class="px-4 pb-4 space-y-2">
    {#if !showRemoveFromFavorites}
      <!-- Favorite Toggle Button -->
      <button 
        on:click={toggleFavorite}
        class="w-full py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2 {isFavorite 
          ? 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 hover:border-red-300' 
          : 'bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 hover:border-blue-300'}"
      >
        <svg class="w-4 h-4 {isFavorite ? 'fill-current' : ''}" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <span>{isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}</span>
      </button>
    {/if}
    
    <!-- View Details Button -->
    <button 
      class="w-full bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-700 py-2 px-3 rounded-lg text-sm font-medium transition-colors duration-200 border border-gray-200 hover:border-blue-200"
      on:click={() => {
        // Open book details in Open Library
        const openLibraryUrl = `https://openlibrary.org${book.id}`;
        window.open(openLibraryUrl, '_blank', 'noopener,noreferrer');
      }}
    >
      View Details →
    </button>
  </div>
</article>

<style>
  /* Line clamp utility for title truncation */
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  /* Ensure cards have consistent height */
  article {
    min-height: 400px;
  }
  
  /* Smooth image loading */
  img {
    transition: opacity 0.3s ease-in-out;
  }
  
  /* Focus styles for accessibility */
  button:focus {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
  }
</style>
