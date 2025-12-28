// ReadVerse+ Enhanced JavaScript
document.addEventListener('DOMContentLoaded', function() {
  // Initialize application
  init();
  
  // Add animation on scroll
  initScrollAnimations();
});

// Initialize application
function init() {
  // Check authentication
  checkAuth();
  
  // Load data
  loadBooks();
  loadFavorites();
  
  // Setup theme
  setupTheme();
  
  // Setup event listeners
  setupEventListeners();
  
  // Update UI
  updateStats();
  updateWelcomeMessage();
  
  // Render books
  renderBooks();
  
  // Setup animations
  setupAnimations();
}

// Check authentication
function checkAuth() {
  const username = localStorage.getItem("username");
  if (!username) {
    window.location.href = "login.html";
  } else {
    document.getElementById("usernameDisplay").textContent = username;
    document.getElementById("userAvatar").textContent = username.charAt(0).toUpperCase();
    document.getElementById("welcomeUsername").textContent = username;
    document.getElementById("storyAuthor").value = username;
  }
}

// Sample books data with enhanced properties
let books = [
  {
    id: 1,
    title: "The Lost Horizon",
    description: "Geologist Alvaro joins an expedition to a mysterious Pacific island, searching for untapped oil reserves. But when their plane crashes, he and his team uncover ancient ruins and encounter strange beings hidden in the jungle.",
    cover: "https://cdn.glitch.global/4554a6c6-c969-4bdc-a1d3-b5314ea51051/thumbnails%2Ftlh.jpg?1744545826745",
    genre: "adventure",
    author: "James Hilton",
    length: "45 min read",
    file: "story1.html",
    isNew: false,
    isFavorited: false,
    isOriginal: true,
    rating: 4.5,
    reads: 1250
  },
  {
    id: 2,
    title: "Shadows of the Glass Garden",
    description: "In a modern city where dreams can take root and grow into reality, three teens—Akmal, Beryl, and Said—uncover a conspiracy hidden within a strange, forbidden garden.",
    cover: "https://cdn.glitch.global/4554a6c6-c969-4bdc-a1d3-b5314ea51051/thumbnails%2F89eaafd0-e1d8-4a8f-9149-d6a4754a50bb.WhatsApp%20Image%202025-04-14%20at%2017.13.18_135391a0.jpg?1744625616668",
    genre: "fantasy",
    author: "Lena Rivers",
    length: "60 min read",
    file: "story2.html",
    isNew: false,
    isFavorited: false,
    isOriginal: true,
    rating: 4.7,
    reads: 890
  },
  {
    id: 3,
    title: "Guardians of the Crystal Vale",
    description: "When an ancient force begins corrupting the magical forests of Elowyn, two unlikely heroes—Rafif and Fayyadh—must rise and journey into a forgotten realm to save the world they love",
    cover: "https://cdn.glitch.global/4554a6c6-c969-4bdc-a1d3-b5314ea51051/thumbnails%2F8c9ae0dd-5a00-4dff-8f40-1daa1bac511d.WhatsApp%20Image%202025-04-14%20at%2016.50.26_aa79ebb5.jpg?1744624307275",
    genre: "fantasy",
    author: "Morgan Blackwood",
    length: "75 min read",
    file: "story3.html",
    isNew: false,
    isFavorited: false,
    isOriginal: true,
    rating: 4.8,
    reads: 1560
  },
  {
    id: 4,
    title: "The Clockmaker's Secret",
    description: "A man inherits a strange watch shop from his grandfather and uncovers a time-altering secret buried in the village's forgotten past.",
    cover: "https://cdn.glitch.global/4554a6c6-c969-4bdc-a1d3-b5314ea51051/thumbnails%2Ftcs.jpg?1744545863193",
    genre: "mystery",
    author: "Arthur Pendleton",
    length: "35 min read",
    file: "story4.html",
    isNew: false,
    isFavorited: false,
    isOriginal: true,
    rating: 4.3,
    reads: 720
  },
  {
    id: 5,
    title: "City in the Sky",
    description: "In a floating city above the clouds, a rebellious orphan discovers he may be the key to unlocking ancient magic sealed away for centuries.",
    cover: "https://cdn.glitch.global/4554a6c6-c969-4bdc-a1d3-b5314ea51051/thumbnails%2Fcits.jpg?1744545808259",
    genre: "sci-fi",
    author: "Isaac Sterling",
    length: "50 min read",
    file: "story5.html",
    isNew: false,
    isFavorited: false,
    isOriginal: true,
    rating: 4.6,
    reads: 1320
  },
  {
    id: 6,
    title: "Thorn King's Heir",
    description: "A cursed prince raised in secret discovers his true heritage and must reclaim a shattered kingdom haunted by ancient beasts and betrayal.",
    cover: "https://cdn.glitch.global/4554a6c6-c969-4bdc-a1d3-b5314ea51051/thumbnails%2F1acc1a5d-88d5-4beb-a014-a1d1f117cebe.WhatsApp%20Image%202025-04-14%20at%2017.22.37_e63e3ff1.jpg?1744626172662",
    genre: "fantasy",
    author: "Elara Thorn",
    length: "80 min read",
    file: "story6.html",
    isNew: false,
    isFavorited: false,
    isOriginal: true,
    rating: 4.9,
    reads: 2100
  },
  {
    id: 7,
    title: "Vanta Protocol",
    description: "In a dystopian future where AI governs society, a rogue scientist discovers a program capable of rewriting human memories—and must choose between control or chaos.",
    cover: "https://cdn.glitch.global/4554a6c6-c969-4bdc-a1d3-b5314ea51051/thumbnails%2Fd9357138-74fe-40a3-aadf-d9d25fec2d2b.WhatsApp%20Image%202025-04-14%20at%2017.08.48_9c45e344.jpg?1744625347349",
    genre: "sci-fi",
    author: "Neo Turing",
    length: "55 min read",
    file: "story7.html",
    isNew: false,
    isFavorited: false,
    isOriginal: true,
    rating: 4.4,
    reads: 980
  },
  {
    id: 8,
    title: "The Trail Beyond Emberpeak",
    description: "In a wild realm of treacherous peaks and forgotten gods, a young cartographer sets off on a journey to chart the uncharted—and discovers an ancient secret hidden in the earth.",
    cover: "https://cdn.glitch.global/4554a6c6-c969-4bdc-a1d3-b5314ea51051/thumbnails%2Ff3780f78-1d7d-4483-a356-645c79921bc5.WhatsApp%20Image%202025-04-14%20at%2017.18.44_39c54917.jpg?1744625947941",
    genre: "adventure",
    author: "Finn Explorer",
    length: "65 min read",
    file: "story8.html",
    isNew: false,
    isFavorited: false,
    isOriginal: true,
    rating: 4.7,
    reads: 1140
  },
  {
    id: 9,
    title: "Echoes From The Deep",
    description: "A deep-sea research team uncovers an ancient shipwreck at the bottom of the ocean. But as they explore, something wakes up—and it's been waiting for centuries.",
    cover: "https://cdn.glitch.global/4554a6c6-c969-4bdc-a1d3-b5314ea51051/thumbnails%2Feftd.jpg?1744545774645",
    genre: "sci-fi",
    author: "Marina Deep",
    length: "40 min read",
    file: "story9.html",
    isNew: false,
    isFavorited: false,
    isOriginal: true,
    rating: 4.2,
    reads: 670
  },
  {
    id: 10,
    title: "The Vanishing Hour",
    description: "Weird things keep disappearing around Tiddleton—books, socks, even a giant flamingo statue. Max and Juniper team up to catch the thief, but they weren't ready for what they'd find.",
    cover: "https://cdn.glitch.global/4554a6c6-c969-4bdc-a1d3-b5314ea51051/thumbnails%2Ftvh.jpg?1744545829275",
    genre: "mystery",
    author: "Mystery Writer",
    length: "30 min read",
    file: "story10.html",
    isNew: false,
    isFavorited: false,
    isOriginal: true,
    rating: 4.5,
    reads: 830
  },
];

// Load books from localStorage
function loadBooks() {
  const userStories = JSON.parse(localStorage.getItem('userStories')) || [];
  books = [...books, ...userStories];
}

// Load favorites from localStorage
function loadFavorites() {
  const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
  books.forEach((book) => {
    book.isFavorited = savedFavorites.includes(book.id);
  });
}

// Setup theme
function setupTheme() {
  const darkMode = localStorage.getItem("darkMode") === "true";
  if (darkMode) {
    document.body.classList.add("dark-mode");
    document.getElementById("themeToggle").innerHTML = '<i class="fas fa-sun"></i>';
  }
}

// Toggle dark mode
function toggleDarkMode() {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem("darkMode", isDark);
  document.getElementById("themeToggle").innerHTML = isDark
    ? '<i class="fas fa-sun"></i>'
    : '<i class="fas fa-moon"></i>';
    
  // Show toast notification
  showToast(
    isDark ? "Dark Mode Enabled" : "Light Mode Enabled",
    isDark ? "Your eyes will thank you!" : "Bright and clear!",
    "success"
  );
}

// Setup event listeners
function setupEventListeners() {
  // Navigation
  document.getElementById("homeButton").addEventListener("click", () => showContent("homeContent"));
  document.getElementById("homeLink").addEventListener("click", (e) => {
    e.preventDefault();
    showContent("homeContent");
  });
  document.getElementById("featuresLink").addEventListener("click", (e) => {
    e.preventDefault();
    showContent("featuresContent");
  });
  document.getElementById("aboutLink").addEventListener("click", (e) => {
    e.preventDefault();
    showContent("aboutContent");
  });
  document.getElementById("createLink").addEventListener("click", (e) => {
    e.preventDefault();
    showContent("createContent");
  });
  document.getElementById("favoritesLink").addEventListener("click", (e) => {
    e.preventDefault();
    showFavorites();
  });
  
  // Buttons
  document.getElementById("showCreateFormBtn").addEventListener("click", (e) => {
    e.preventDefault();
    showContent("createContent");
  });
  
  document.getElementById("exploreBtn").addEventListener("click", () => {
    showContent("homeContent");
    document.querySelector('.search-bar').focus();
  });
  
  document.getElementById("createBtn").addEventListener("click", () => {
    showContent("createContent");
  });
  
  // Logout
  document.getElementById("logoutBtn").addEventListener("click", logout);
  document.getElementById("dropdownLogout").addEventListener("click", logout);
  
  // Theme toggle
  document.getElementById("themeToggle").addEventListener("click", toggleDarkMode);
  
  // Sidebar
  document.getElementById("sidebarCollapse").addEventListener("click", toggleSidebarCollapse);
  document.getElementById("mobileMenuBtn").addEventListener("click", toggleMobileMenu);
  
  // Search and filter
  document.getElementById("searchInput").addEventListener("input", debounce(renderBooks, 300));
  document.getElementById("headerSearch").addEventListener("input", debounce(renderBooks, 300));
  document.getElementById("clearSearch").addEventListener("click", clearSearch);
  document.getElementById("sortSelect").addEventListener("change", renderBooks);
  
  // Filter buttons
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderBooks();
    });
  });
  
  // Story form
  document.getElementById("storyForm").addEventListener("submit", handleStorySubmit);
  document.getElementById("storyCover").addEventListener("change", handleCoverUpload);
  document.getElementById("previewBtn").addEventListener("click", previewStory);
  document.getElementById("saveDraftBtn").addEventListener("click", saveDraft);
  
  // Character counters
  document.getElementById("storyDescription").addEventListener("input", updateCharCounters);
  document.getElementById("storyContent").addEventListener("input", updateCharCounters);
  
  // Editor toolbar
  document.querySelectorAll(".editor-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const command = btn.dataset.command;
      const value = btn.dataset.value;
      formatText(command, value);
    });
  });
  
  // Upload area click
  document.getElementById("uploadArea").addEventListener("click", () => {
    document.getElementById("storyCover").click();
  });
  
  // About page buttons
  document.getElementById("joinCommunityBtn").addEventListener("click", () => {
    showToast("Coming Soon", "Community features are under development!", "info");
  });
  
  document.getElementById("contactUsBtn").addEventListener("click", () => {
    showToast("Contact", "Email us at contact@readverse.com", "info");
  });
  
  // Close sidebar when clicking outside on mobile
  document.addEventListener("click", (e) => {
    if (window.innerWidth <= 992 && 
        !document.getElementById("sidebar").contains(e.target) && 
        !document.getElementById("mobileMenuBtn").contains(e.target) &&
        document.getElementById("sidebar").classList.contains("active")) {
      toggleMobileMenu();
    }
  });
}

// Setup animations
function setupAnimations() {
  // Add animation classes to feature cards
  document.querySelectorAll('.feature-card').forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });
}

// Initialize scroll animations
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  animatedElements.forEach(el => observer.observe(el));
}

// Update statistics
function updateStats() {
  const totalBooks = books.length;
  const favoriteCount = books.filter((b) => b.isFavorited).length;
  const userStoriesCount = books.filter(book => !book.isOriginal).length;
  
  // Calculate reading time (estimate: 5 min per story)
  const readingTime = Math.floor(totalBooks * 5 / 60);
  
  document.getElementById("totalBooks").textContent = totalBooks;
  document.getElementById("favoriteBooks").textContent = favoriteCount;
  document.getElementById("userStoriesCount").textContent = userStoriesCount;
  document.getElementById("favoritesBadge").textContent = favoriteCount;
  document.getElementById("readingTime").textContent = readingTime + "h";
}

// Update welcome message
function updateWelcomeMessage() {
  const hour = new Date().getHours();
  let greeting;
  
  if (hour < 12) greeting = "Good morning";
  else if (hour < 18) greeting = "Good afternoon";
  else greeting = "Good evening";
  
  const username = localStorage.getItem("username") || "Reader";
  document.getElementById("welcomeUsername").textContent = username;
  
  // Update welcome text if needed
  const welcomeText = document.querySelector('.welcome-text h1');
  if (welcomeText) {
    welcomeText.innerHTML = `${greeting}, <span id="welcomeUsername">${username}</span>!`;
  }
}

// Render books
function renderBooks() {
  const filteredBooks = filterBooks();
  const sortedBooks = sortBooks(filteredBooks);
  const originalBooks = sortedBooks.filter(book => book.isOriginal);
  const userBooks = sortedBooks.filter(book => !book.isOriginal);
  
  document.getElementById("originalCount").textContent = originalBooks.length;
  document.getElementById("userCount").textContent = userBooks.length;
  
  renderBookSection(originalBooks, "originalBooksContainer");
  renderBookSection(userBooks, "userBooksContainer");
  
  // Add animation classes
  setTimeout(() => {
    document.querySelectorAll('.book-card').forEach((card, index) => {
      card.style.animationDelay = `${index * 0.05}s`;
    });
  }, 100);
}

// Filter books based on search and active filter
function filterBooks() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  const headerSearchTerm = document.getElementById("headerSearch").value.toLowerCase();
  const search = searchTerm || headerSearchTerm;
  const activeFilter = document.querySelector(".filter-btn.active")?.dataset.filter || "all";
  
  return books.filter((book) => {
    const matchesSearch = search === '' || 
      book.title.toLowerCase().includes(search) ||
      book.description.toLowerCase().includes(search) ||
      (book.author && book.author.toLowerCase().includes(search));
    
    const matchesFilter = activeFilter === "all" || book.genre === activeFilter;
    
    return matchesSearch && matchesFilter;
  });
}

// Sort books based on selected option
function sortBooks(booksToSort) {
  const sortBy = document.getElementById("sortSelect").value;
  
  return [...booksToSort].sort((a, b) => {
    switch(sortBy) {
      case 'newest':
        return b.id - a.id;
      case 'oldest':
        return a.id - b.id;
      case 'title':
        return a.title.localeCompare(b.title);
      case 'popular':
        return (b.reads || 0) - (a.reads || 0);
      default:
        return 0;
    }
  });
}

// Render book section
function renderBookSection(booksToRender, containerId) {
  const container = document.getElementById(containerId);
  
  if (booksToRender.length === 0) {
    container.innerHTML = `
      <div class="no-books animate__animated animate__fadeIn">
        <i class="fas fa-book-open"></i>
        <h3>No stories found</h3>
        <p>Try adjusting your search or filter to find what you're looking for.</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = booksToRender
    .map((book) => `
      <div class="book-card animate__animated animate__fadeInUp">
        <div class="book-cover" style="background-image: url('${book.cover}')">
          ${book.isNew ? '<span class="book-badge new-badge">NEW</span>' : ''}
          ${book.isOriginal ? '<span class="book-badge original-badge">ORIGINAL</span>' : '<span class="book-badge user-badge">USER</span>'}
        </div>
        <div class="book-info">
          <h3 class="book-title">${book.title}</h3>
          <p class="book-author">
            <i class="fas fa-user-pen"></i>
            ${book.author || 'Anonymous'}
          </p>
          <div class="book-meta">
            <span class="book-genre">${book.genre}</span>
            <span class="book-length">
              <i class="far fa-clock"></i>
              ${book.length || '30 min read'}
            </span>
          </div>
          <p class="book-desc">${book.description}</p>
          <div class="book-actions">
            <button class="action-btn read-btn" data-id="${book.id}">
              <i class="fas fa-book-open"></i>
              Read
            </button>
            <div>
              <button class="action-btn fav-btn ${book.isFavorited ? "favorited" : ""}" data-id="${book.id}">
                <i class="${book.isFavorited ? "fas" : "far"} fa-heart"></i>
              </button>
              ${!book.isOriginal ? `
                <button class="delete-btn" data-id="${book.id}">
                  <i class="fas fa-trash"></i>
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `)
    .join("");
  
  // Add event listeners to buttons
  container.querySelectorAll(".read-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const book = books.find((b) => b.id == btn.dataset.id);
      if (book) {
        if (book.isUserCreated || !book.isOriginal) {
          showStoryModal(book);
        } else {
          window.location.href = book.file;
        }
      }
    });
  });
  
  container.querySelectorAll(".fav-btn").forEach((btn) => {
    btn.addEventListener("click", () => toggleFavorite(btn.dataset.id));
  });
  
  container.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteStory(btn.dataset.id);
    });
  });
}

// Toggle favorite
function toggleFavorite(bookId) {
  const book = books.find((b) => b.id == bookId);
  if (!book) return;
  
  book.isFavorited = !book.isFavorited;
  const favorites = books.filter((b) => b.isFavorited).map((b) => b.id);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  
  renderBooks();
  updateStats();
  
  // Show toast notification
  showToast(
    book.isFavorited ? "Added to Favorites" : "Removed from Favorites",
    book.isFavorited ? `"${book.title}" is now in your favorites` : `"${book.title}" was removed from favorites`,
    book.isFavorited ? "success" : "info"
  );
}

// Delete story
function deleteStory(bookId) {
  if (!confirm('Are you sure you want to delete this story? This action cannot be undone.')) {
    return;
  }
  
  showLoading(true);
  
  // Simulate API call delay
  setTimeout(() => {
    // Remove from books array
    const bookIndex = books.findIndex(book => book.id == bookId);
    if (bookIndex !== -1) {
      const bookTitle = books[bookIndex].title;
      books.splice(bookIndex, 1);
      
      // Update localStorage
      const userStories = books.filter(book => !book.isOriginal);
      localStorage.setItem('userStories', JSON.stringify(userStories));
      
      // Update favorites
      const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
      const updatedFavorites = favorites.filter(id => id != bookId);
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
      
      renderBooks();
      updateStats();
      
      showToast(
        "Story Deleted",
        `"${bookTitle}" has been permanently deleted`,
        "error"
      );
    }
    
    showLoading(false);
  }, 500);
}

// Show favorites
function showFavorites() {
  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelector(".filter-btn[data-filter='all']").classList.add("active");
  document.getElementById("searchInput").value = "";
  document.getElementById("headerSearch").value = "";
  renderBooks(books.filter(book => book.isFavorited));
  showContent("homeContent");
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show story modal
function showStoryModal(book) {
  const modalHTML = `
    <div class="modal" id="storyModal">
      <div class="modal-content">
        <button class="close-modal" id="closeModal">&times;</button>
        <h2 style="color: var(--dark); margin-bottom: 1rem;">${book.title}</h2>
        <p style="color: var(--text-color); margin-bottom: 0.5rem; text-transform: capitalize;">
          <i class="fas fa-tag"></i> Genre: ${book.genre}
        </p>
        <p style="color: var(--text-color); margin-bottom: 1.5rem;">
          <i class="fas fa-user-pen"></i> Author: ${book.author || 'Anonymous'}
        </p>
        <div style="margin-bottom: 1.5rem;">
          <img src="${book.cover}" alt="${book.title}" style="width: 100%; max-height: 300px; object-fit: cover; border-radius: 8px;">
        </div>
        <p style="color: var(--text-color); margin-bottom: 1.5rem; font-style: italic; border-left: 3px solid var(--primary); padding-left: 1rem;">
          ${book.description}
        </p>
        <div style="color: var(--text-color); white-space: pre-line; line-height: 1.8; font-family: 'Georgia', serif;">
          ${book.content || 'No content available.'}
        </div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', modalHTML);
  
  document.getElementById('closeModal').addEventListener('click', () => {
    document.getElementById('storyModal').remove();
  });
  
  document.getElementById('storyModal').addEventListener('click', (e) => {
    if (e.target.id === 'storyModal') {
      document.getElementById('storyModal').remove();
    }
  });
}

// Show content section
function showContent(contentId) {
  // Hide all content sections
  document.querySelectorAll(".content-section").forEach(section => {
    section.classList.remove("active");
  });
  
  // Show selected content section
  document.getElementById(contentId).classList.add("active");
  
  // Update active link in sidebar
  document.querySelectorAll(".sidebar-menu a").forEach(link => {
    link.classList.remove("active");
  });
  
  // Set active link based on content
  let activeLink;
  switch(contentId) {
    case 'homeContent':
      activeLink = document.getElementById("homeLink");
      break;
    case 'featuresContent':
      activeLink = document.getElementById("featuresLink");
      break;
    case 'aboutContent':
      activeLink = document.getElementById("aboutLink");
      break;
    case 'createContent':
      activeLink = document.getElementById("createLink");
      break;
  }
  
  if (activeLink) {
    activeLink.classList.add("active");
  }
  
  // Close mobile menu if open
  if (window.innerWidth <= 992) {
    document.getElementById("sidebar").classList.remove("active");
  }
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Toggle sidebar collapse
function toggleSidebarCollapse() {
  const sidebar = document.getElementById("sidebar");
  const mainContent = document.getElementById("mainContent");
  const collapseBtn = document.getElementById("sidebarCollapse");
  
  sidebar.classList.toggle("collapsed");
  mainContent.classList.toggle("expanded");
  
  if (sidebar.classList.contains("collapsed")) {
    collapseBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
  } else {
    collapseBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
  }
}

// Toggle mobile menu
function toggleMobileMenu() {
  document.getElementById("sidebar").classList.toggle("active");
}

// Handle cover upload
function handleCoverUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  // Check file size (max 5MB)
  if (file.size > 5 * 1024 * 1024) {
    showToast("File Too Large", "Please select an image smaller than 5MB", "error");
    return;
  }
  
  // Check file type
  if (!file.type.match('image.*')) {
    showToast("Invalid File", "Please select an image file (JPG, PNG, etc.)", "error");
    return;
  }
  
  const reader = new FileReader();
  reader.onload = function(e) {
    const preview = document.getElementById("coverPreview");
    preview.innerHTML = `<img src="${e.target.result}" alt="Cover Preview">`;
    preview.style.display = 'block';
    
    // Update upload area text
    const uploadContent = document.querySelector('.upload-content');
    uploadContent.innerHTML = `
      <i class="fas fa-check-circle" style="color: var(--success);"></i>
      <p>Cover image selected</p>
      <p class="upload-hint">Click to change image</p>
    `;
  };
  reader.readAsDataURL(file);
}

// Update character counters
function updateCharCounters() {
  const descLength = document.getElementById("storyDescription").value.length;
  const contentLength = document.getElementById("storyContent").value.length;
  
  document.getElementById("descCharCount").textContent = descLength;
  document.getElementById("contentCharCount").textContent = contentLength;
  
  // Add warning class if接近 limit
  const descCounter = document.getElementById("descCharCount");
  const contentCounter = document.getElementById("contentCharCount");
  
  descCounter.classList.toggle("text-warning", descLength > 250);
  contentCounter.classList.toggle("text-warning", contentLength > 9000);
}

// Format text in editor
function formatText(command, value = null) {
  document.getElementById("storyContent").focus();
  
  try {
    if (value) {
      document.execCommand(command, false, value);
    } else {
      document.execCommand(command, false, null);
    }
  } catch (err) {
    console.warn("Format command failed:", err);
  }
  
  // Update character counter
  updateCharCounters();
}

// Preview story
function previewStory() {
  const title = document.getElementById("storyTitle").value;
  const description = document.getElementById("storyDescription").value;
  const content = document.getElementById("storyContent").value;
  const genre = document.getElementById("storyGenre").value;
  const author = document.getElementById("storyAuthor").value || localStorage.getItem("username") || "Anonymous";
  
  if (!title || !description || !content || !genre) {
    showToast("Incomplete Story", "Please fill in all required fields before previewing", "error");
    return;
  }
  
  // Get cover preview or use default
  let cover = 'https://cdn.glitch.global/4554a6c6-c969-4bdc-a1d3-b5314ea51051/default-cover.jpg?1744545778555';
  const previewImg = document.querySelector('#coverPreview img');
  if (previewImg) {
    cover = previewImg.src;
  }
  
  const previewBook = {
    id: 0,
    title,
    description,
    content,
    cover,
    genre,
    author,
    isOriginal: false,
    isNew: true
  };
  
  showStoryModal(previewBook);
}

// Save draft
function saveDraft() {
  const storyData = {
    title: document.getElementById("storyTitle").value,
    description: document.getElementById("storyDescription").value,
    content: document.getElementById("storyContent").value,
    genre: document.getElementById("storyGenre").value,
    author: document.getElementById("storyAuthor").value || localStorage.getItem("username") || "Anonymous",
    timestamp: new Date().toISOString()
  };
  
  // Save to localStorage
  const drafts = JSON.parse(localStorage.getItem('storyDrafts')) || [];
  drafts.push(storyData);
  localStorage.setItem('storyDrafts', JSON.stringify(drafts));
  
  showToast("Draft Saved", "Your story has been saved as a draft", "success");
}

// Handle story submission
function handleStorySubmit(event) {
  event.preventDefault();
  
  // Validate form
  const title = document.getElementById("storyTitle").value.trim();
  const description = document.getElementById("storyDescription").value.trim();
  const content = document.getElementById("storyContent").value.trim();
  const genre = document.getElementById("storyGenre").value;
  const author = document.getElementById("storyAuthor").value.trim() || localStorage.getItem("username") || "Anonymous";
  
  if (!title || !description || !content || !genre) {
    showToast("Missing Information", "Please fill in all required fields", "error");
    return;
  }
  
  if (title.length < 3) {
    showToast("Title Too Short", "Title should be at least 3 characters long", "error");
    return;
  }
  
  if (description.length < 10) {
    showToast("Description Too Short", "Description should be at least 10 characters long", "error");
    return;
  }
  
  if (content.length < 50) {
    showToast("Content Too Short", "Story content should be at least 50 characters long", "error");
    return;
  }
  
  showLoading(true);
  
  // Simulate API call delay
  setTimeout(() => {
    // Generate new ID
    const newId = books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;
    
    // Get cover image
    let cover = 'https://cdn.glitch.global/4554a6c6-c969-4bdc-a1d3-b5314ea51051/default-cover.jpg?1744545778555';
    const previewImg = document.querySelector('#coverPreview img');
    if (previewImg) {
      cover = previewImg.src;
    } else if (document.getElementById("storyCover").files[0]) {
      const reader = new FileReader();
      reader.onload = function(e) {
        cover = e.target.result;
        saveStoryToStorage(newId, title, description, content, genre, author, cover);
      };
      reader.readAsDataURL(document.getElementById("storyCover").files[0]);
      showLoading(false);
      return;
    }
    
    saveStoryToStorage(newId, title, description, content, genre, author, cover);
    showLoading(false);
  }, 1000);
}

// Save story to storage
function saveStoryToStorage(id, title, description, content, genre, author, cover) {
  const newStory = {
    id,
    title,
    description,
    content,
    cover,
    genre,
    author,
    isNew: true,
    isFavorited: false,
    isUserCreated: true,
    isOriginal: false,
    length: "30 min read",
    rating: 0,
    reads: 0
  };
  
  // Add to books array
  books.push(newStory);
  
  // Save to localStorage
  const userStories = books.filter(book => !book.isOriginal);
  localStorage.setItem('userStories', JSON.stringify(userStories));
  
  // Reset form
  document.getElementById("storyForm").reset();
  document.getElementById("coverPreview").style.display = 'none';
  document.getElementById("coverPreview").innerHTML = '';
  
  // Reset upload area
  const uploadContent = document.querySelector('.upload-content');
  uploadContent.innerHTML = `
    <i class="fas fa-cloud-upload-alt"></i>
    <p>Drag & drop your cover image or <span>browse</span></p>
    <p class="upload-hint">Recommended: 600×800px, JPG or PNG</p>
  `;
  
  // Reset character counters
  updateCharCounters();
  
  // Show success message
  showToast(
    "Story Published!",
    `"${title}" is now live on ReadVerse+`,
    "success"
  );
  
  // Show home content
  showContent("homeContent");
  
  // Render books
  renderBooks();
  updateStats();
  
  // Scroll to the new story
  setTimeout(() => {
    const newStoryElement = document.querySelector(`.read-btn[data-id="${id}"]`);
    if (newStoryElement) {
      newStoryElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      // Highlight the new story
      const bookCard = newStoryElement.closest('.book-card');
      bookCard.style.boxShadow = '0 0 0 3px var(--success)';
      setTimeout(() => {
        bookCard.style.boxShadow = '';
      }, 3000);
    }
  }, 500);
}

// Clear search
function clearSearch() {
  document.getElementById("searchInput").value = "";
  document.getElementById("headerSearch").value = "";
  renderBooks();
}

// Show toast notification
function showToast(title, message, type = "info") {
  const toast = document.getElementById("toast");
  
  // Set icon based on type
  let icon;
  switch(type) {
    case "success":
      icon = "fas fa-check-circle";
      break;
    case "error":
      icon = "fas fa-exclamation-circle";
      break;
    default:
      icon = "fas fa-info-circle";
  }
  
  toast.innerHTML = `
    <div class="toast-icon">
      <i class="${icon}"></i>
    </div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
    <button class="toast-close">
      <i class="fas fa-times"></i>
    </button>
  `;
  
  toast.classList.add("show", type);
  
  // Auto-hide after 5 seconds
  setTimeout(() => {
    toast.classList.remove("show");
  }, 5000);
  
  // Close button
  toast.querySelector(".toast-close").addEventListener("click", () => {
    toast.classList.remove("show");
  });
}

// Show loading overlay
function showLoading(show) {
  const overlay = document.getElementById("loadingOverlay");
  if (show) {
    overlay.classList.add("show");
  } else {
    overlay.classList.remove("show");
  }
}

// Logout
function logout() {
  showLoading(true);
  
  // Simulate logout delay
  setTimeout(() => {
    localStorage.removeItem("username");
    window.location.href = "login.html";
  }, 500);
}

// Debounce function for search
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Utility: Format date
function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// Utility: Truncate text
function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
}