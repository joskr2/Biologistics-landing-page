/**
 * Shared carousel utility for BioSupport landing page
 * Handles autoplay, touch support, keyboard navigation, and ARIA
 */

export interface CarouselOptions {
  /** Carousel container element ID */
  carouselId: string;
  /** Track element ID (the sliding element) */
  trackId: string;
  /** CSS selector for indicator buttons */
  indicatorSelector: string;
  /** Autoplay interval in milliseconds (0 to disable) */
  autoplayInterval?: number;
  /** Whether to pause autoplay on touch devices */
  pauseOnTouch?: boolean;
  /** Callback when slide changes */
  onSlideChange?: (index: number) => void;
}

export interface CarouselInstance {
  /** Go to a specific slide */
  goToSlide: (index: number) => void;
  /** Go to next slide */
  nextSlide: () => void;
  /** Go to previous slide */
  prevSlide: () => void;
  /** Get current slide index */
  getCurrentIndex: () => number;
  /** Start autoplay */
  startAutoPlay: () => void;
  /** Stop autoplay */
  stopAutoPlay: () => void;
  /** Destroy carousel and cleanup listeners */
  destroy: () => void;
}

/**
 * Initialize a carousel with the given options
 */
export function initCarousel(
  options: CarouselOptions
): CarouselInstance | null {
  const {
    carouselId,
    trackId,
    indicatorSelector,
    autoplayInterval = 5000,
    pauseOnTouch = true,
    onSlideChange,
  } = options;

  const carousel = document.getElementById(carouselId);
  const track = document.getElementById(trackId);
  const indicators =
    document.querySelectorAll<HTMLButtonElement>(indicatorSelector);

  if (!carousel || !track) {
    console.warn(`Carousel elements not found: ${carouselId}, ${trackId}`);
    return null;
  }

  let currentIndex = 0;
  let autoPlayInterval: ReturnType<typeof setInterval> | null = null;
  let isPaused = false;
  let isDestroyed = false;

  const totalSlides = indicators.length;

  // Check if device is touch-based
  const isTouchDevice = () => {
    return globalThis.matchMedia("(pointer: coarse)").matches;
  };

  const updateIndicators = () => {
    indicators.forEach((ind, i) => {
      const isActive = i === currentIndex;
      ind.classList.toggle("active", isActive);
      ind.setAttribute("aria-selected", isActive.toString());
      ind.setAttribute("tabindex", isActive ? "0" : "-1");
    });
  };

  const goToSlide = (index: number) => {
    if (!track || totalSlides === 0 || isDestroyed) return;
    currentIndex = ((index % totalSlides) + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    updateIndicators();
    onSlideChange?.(currentIndex);
  };

  const nextSlide = () => goToSlide(currentIndex + 1);
  const prevSlide = () => goToSlide(currentIndex - 1);

  const startAutoPlay = () => {
    if (isPaused || totalSlides <= 1 || autoplayInterval <= 0 || isDestroyed)
      return;

    // On touch devices, disable or slow down autoplay
    if (pauseOnTouch && isTouchDevice()) {
      return;
    }

    stopAutoPlay();
    autoPlayInterval = setInterval(nextSlide, autoplayInterval);
  };

  const stopAutoPlay = () => {
    if (autoPlayInterval) {
      clearInterval(autoPlayInterval);
      autoPlayInterval = null;
    }
  };

  // Event handlers
  const handleIndicatorClick = (index: number) => () => {
    goToSlide(index);
    stopAutoPlay();
    startAutoPlay();
  };

  const handleMouseEnter = () => {
    isPaused = true;
    stopAutoPlay();
  };

  const handleMouseLeave = () => {
    isPaused = false;
    startAutoPlay();
  };

  // Touch support
  let touchStartX = 0;

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX = e.changedTouches[0].screenX;
    isPaused = true;
    stopAutoPlay();
  };

  const handleTouchEnd = (e: TouchEvent) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }

    isPaused = false;
    startAutoPlay();
  };

  // Keyboard navigation
  const handleKeyDown = (e: KeyboardEvent) => {
    switch (e.key) {
      case "ArrowLeft":
        e.preventDefault();
        prevSlide();
        stopAutoPlay();
        startAutoPlay();
        // Focus the new active indicator
        indicators[currentIndex]?.focus();
        break;
      case "ArrowRight":
        e.preventDefault();
        nextSlide();
        stopAutoPlay();
        startAutoPlay();
        indicators[currentIndex]?.focus();
        break;
      case "Home":
        e.preventDefault();
        goToSlide(0);
        indicators[0]?.focus();
        break;
      case "End":
        e.preventDefault();
        goToSlide(totalSlides - 1);
        indicators[totalSlides - 1]?.focus();
        break;
    }
  };

  // Focus handler for pausing autoplay
  const handleFocus = () => {
    isPaused = true;
    stopAutoPlay();
  };

  const handleBlur = (e: FocusEvent) => {
    // Only resume if focus leaves the carousel entirely
    if (!carousel.contains(e.relatedTarget as Node)) {
      isPaused = false;
      startAutoPlay();
    }
  };

  // Initialize ARIA attributes
  const initAria = () => {
    // Set up indicators as tabs
    indicators.forEach((ind, i) => {
      ind.setAttribute("role", "tab");
      ind.setAttribute("aria-selected", i === 0 ? "true" : "false");
      ind.setAttribute("tabindex", i === 0 ? "0" : "-1");
    });

    // Set container role
    const indicatorContainer = indicators[0]?.parentElement;
    if (indicatorContainer) {
      indicatorContainer.setAttribute("role", "tablist");
      indicatorContainer.setAttribute(
        "aria-label",
        "Navegación de diapositivas"
      );
    }
  };

  // Attach event listeners
  const attachListeners = () => {
    // Indicator clicks
    indicators.forEach((indicator, index) => {
      indicator.addEventListener("click", handleIndicatorClick(index));
    });

    // Pause on hover
    carousel.addEventListener("mouseenter", handleMouseEnter);
    carousel.addEventListener("mouseleave", handleMouseLeave);

    // Touch support
    carousel.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    carousel.addEventListener("touchend", handleTouchEnd, { passive: true });

    // Keyboard navigation
    carousel.addEventListener("keydown", handleKeyDown);

    // Focus management
    carousel.addEventListener("focusin", handleFocus);
    carousel.addEventListener("focusout", handleBlur);
  };

  // Cleanup function
  const destroy = () => {
    isDestroyed = true;
    stopAutoPlay();

    indicators.forEach((indicator, index) => {
      indicator.removeEventListener("click", handleIndicatorClick(index));
    });

    carousel.removeEventListener("mouseenter", handleMouseEnter);
    carousel.removeEventListener("mouseleave", handleMouseLeave);
    carousel.removeEventListener("touchstart", handleTouchStart);
    carousel.removeEventListener("touchend", handleTouchEnd);
    carousel.removeEventListener("keydown", handleKeyDown);
    carousel.removeEventListener("focusin", handleFocus);
    carousel.removeEventListener("focusout", handleBlur);
  };

  // Initialize
  initAria();
  attachListeners();
  updateIndicators();
  startAutoPlay();

  return {
    goToSlide,
    nextSlide,
    prevSlide,
    getCurrentIndex: () => currentIndex,
    startAutoPlay,
    stopAutoPlay,
    destroy,
  };
}

/**
 * Utility to initialize multiple carousels on page load
 */
export function initCarouselsOnReady(carousels: CarouselOptions[]): void {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      carousels.forEach(initCarousel);
    });
  } else {
    carousels.forEach(initCarousel);
  }
}
