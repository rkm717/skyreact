import { useCallback, useEffect, useRef, useState } from 'react';
import { useSite } from '../../cms/SiteContext.jsx';

const INTERVAL_MS = 4500;

function PinIcon() {
  return (
    <svg className="city-pin" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}

export default function CitySlider() {
  const citySlides = useSite().home.citySlides || [];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(null);
  const count = citySlides.length;

  const goTo = useCallback((next) => setIndex((next + count) % count), [count]);

  // Autoplay; restarts whenever the slide changes so a manual pick gets a full interval.
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduceMotion) return undefined;
    const timer = setTimeout(() => goTo(index + 1), INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [index, paused, goTo]);

  const onTouchStart = (event) => {
    setPaused(true);
    touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  };
  const onTouchEnd = (event) => {
    const start = touchStart.current;
    if (start) {
      const dx = start.x - event.changedTouches[0].clientX;
      const dy = start.y - event.changedTouches[0].clientY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) goTo(index + (dx > 0 ? 1 : -1));
    }
    touchStart.current = null;
    setPaused(false);
  };

  return (
    <div
      className="about-city-slider-container"
      role="region"
      aria-roledescription="carousel"
      aria-label="SkyView locations: Charlotte, Charleston, Chicago, and beyond"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="about-city-slider-track">
        {citySlides.map((slide, i) => (
          <div
            key={slide.id}
            className={`about-city-slide${i === index ? ' is-active' : ''}`}
            data-city={slide.id}
            aria-hidden={i !== index}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>

      <nav className="about-city-nav" aria-label="Select location">
        {citySlides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={`about-city-nav-item${i === index ? ' is-active' : ''}`}
            aria-label={`Show ${slide.name} location`}
            aria-pressed={i === index}
            onClick={() => goTo(i)}
          >
            <PinIcon />
            <span>{slide.name}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
