/**
 * Glitch Effect Module
 * Neobrutalism Portfolio — js/effects.js
 * 
 * Усиливает CSS-анимацию глитча при наведении на заголовки
 */

(function() {
  'use strict';

  // Проверка: отключаем эффекты на тач-устройствах
  const isTouchDevice = () => 
    ('ontouchstart' in window) || 
    (navigator.maxTouchPoints > 0);

  if (isTouchDevice()) return;

  // Уважение к prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  // Целевые элементы для глитча
  const glitchTargets = document.querySelectorAll('.hero-title, .footer-cta');

  // Добавляем data-атрибут для псевдоэлементов (нужен для CSS)
  glitchTargets.forEach(element => {
    const text = element.textContent.trim();
    element.setAttribute('data-text', text);
  });

  /**
   * Случайное число в диапазоне
   */
  const random = (min, max) => Math.random() * (max - min) + min;

  /**
   * Добавляет случайную задержку анимации для "хаотичности" глитча
   */
  function randomizeGlitch(element) {
    const before = element.style.getPropertyValue('--glitch-delay-before');
    const after = element.style.getPropertyValue('--glitch-delay-after');
    
    element.style.setProperty('--glitch-delay-before', `${random(0, 0.1)}s`);
    element.style.setProperty('--glitch-delay-after', `${random(0, 0.1)}s`);
  }

  /**
   * Обработчик наведения: добавляем класс и рандомизируем
   */
  function handleGlitchEnter(e) {
    const target = e.currentTarget;
    target.classList.add('is-glitching');
    randomizeGlitch(target);
  }

  /**
   * Обработчик ухода: убираем класс
   */
  function handleGlitchLeave(e) {
    e.currentTarget.classList.remove('is-glitching');
  }

  /**
   * Инициализация обработчиков
   */
  function init() {
    glitchTargets.forEach(element => {
      element.addEventListener('mouseenter', handleGlitchEnter);
      element.addEventListener('mouseleave', handleGlitchLeave);
      
      // Также поддерживаем фокус для клавиатурной навигации
      element.addEventListener('focus', handleGlitchEnter);
      element.addEventListener('blur', handleGlitchLeave);
    });
  }

  /**
   * Перезапуск эффектов (для динамического контента)
   */
  function reinit() {
    // Удаляем старые обработчики (клонированием)
    glitchTargets.forEach(element => {
      const newEl = element.cloneNode(true);
      element.parentNode.replaceChild(newEl, element);
    });
    
    // Переинициализируем
    init();
  }

  // Запуск
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Экспорт для внешнего использования
  window.reinitGlitch = reinit;

})();