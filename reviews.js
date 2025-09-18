// Array to store reviews for VeloRent
let reviews = [
    { name: 'Ravi Sharma', review: 'Great bike, easy to rent. Highly recommended!', rating: 5, date: new Date() },
    { name: 'Priya Verma', review: 'The rental process was smooth, and the bike was in excellent condition.', rating: 4, date: new Date() },
    { name: 'Suresh Kulkarni', review: 'Affordable prices and prompt delivery service.', rating: 5, date: new Date() },
    { name: 'Ananya Patel', review: 'Had a great experience! The bikes are well-maintained.', rating: 5, date: new Date() }
];

// Render reviews
function renderReviews(reviewsToShow) {
    const reviewList = document.getElementById('review-list');
    reviewList.innerHTML = '';

    reviewsToShow.forEach(review => {
        const reviewDiv = document.createElement('div');
        reviewDiv.classList.add('review');
        reviewDiv.innerHTML = `
            <div class="review-header">
                <span class="review-name">${review.name}</span>
                <span class="review-rating">${'⭐'.repeat(review.rating)}</span>
            </div>
            <p>${review.review}</p>
        `;
        reviewList.appendChild(reviewDiv);
    });
}

// Submit a review
document.getElementById('reviewForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const reviewText = document.getElementById('reviewText').value;

    // Get selected rating
    const selectedStars = document.querySelectorAll('.star-rating .selected');
    const rating = selectedStars.length; // Count selected stars

    // Create a new review object
    const newReview = {
        name: name,
        review: reviewText,
        rating: rating,
        date: new Date()
    };

    // Add to reviews array and re-render
    reviews.push(newReview);
    renderReviews(reviews.slice(-5)); // Show only latest 5 reviews

    // Reset form
    document.getElementById('reviewForm').reset();
    document.querySelectorAll('.star-rating .star').forEach(star => star.classList.remove('selected'));
});

// Handle star rating selection
const stars = document.querySelectorAll('.star-rating .star');
stars.forEach(star => {
    star.addEventListener('click', function () {
        const rating = parseInt(this.getAttribute('data-value'));
        stars.forEach(s => s.classList.remove('selected'));
        for (let i = 0; i < rating; i++) {
            stars[i].classList.add('selected');
        }
    });
});

// Open all reviews slider
function openReviewsSlide() {
    const slide = document.getElementById('reviewsSlide');
    slide.style.bottom = '0';
    const allReviewsList = document.getElementById('all-reviews-list');
    allReviewsList.innerHTML = '';
    reviews.forEach(review => {
        const reviewDiv = document.createElement('div');
        reviewDiv.classList.add('review');
        reviewDiv.innerHTML = `
            <div class="review-header">
                <span class="review-name">${review.name}</span>
                <span class="review-rating">${'⭐'.repeat(review.rating)}</span>
            </div>
            <p>${review.review}</p>
        `;
        allReviewsList.appendChild(reviewDiv);
    });
}

// Close all reviews slider
function closeReviewsSlide() {
    document.getElementById('reviewsSlide').style.bottom = '-100%';
}

// Render initial reviews
renderReviews(reviews.slice(-5));
