const ratingSection = document.querySelector('.rating');
const ratingPoint = document.querySelectorAll('.rating__item');
const thanksSection = document.querySelector('.thanks');
const selectedRatingPoint = document.querySelector('.thanks__result-selected');
const submitButton = document.querySelector('.rating__button');

let selectedRating = null;

if (ratingSection && ratingPoint) {
	ratingPoint.forEach(point => {
		selectRatePoint(point);
	});
	submitRatingPoint();
}

function selectRatePoint(point) {
	point.addEventListener('click', () => {
		ratingPoint.forEach(item => {
			item.classList.remove('selected');
			item.setAttribute('aria-checked', 'false');
		});

		point.classList.add('selected');
		point.setAttribute('aria-checked', 'true');

		selectedRating = point.textContent;
	});
}

function submitRatingPoint() {
	submitButton.addEventListener('click', () => {
		updateRatingPoint();
	});
}

function updateRatingPoint(point) {
	if (selectedRating) {
		ratingSection.classList.add('hidden');
		thanksSection.classList.remove('hidden');
		selectedRatingPoint.textContent = selectedRating;
	}
}
