import { slideUp, slideDown, FLS } from '@js/common/functions.js';

import './drop.scss';

/*
Документація:
Сніппет (HTML): drop
*/

class DropConstructor {
	constructor(props, data = null) {
		let defaultConfig = {
			init: true,
			speed: 150,
		};
		this.config = Object.assign(defaultConfig, props);
		this.dropClasses = {
			classDropOpen: '--drop-open',
		};
		this._this = this;

		if (this.config.init) {
			const dropItems = data
				? document.querySelectorAll(data)
				: document.querySelectorAll('[data-fls-drop]');
			if (dropItems.length) {
				this.dropsInit(dropItems);
				FLS(`_FLS_DROP_START`, dropItems.length);
			} else {
				FLS('_FLS_DROP_SLEEP');
			}
		}
	}

	// Ініціалізація всіх dropів
	dropsInit(dropItems) {
		dropItems.forEach((dropItem, index) => {
			const dropButton = dropItem.querySelector('.drop__button');
			const dropBody = dropItem.querySelector('.drop__body');

			if (dropButton && dropBody) {
				// Обробник кліку на кнопку
				dropButton.addEventListener('click', (e) => {
					e.preventDefault();
					this.toggleDrop(dropItem, dropBody);
				});

				// Обробник зміни чекбоксів
				const checkboxes = dropBody.querySelectorAll('.checkbox__input');
				checkboxes.forEach((checkbox) => {
					checkbox.addEventListener('change', (e) => {
						this.handleCheckboxChange(e.target, dropItem);
					});
				});

				// Закриття при кліку поза межами
				document.addEventListener('click', (e) => {
					if (!dropItem.contains(e.target)) {
						this.closeDrop(dropItem, dropBody);
					}
				});
			}
		});
	}

	// Відкриття/закриття дропа
	toggleDrop(dropItem, dropBody) {
		if (dropItem.classList.contains(this.dropClasses.classDropOpen)) {
			this.closeDrop(dropItem, dropBody);
		} else {
			this.openDrop(dropItem, dropBody);
		}
	}

	// Відкриття дропа
	openDrop(dropItem, dropBody) {
		dropItem.classList.add(this.dropClasses.classDropOpen);
		slideDown(dropBody, this.config.speed);
	}

	// Закриття дропа
	closeDrop(dropItem, dropBody) {
		dropItem.classList.remove(this.dropClasses.classDropOpen);
		slideUp(dropBody, this.config.speed);
	}

	// Обробник зміни чекбоксів
	handleCheckboxChange(checkbox, dropItem) {
		const checkboxText = checkbox
			.closest('.checkbox')
			.querySelector('.checkbox__text')
			.textContent.trim();
		const checkboxValue = checkbox.value;

		if (checkbox.checked) {
			// Додаємо chip
			this.addChipToSlider(checkboxText, checkboxValue);
		} else {
			// Видаляємо chip
			this.removeChipFromSlider(checkboxValue);
		}
	}

	// Додавання chip'а в слайдер
	addChipToSlider(text, value) {
		const sliderWrapper = document.querySelector(
			'.search-chips .swiper-wrapper',
		);
		if (!sliderWrapper) return;

		// Перевіряємо, чи chip вже існує
		const existingChip = sliderWrapper.querySelector(
			`[data-chip-value="${value}"]`,
		);
		if (existingChip) return;

		// Створюємо новий chip
		const chipSlide = document.createElement('div');
		chipSlide.className = 'swiper-slide';
		chipSlide.innerHTML = `
			<div class="search-chips__item" data-chip-value="${value}">
				<div class="search-chips__title">
					${text} (<span>26 программ</span>)
				</div>
				<button type="button" class="icon search-chips__close" data-chip-close="${value}">
					<svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M12.75 0.75L0.75 12.75M0.75 0.75L12.75 12.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
					</svg>
				</button>
			</div>
		`;

		sliderWrapper.appendChild(chipSlide);

		// Оновлюємо слайдер
		this.updateSlider();
	}

	// Видалення chip'а зі слайдера
	removeChipFromSlider(value) {
		const chipToRemove = document.querySelector(`[data-chip-value="${value}"]`);
		if (chipToRemove) {
			const slideToRemove = chipToRemove.closest('.swiper-slide');
			slideToRemove.remove();
			// Оновлюємо слайдер
			this.updateSlider();
		}
	}

	// Оновлення слайдера після змін
	updateSlider() {
		// Якщо є Swiper інстанс, оновлюємо його
		if (window.sliderChipsInstance) {
			window.sliderChipsInstance.update();
		}
	}
}

// Експорт для використання у проекті
export default DropConstructor;

// Ініціалізація при завантаженні модуля (якщо потрібна автоініціалізація)
if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', () => {
		new DropConstructor();
	});
} else {
	new DropConstructor();
}
