import { bodyLockToggle, bodyLock } from '@js/common/functions.js';
import './catalog.scss';

function initCatalogMenu() {
	const megaMenu = document.querySelector('[data-catalog-menu]');
	if (!megaMenu) return;

	const menuButtons = document.querySelectorAll('[data-catalog-menu-button]');
	const closeButton = megaMenu.querySelector('[data-catalog-menu-close]');
	const overlay = megaMenu.querySelector('[data-catalog-menu-overlay]');
	const backButton = megaMenu.querySelector('[data-catalog-menu-back]');
	const categoryPanels = megaMenu.querySelectorAll('[data-catalog-menu-panel]');

	const activeClass = 'catalog-menu_active';
	const itemActiveClass = 'catalog-menu__item_active';
	const panelActiveClass = 'catalog-menu__panel_active';

	const setToggleButtonsState = (isActive) => {
		menuButtons.forEach((button) => {
			button.classList.toggle('active', isActive);
		});
	};

	const setActivePanel = (category) => {
		categoryPanels.forEach((panel) => {
			panel.classList.toggle(
				panelActiveClass,
				panel.dataset.category === category,
			);
		});
	};

	const activateCategory = (category) => {
		megaMenu
			.querySelectorAll(`.${itemActiveClass}`)
			.forEach((item) => item.classList.remove(itemActiveClass));
		const item = megaMenu.querySelector(
			`.catalog-menu__item[data-category="${category}"]`,
		);
		item?.classList.add(itemActiveClass);
		setActivePanel(category);
	};

	const resetMenu = () => {
		megaMenu
			.querySelectorAll(`.${itemActiveClass}`)
			.forEach((item) => item.classList.remove(itemActiveClass));
		setActivePanel(categoryPanels[0]?.dataset.category || '');
	};

	const openMenu = () => {
		if (megaMenu.classList.contains(activeClass)) return;
		bodyLock();
		megaMenu.classList.add(activeClass);
		setToggleButtonsState(true);
	};

	const closeMenu = () => {
		if (!megaMenu.classList.contains(activeClass)) return;
		bodyLockToggle();
		megaMenu.classList.remove(activeClass);
		setToggleButtonsState(false);
		resetMenu();
	};

	const categoryItems = megaMenu.querySelectorAll('.catalog-menu__item');
	categoryItems.forEach((item) => {
		item.addEventListener('click', (event) => {
			event.preventDefault();
			activateCategory(item.dataset.category);
		});
	});

	menuButtons.forEach((button) => {
		button.addEventListener('click', (event) => {
			event.preventDefault();
			openMenu();
		});
	});

	closeButton?.addEventListener('click', (event) => {
		event.preventDefault();
		closeMenu();
	});

	overlay?.addEventListener('click', closeMenu);
	backButton?.addEventListener('click', (event) => {
		event.preventDefault();
		closeMenu();
	});

	const supportsHover = window.matchMedia(
		'(any-hover: hover) and (pointer: fine)',
	).matches;
	if (supportsHover) {
		megaMenu.querySelectorAll('.catalog-menu__item').forEach((item) => {
			item.addEventListener('mouseenter', () => {
				item.classList.add(itemActiveClass);
			});

			item.addEventListener('mouseleave', () => {
				item.classList.remove(itemActiveClass);
			});
		});
	}
}

// if (document.readyState === 'loading') {
// 	document.addEventListener('DOMContentLoaded', initCatalogMenu);
// } else {
// 	initCatalogMenu();
// }
