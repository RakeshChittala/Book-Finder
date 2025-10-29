<script>
  import SearchBar from './components/SearchBar.svelte'
  import BookCard from './components/BookCard.svelte'
  import Navigation from './components/Navigation.svelte'
  import FavoritesList from './components/FavoritesList.svelte'

  // Reactive state variables
  let books = []
  let loading = false
  let error = null
  let hasSearched = false
  let currentView = 'search' // 'search' or 'favorites'
  
  // Handle view switching
  function handleViewChange(view) {
    currentView = view
  }
  
  // Listen for custom events from child components
  if (typeof window !== 'undefined') {
    window.addEventListener('changeView', (event) => {
      currentView = event.detail
    })
  }

  // Handle search from SearchBar component
  async function handleSearch(event) {
    const query = event.detail
    
    // Reset state
    error = null
    loading = true
    hasSearched = true
    
    try {
      // Call Open Library Search API
      const response = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=20`)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      
      // Transform API data to our format
      books = data.docs.map(book => ({
        id: book.key,
        title: book.title || 'Unknown Title',
        author: book.author_name?.[0] || 'Unknown Author',
        publishYear: book.first_publish_year || 'Unknown Year',
        cover: book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` : null,
        isbn: book.isbn?.[0] || null
      }))
      
    } catch (err) {
      console.error('Search error:', err)
      error = 'Failed to search books. Please try again.'
      books = []
    } finally {
      loading = false
    }
  }
</script>

<main class="min-h-screen bg-gray-50">
  <!-- Navigation -->
  <Navigation {currentView} onViewChange={handleViewChange} />

  <!-- Main Content -->
  {#if currentView === 'search'}
    <!-- Search View -->
    <div>
      <!-- Search Section -->
      <section class="max-w-4xl mx-auto px-4 py-8">
        <div class="text-center mb-8">
          <p class="text-gray-600 text-lg">
            Discover your next great read using the Open Library
          </p>
        </div>
        <SearchBar on:search={handleSearch} {loading} />
      </section>

      <!-- Results Section -->
      <section class="max-w-6xl mx-auto px-4 pb-12">
        {#if loading}
          <!-- Loading State -->
          <div class="flex flex-col items-center justify-center py-16">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p class="text-gray-600 animate-pulse">Searching for books...</p>
          </div>
        {:else if error}
          <!-- Error State -->
          <div class="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <div class="text-red-600 text-4xl mb-4">⚠️</div>
            <h3 class="text-red-800 font-semibold mb-2">Oops! Something went wrong</h3>
            <p class="text-red-600">{error}</p>
          </div>
        {:else if hasSearched && books.length === 0}
          <!-- No Results State -->
          <div class="text-center py-16">
            <div class="text-gray-400 text-6xl mb-4">📖</div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">No books found</h3>
            <p class="text-gray-600">Try searching with a different title or author name.</p>
          </div>
        {:else if books.length > 0}
          <!-- Results Grid -->
          <div class="animate-fade-in">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-2xl font-semibold text-gray-900">
                Search Results
              </h2>
              <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                {books.length} book{books.length === 1 ? '' : 's'} found
              </span>
            </div>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {#each books as book (book.id)}
                <div class="animate-slide-up">
                  <BookCard {book} />
                </div>
              {/each}
            </div>
          </div>
        {:else}
          <!-- Initial State -->
          <div class="text-center py-16">
            <div class="text-gray-300 text-6xl mb-6">🔍</div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Start your book discovery</h3>
            <p class="text-gray-600 max-w-md mx-auto">
              Enter a book title, author name, or keyword to find amazing books from the Open Library collection.
            </p>
          </div>
        {/if}
      </section>
    </div>
  {:else if currentView === 'favorites'}
    <!-- Favorites View -->
    <div class="py-8">
      <FavoritesList />
    </div>
  {/if}

  <!-- Footer -->
  <footer class="bg-white border-t border-gray-200 mt-16">
    <div class="max-w-4xl mx-auto px-4 py-6 text-center">
      <p class="text-gray-500 text-sm">
        Powered by <a href="https://openlibrary.org" target="_blank" rel="noopener" class="text-blue-600 hover:underline">Open Library API</a>
        • Built with <span class="text-red-500">❤️</span> using Svelte & Tailwind CSS
      </p>
    </div>
  </footer>
</main>
