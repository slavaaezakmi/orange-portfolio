/**
 * Custom Cursor Module
 * Neobrutalism Portfolio — js/main.js
 * 
 * Плавный оранжевый курсор с инверсией цвета при наведении
 */

(function() {
  'use strict';

  // Проверка: отключаем на тач-устройствах
  const isTouchDevice = () => 
    ('ontouchstart' in window) || 
    (navigator.maxTouchPoints > 0) || 
    (navigator.msMaxTouchPoints > 0);

  if (isTouchDevice()) return;

  // DOM Elements
  const cursor = document.createElement('div');
  cursor.id = 'custom-cursor';
  document.body.appendChild(cursor);

  // Селекторы интерактивных элементов
  const interactiveSelectors = [
    'a', 
    'button', 
    '.btn-brutal', 
    '.btn-contact', 
    '.skill-tile', 
    '.project-card',
    '.nav-link',
    '.logo',
    'input', 
    'textarea',
    '[role="button"]'
  ].join(', ');

  // Текущая позиция курсора (для плавного следования)
  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;

  // Плавное следование через requestAnimationFrame
  function animateCursor() {
    // Линейная интерполяция для плавности (lerp)
    const speed = 0.15; // 0.1 = медленнее, 0.3 = быстрее
    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    
    requestAnimationFrame(animateCursor);
  }

  // Обработчик движения мыши
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Запуск анимации
  animateCursor();

  // Функция добавления/удаления ховер-класса
  function setCursorHover(enter) {
    if (enter) {
      cursor.classList.add('cursor-hover');
    } else {
      cursor.classList.remove('cursor-hover');
    }
  }

  // Навешиваем обработчики на все интерактивные элементы
  function initInteractiveListeners() {
    const interactiveElements = document.querySelectorAll(interactiveSelectors);
    
    interactiveElements.forEach(element => {
      element.addEventListener('mouseenter', () => setCursorHover(true));
      element.addEventListener('mouseleave', () => setCursorHover(false));
    });
  }

  // Инициализация + поддержка динамического контента
  function init() {
    initInteractiveListeners();
    
    // Если контент подгружается динамически (опционально)
    if (typeof MutationObserver !== 'undefined') {
      const observer = new MutationObserver(() => {
        initInteractiveListeners();
      });
      
      observer.observe(document.body, { 
        childList: true, 
        subtree: true 
      });
    }
  }

  // Запуск после загрузки DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Экспортируем функцию для повторной инициализации (если нужно)
  window.reinitCursor = initInteractiveListeners;

})();