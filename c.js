document.addEventListener('DOMContentLoaded', () => {
    // -----------------------------------------------------------------
    // 1. Mobile Navigation Toggle (Header Navbar)
    // -----------------------------------------------------------------
    const bar = document.getElementById('bar');
    const nav = document.getElementById('navbar');
    const close = document.getElementById('close'); // Element for closing the mobile nav

    if (bar && nav) {
        // Open the main mobile navigation
        bar.addEventListener('click', () => {
            nav.classList.add('active');
        });
    }

    if (close && nav) {
        // Close the main mobile navigation
        close.addEventListener('click', () => {
            nav.classList.remove('active');
        });
    }
    
    // Setting body background color (if needed)
    document.body.style.backgroundColor = "white";

    // -----------------------------------------------------------------
    // 2. Sidebar Toggle (using 'sidebar' ID)
    // Removed redundant toggleSidebar function definitions
    // -----------------------------------------------------------------
    const sidebar = document.getElementById("sidebar");
    const openBtn = document.getElementById("openBtn"); // For opening the sidebar
    const closeBtn = document.getElementById("closeBtn"); // For closing the sidebar

    if (sidebar) {
        // Open Sidebar function
        if (openBtn) {
            openBtn.addEventListener("click", () => {
                sidebar.classList.add("active");
            });
        }
        
        // Close Sidebar function
        if (closeBtn) {
            closeBtn.addEventListener("click", () => {
                sidebar.classList.remove("active");
            });
        }

        // Close sidebar when a link inside it is clicked
        document.querySelectorAll("#sidebar a").forEach(link => {
            link.addEventListener("click", () => {
                sidebar.classList.remove("active");
            });
        });
        
        // Optional: Close sidebar if the user clicks anywhere outside of it
        document.addEventListener('click', (event) => {
             // Check if the click is outside the sidebar AND not on the open button
            if (!sidebar.contains(event.target) && (!openBtn || !openBtn.contains(event.target)) && sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }
        });
    }


    // -----------------------------------------------------------------
    // 3. Product Modal/Popup Functionality
    // Consolidated openModal (one version had 'extra', the other didn't)
    // -----------------------------------------------------------------
    const productModal = document.getElementById("productModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");
    const modalPrice = document.getElementById("modalPrice");
    const modalImg = document.getElementById("modalImg");
    const modalExtra = document.getElementById("modalExtra"); // Optional field

    // Global function to open the Product Modal
    window.openModal = function(title, desc, price, img, extra = '') {
        if (modalTitle) modalTitle.innerText = title;
        if (modalDesc) modalDesc.innerText = desc;
        if (modalPrice) modalPrice.innerText = price;
        if (modalImg) modalImg.src = img;
        if (modalExtra) modalExtra.innerText = extra; // Set extra content if element exists
        
        if (productModal) productModal.style.display = "block";
    }

    // Global function to close the Product Modal
    window.closeModal = function() {
        if (productModal) productModal.style.display = "none";
    }

    // Close modal if user clicks outside of it (on the backdrop)
    window.addEventListener('click', function(event) {
        if (event.target == productModal) {
            window.closeModal();
        }
    });

    // -----------------------------------------------------------------
    // 4. Generic Popup (Simpler than Modal)
    // Kept the openPopup and closePopup structure
    // -----------------------------------------------------------------
    const genericPopup = document.getElementById('popup');
    const popupTitle = document.getElementById('popup-title');
    const popupDesc = document.getElementById('popup-desc');
    
    window.openPopup = function(title, desc) {
        if (popupTitle) popupTitle.innerText = title;
        if (popupDesc) popupDesc.innerText = desc;
        if (genericPopup) genericPopup.style.display = 'flex';
    }

    window.closePopup = function() {
        if (genericPopup) genericPopup.style.display = 'none';
    }


    // -----------------------------------------------------------------
    // 5. Shopping Cart Logic
    // -----------------------------------------------------------------
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    window.addToCart = function(name, price, img) {
        cart.push({ name, price, img, quantity: 1 }); // Added quantity for realism
        localStorage.setItem("cart", JSON.stringify(cart));
        alert(name + " added to cart!");
        console.log("Current Cart:", cart); // Log to console for debugging
    }

    // -----------------------------------------------------------------
    // 6. Product Search/Filtering (on a product listing page)
    // -----------------------------------------------------------------
    const searchInputFilter = document.getElementById('searchInput');
    
    if (searchInputFilter) {
        // Attach event listener directly to the input for immediate filtering
        searchInputFilter.addEventListener('input', function() {
            let filter = this.value.trim().toLowerCase();
            // Assumes products are contained in an element with ID 'product1'
            let products = document.querySelectorAll('#product1 .pro'); 

            products.forEach(product => {
                // Check the entire product content for the search term
                let text = product.textContent.toLowerCase(); 
                if(text.includes(filter)) {
                    product.style.display = ''; // Show the product
                } else {
                    product.style.display = 'none'; // Hide the product
                }
            });
        });
    }

    // -----------------------------------------------------------------
    // 7. Responsive Search + Suggestions/Autocomplete (More Complex)
    // This section uses the sampleProducts data and complex logic.
    // Ensure corresponding HTML elements (mobileSearchToggle, search-field-wrapper, etc.) exist.
    // -----------------------------------------------------------------
    
    /* SAMPLE data — replace with your products array or fetch API */
    const sampleProducts = [
        {title: "Black Baggy Jeans", price: "$78", img:"https://example.com/baggy-jeans.jpeg"},
        {title: "Track Pants", price: "$70", img:"https://example.com/track-pants.jpeg"},
        {title: "Blue Denim Jeans", price: "$78", img:"https://example.com/denim-jeans.jpeg"},
        {title: "Casual T-shirt", price: "$24", img:"https://example.com/casual-tshirt.jpeg"},
    ];
    // Note: Replaced image URLs with placeholders to avoid network errors.

    const mobileToggle = document.getElementById('mobileSearchToggle');
    const searchFieldWrapper = document.querySelector('.search-field-wrapper');
    const input = document.getElementById('searchInput'); // Same element as filter, but used for suggestion logic here
    const suggestions = document.getElementById('searchList');
    const form = document.getElementById('searchForm');

    // Helper to escape HTML to prevent XSS
    function escapeHtml(text){
        return text.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
    }
    
    // Show search suggestions dropdown
    function showSuggestions(items) {
        if (!suggestions) return;
        suggestions.innerHTML = '';
        if (!items.length) { hideSuggestions(); return; }
        
        items.forEach((it, i) => {
            const li = document.createElement('li');
            li.setAttribute('role','option');
            // Using escaped title for safety
            li.innerHTML = `<img src="${it.img}" alt="" /><div><strong style="display:block">${escapeHtml(it.title)}</strong><small style="color:#666">${it.price}</small></div>`;
            
            li.addEventListener('click', () => {
                if (input) input.value = it.title;
                hideSuggestions();
                // Optionally submit the form after selecting a suggestion
                if (form) form.dispatchEvent(new Event('submit')); 
            });
            suggestions.appendChild(li);
        });
        suggestions.classList.add('active'); // Use 'active' class to show list (from the second snippet)
        suggestions.style.display = 'block'; // Fallback display style (from the first snippet)
    }

    // Hide search suggestions dropdown
    function hideSuggestions() {
        if (!suggestions) return;
        suggestions.innerHTML = '';
        suggestions.classList.remove('active');
        suggestions.style.display = 'none';
    }

    // Autocomplete filter logic
    if (input) {
        input.addEventListener('input', function() {
            const q = this.value.trim().toLowerCase();
            // Don't show suggestions if query is empty or too short
            if (!q || q.length < 2) { hideSuggestions(); return; } 
            
            // Filter products and limit to top 6
            const results = sampleProducts.filter(p => p.title.toLowerCase().includes(q)).slice(0,6);
            showSuggestions(results);
        });
    }

    // Mobile search toggle open/close
    if (mobileToggle && searchFieldWrapper) {
        mobileToggle.addEventListener('click', () => {
            searchFieldWrapper.classList.toggle('open');
            if (searchFieldWrapper.classList.contains('open')) {
                if (input) input.focus();
            } else {
                if (input) input.blur();
                hideSuggestions();
            }
        });
    }

    // Submit behavior
    if (form && input) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const q = input.value.trim();
            if (!q) return;
            // Example: Redirect to search results page
            console.log(`Submitting search for: ${q}`);
            // window.location.href = `/search.html?q=${encodeURIComponent(q)}`; 
            
            // Cleanup after submission
            hideSuggestions();
            input.value = '';
            // Close mobile search view if open
            if (searchFieldWrapper) searchFieldWrapper.classList.remove('open');
        });
    }

    // Keyboard navigation logic for suggestions
    let current = -1;
    function setSelected(list, idx) {
        list.forEach((li, i) => {
            li.setAttribute('aria-selected', i === idx ? 'true' : 'false');
            if (i === idx) li.scrollIntoView({block:'nearest'});
        });
    }
    
    if (input) {
        input.addEventListener('keydown', (e) => {
            if (!suggestions) return;
            const items = suggestions.querySelectorAll('li');
            if (!items.length) return;
            
            if (e.key === 'ArrowDown') {
                current = Math.min(current + 1, items.length - 1);
                setSelected(items, current);
                e.preventDefault();
            } else if (e.key === 'ArrowUp') {
                current = Math.max(current - 1, 0);
                setSelected(items, current);
                e.preventDefault();
            } else if (e.key === 'Enter') {
                if (current >= 0 && items[current]) {
                    items[current].click();
                    current = -1;
                    e.preventDefault();
                } else if (form) {
                     // If Enter is pressed without selecting a suggestion, submit the form
                     form.dispatchEvent(new Event('submit'));
                }
            } else if (e.key === 'Escape') {
                hideSuggestions();
                current = -1;
            }
        });
    }
    
    // Global click outside to close suggestions/mobile search
    document.addEventListener('click', (e) => {
        // 1. Close suggestions
        if (suggestions && !suggestions.contains(e.target) && !input.contains(e.target)) {
            hideSuggestions();
            current = -1;
        }

        // 2. Close mobile search overlay
        if (searchFieldWrapper && !searchFieldWrapper.contains(e.target) && !mobileToggle.contains(e.target)) {
            if (searchFieldWrapper.classList.contains('open')) {
                searchFieldWrapper.classList.remove('open');
                hideSuggestions();
            }
        }
    });

});
