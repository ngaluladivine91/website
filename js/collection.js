// === Collection Page JS ===

// Filter buttons
const filterBtns = document.querySelectorAll('.filter-btn');
const productItems = document.querySelectorAll('.product-item[data-category]');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        productItems.forEach(item => {
            if (filter === 'all' || item.dataset.category === filter) {
                item.classList.remove('hidden');
                // Re-trigger animation
                item.style.animation = 'none';
                item.offsetHeight; // force reflow
                item.style.animation = '';
            } else {
                item.classList.add('hidden');
            }
        });
    });
});
