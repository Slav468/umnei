import './media.scss';

/**
 * Универсальный модуль управления видео
 * Инициализируется для всех блоков с атрибутом data-video-frame
 */

const videoInstances = new Map();

/**
 * Инициализация управления видео для всех блоков с data-video-frame
 */
export function initVideoControls() {
	const videoFrames = document.querySelectorAll('[data-video-frame]');

	if (!videoFrames.length) return;

	videoFrames.forEach((frame, index) => {
		const video = frame.querySelector('video');
		const playButton = frame.querySelector('[data-video-play]');
		if (!video) {
			// Если видео не найдено, добавляем текстовый блок
			const errorBlock = document.createElement('div');
			errorBlock.textContent = 'Видео не найдено';
			errorBlock.style.cssText =
				'padding: 20px; text-align: center; color: #666; font-size: 16px;';
			frame.appendChild(errorBlock);
			return;
		}
		if (videoInstances.has(video)) return;

		const instance = {
			video,
			frame,
			playButton,
			index,
			play: function () {
				return playVideo(this);
			},
			pause: function () {
				return pauseVideo(this);
			},
		};

		// Обработчик начала воспроизведения
		video.addEventListener('play', () => {
			frame.setAttribute('data-video-playing', '');
			frame.removeAttribute('data-video-paused');
		});

		// Обработчик паузы
		video.addEventListener('pause', () => {
			frame.removeAttribute('data-video-playing');
			frame.setAttribute('data-video-paused', '');
		});

		// Клик по кнопке для запуска/остановки видео
		if (playButton) {
			playButton.addEventListener('click', (e) => {
				e.stopPropagation();
				toggleVideo(instance);
			});
		}

		// Клик по фрейму для переключения видео
		frame.addEventListener('click', () => {
			toggleVideo(instance);
		});

		videoInstances.set(video, instance);
	});
}

/**
 * Запуск видео
 */
function playVideo(instance) {
	if (!instance || !instance.video) return;

	// Проверка готовности видео
	if (instance.video.readyState < 2) {
		console.warn('Video not ready to play');
		return;
	}

	return instance.video.play().catch((err) => {
		console.error('Video play failed:', err);
	});
}

/**
 * Пауза видео
 */
function pauseVideo(instance) {
	if (!instance || !instance.video) return;

	instance.video.pause();
}

/**
 * Переключение состояния видео
 */
function toggleVideo(instance) {
	if (!instance || !instance.video) return;

	if (!instance.video.paused) {
		pauseVideo(instance);
	} else {
		playVideo(instance);
	}
}

/**
 * Очистка управления видео для конкретного видео элемента
 * Удаляет экземпляр из Map и listeners (если нужно)
 */
export function removeVideoControls(video) {
	if (!video || !videoInstances.has(video)) return;

	const instance = videoInstances.get(video);
	// Удаляем listeners, если они были добавлены динамически
	// В данном случае listeners добавлены на video и frame, но для простоты удаляем из Map
	videoInstances.delete(video);
}

// Инициализация при загрузке DOM
if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', initVideoControls);
} else {
	initVideoControls();
}
