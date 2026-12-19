import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

// Стилі Swiper

import './slider.scss';
// Повний набір стилів з node_modules
// import 'swiper/css/bundle';

function initSliders() {
	// Ініціалізація звичайних слайдерів
	if (
		document.querySelector('[data-fls-slider]:not([data-fls-slider="chips"])')
	) {
		new Swiper('[data-fls-slider]:not([data-fls-slider="chips"])', {
			modules: [Navigation, Pagination],
			observer: true,
			observeParents: true,
			slidesPerView: 'auto',
			spaceBetween: 20,
			initialSlide: 0,
			speed: 800,
			simulateTouch: true,
			loop: false,
			preloadImages: false,
			lazy: true,

			// Пагінація
			pagination: {
				el: '.swiper-pagination',
				clickable: true,
			},

			// Кнопки "вліво/вправо"
			navigation: {
				prevEl: '.swiper-button-prev',
				nextEl: '.swiper-button-next',
			},

			on: {},
		});
	}

	// Ініціалізація слайдера для chips
	if (document.querySelector('[data-fls-slider="chips"]')) {
		window.sliderChipsInstance = new Swiper('[data-fls-slider="chips"]', {
			modules: [Navigation, Pagination],
			observer: true,
			observeParents: true,
			slidesPerView: 'auto',
			spaceBetween: 12,
			initialSlide: 0,
			speed: 800,
			simulateTouch: true,
			loop: false,
			preloadImages: false,
			lazy: true,

			// Пагінація
			pagination: {
				el: '.swiper-pagination',
				clickable: true,
			},

			// Кнопки "вліво/вправо"
			navigation: {
				prevEl: '.swiper-button-prev',
				nextEl: '.swiper-button-next',
			},

			on: {},
		});

		// Додаємо обробник для кнопок закриття chip'ів
		initChipCloseHandlers();
	}
}

// Функція ініціалізації обробників закриття chip'ів
function initChipCloseHandlers() {
	document.addEventListener('click', (e) => {
		if (e.target.closest('.search-chips__close')) {
			const closeButton = e.target.closest('.search-chips__close');
			const chipValue = closeButton.getAttribute('data-chip-close');

			if (chipValue) {
				// Видаляємо chip
				const chipItem = closeButton.closest('.search-chips__item');
				const slideToRemove = chipItem.closest('.swiper-slide');
				slideToRemove.remove();

				// Знімаємо позначку з чекбокса
				const checkbox = document.querySelector(
					`.drop__body .checkbox__input[value="${chipValue}"]`,
				);
				if (checkbox) {
					checkbox.checked = false;
				}

				// Оновлюємо слайдер
				if (window.sliderChipsInstance) {
					window.sliderChipsInstance.update();
				}
			}
		}
	});
}
document.querySelector('[data-fls-slider]')
	? window.addEventListener('load', initSliders)
	: null;
