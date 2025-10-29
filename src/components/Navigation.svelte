<script>
  import { favorites } from '../stores/favorites.js';
  
  export let currentView = 'search';
  export let onViewChange;

  $: favoriteCount = $favorites.length;

  function handleViewChange(view) {
    if (onViewChange) {
      onViewChange(view);
    }
  }
</script>

<nav class="bg-white shadow-sm border-b border-gray-200 mb-8">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center h-16">
      <!-- Logo/Brand -->
      <div class="flex items-center">
        <h1 class="text-2xl font-bold text-gray-900">
          📚 Book Finder
        </h1>
      </div>
      
      <!-- Navigation Menu -->
      <div class="flex space-x-1">
        <button
          on:click={() => handleViewChange('search')}
          class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center {currentView === 'search' 
            ? 'bg-blue-600 text-white shadow-sm' 
            : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'}"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Search Books
        </button>
        
        <button
          on:click={() => handleViewChange('favorites')}
          class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center relative {currentView === 'favorites' 
            ? 'bg-blue-600 text-white shadow-sm' 
            : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'}"
        >
          <svg class="w-4 h-4 mr-2" fill={currentView === 'favorites' ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          My Favorites
          {#if favoriteCount > 0}
            <span class="ml-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
              {favoriteCount}
            </span>
          {/if}
        </button>
      </div>
    </div>
  </div>
</nav>

<style>
  /* Custom animation for the favorite counter */
  @keyframes pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.1);
    }
  }
</style>