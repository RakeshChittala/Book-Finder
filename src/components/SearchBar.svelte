<script>
  import { createEventDispatcher } from 'svelte'
  
  // Props
  export let loading = false
  
  // Internal state
  let query = ''
  let inputElement
  
  // Event dispatcher to communicate with parent
  const dispatch = createEventDispatcher()
  
  // Handle form submission
  function handleSubmit(event) {
    event.preventDefault()
    
    // Validate input
    const trimmedQuery = query.trim()
    if (!trimmedQuery) {
      inputElement.focus()
      return
    }
    
    // Dispatch search event to parent component
    dispatch('search', trimmedQuery)
  }
  
  // Handle input changes with debouncing
  let searchTimeout
  function handleInput() {
    // Clear previous timeout
    clearTimeout(searchTimeout)
    
    // Don't auto-search while typing, only on explicit submit
    // This prevents too many API calls
  }
  
  // Clear search
  function clearSearch() {
    query = ''
    inputElement.focus()
  }
  
  // Handle keyboard shortcuts
  function handleKeydown(event) {
    // Escape key clears the search
    if (event.key === 'Escape') {
      clearSearch()
    }
  }
</script>

<div class="w-full max-w-2xl mx-auto">
  <form on:submit={handleSubmit} class="relative">
    <div class="relative flex items-center">
      <!-- Search Icon -->
      <div class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      
      <!-- Input Field -->
      <input
        bind:this={inputElement}
        bind:value={query}
        on:input={handleInput}
        on:keydown={handleKeydown}
        type="text"
        placeholder="Search for books by title, author, or keyword..."
        disabled={loading}
        class="input-field pl-12 pr-24 text-lg h-14 shadow-sm"
        autocomplete="off"
        spellcheck="false"
      />
      
      <!-- Clear Button -->
      {#if query && !loading}
        <button
          type="button"
          on:click={clearSearch}
          class="absolute right-20 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1 rounded transition-colors"
          aria-label="Clear search"
        >
          <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      {/if}
      
      <!-- Search Button -->
      <button
        type="submit"
        disabled={loading || !query.trim()}
        class="absolute right-2 top-1/2 transform -translate-y-1/2 btn-primary h-10 px-4 text-sm"
      >
        {#if loading}
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" class="animate-spin">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" class="opacity-25"/>
            <path fill="currentColor" class="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
          </svg>
        {:else}
          Search
        {/if}
      </button>
    </div>
    
    <!-- Search Tips -->
    <div class="mt-3 text-sm text-gray-500 text-center">
      <p>
        Try searching for <button type="button" on:click={() => { query = 'Harry Potter'; handleSubmit(new Event('submit')); }} class="text-blue-600 hover:underline">"Harry Potter"</button>, 
        <button type="button" on:click={() => { query = 'Stephen King'; handleSubmit(new Event('submit')); }} class="text-blue-600 hover:underline">"Stephen King"</button>, or 
        <button type="button" on:click={() => { query = 'Lord of the Rings'; handleSubmit(new Event('submit')); }} class="text-blue-600 hover:underline">"Lord of the Rings"</button>
      </p>
    </div>
  </form>
</div>

<style>
  /* Custom focus states for better accessibility */
  input:focus {
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  /* Disabled state styling */
  input:disabled {
    background-color: #f9fafb;
    cursor: not-allowed;
  }
</style>
