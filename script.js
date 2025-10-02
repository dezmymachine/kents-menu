document.addEventListener('DOMContentLoaded', function() {
	const lightbox = document.getElementById('lightbox');
	const lightboxImg = document.getElementById('lightbox-img');
	const closeBtn = document.querySelector('.close');
	const images = document.querySelectorAll('.zoomable');

	// Open lightbox when image is clicked
	images.forEach(image => {
		image.addEventListener('click', function() {
			lightbox.style.display = 'block';
			lightboxImg.src = this.src;
			lightboxImg.alt = this.alt;
			document.body.style.overflow = 'hidden'; // Prevent scrolling
		});
	});

	// Close lightbox when close button is clicked
	closeBtn.addEventListener('click', function() {
		lightbox.style.display = 'none';
		document.body.style.overflow = 'auto'; // Enable scrolling
	});

	// Close lightbox when clicking outside the image
	lightbox.addEventListener('click', function(event) {
		if (event.target === lightbox) {
			lightbox.style.display = 'none';
			document.body.style.overflow = 'auto';
		}
	});

	// Close lightbox with Escape key
	document.addEventListener('keydown', function(event) {
		if (event.key === 'Escape' && lightbox.style.display === 'block') {
			lightbox.style.display = 'none';
			document.body.style.overflow = 'auto';
		}
	});
});
