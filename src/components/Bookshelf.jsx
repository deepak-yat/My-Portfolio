import { useEffect, useRef, useState } from 'react';
import Cover from './Cover';
import '../styles/Bookshelf.css';

const FLIGHT_DURATION = 1500;

function Bookshelf({
  targetRect,
  onFlightStart,
  onFlightComplete,
}) {  const triggerRef = useRef(null);
  const timeoutRef = useRef(null);
  const [flight, setFlight] = useState(null);



useEffect(() => {
  return () => window.clearTimeout(timeoutRef.current);
}, []);

  const handleBookSelect = () => {
if (flight || !triggerRef.current || !targetRect) return;
const rect = triggerRef.current.getBoundingClientRect();

const sourceCenterX = rect.left + rect.width / 2;
const sourceCenterY = rect.top + rect.height / 2;

const targetCenterX = targetRect.left + targetRect.width / 2;
const targetCenterY = targetRect.top + targetRect.height / 2;

const targetWidth = targetRect.width;
const targetHeight = targetRect.height;

const uniformScale = Math.min(
  rect.width / targetWidth,
  rect.height / targetHeight
);

setFlight({
  id: Date.now(),

  sourceX: sourceCenterX,
  sourceY: sourceCenterY,

  startX: sourceCenterX - targetCenterX,
  startY: sourceCenterY - targetCenterY,

  startScale: uniformScale,

  bookWidth: targetWidth,
  bookHeight: targetHeight,

  targetX: targetCenterX,
  targetY: targetCenterY,
});

onFlightStart?.();
    // Fallback in case animation events are interrupted.
 timeoutRef.current = window.setTimeout(() => {
  completeFlight();
}, FLIGHT_DURATION + 100);
  };

 const completeFlight = () => {
  window.clearTimeout(timeoutRef.current);

  // Remove the animated book and shelf mask.
  setFlight(null);

  // Tell App.jsx that the book has landed.
  onFlightComplete?.();
};

const finishFlight = (event) => {
  // Ignore animation events bubbling from child elements.
  if (event.target !== event.currentTarget || !flight) return;

  completeFlight();
};

  return (
    <section
      className={`bookshelf-scene ${flight ? 'is-launching' : ''}`}
      aria-label="Deepak's bookshelf"
    >
      <div className="bookshelf-frame">
        <img
          src="/shelf-1.png"
          alt="Vintage hardcover books on a dark wooden shelf"
          className="bookshelf-image"
          draggable="false"
        />

        <div className="bookshelf-vignette" aria-hidden="true" />

        <div className="featured-book-hotspot">
          <button
            ref={triggerRef}
            type="button"
            className="featured-book-trigger"
            aria-label="Pick up Deepak: The Techy Guy"
            disabled={Boolean(flight)}
            onClick={handleBookSelect}
          >
            <span className="book-light-sweep" aria-hidden="true" />
          </button>

          <span className="book-hover-hint" aria-hidden="true">
            <span className="book-hover-hint-title">
              Deepak: The Techy Guy
            </span>
            <span className="book-hover-hint-action">
              Pull me from the shelf ↗
            </span>
          </span>
        </div>

        {flight && (
          <div className="featured-book-mask" aria-hidden="true" />
        )}
      </div>

      {flight && (
        <>
          {/* Darkens the entire landing page while the book moves. */}
          <div className="book-flight-backdrop" aria-hidden="true">

</div>

          {/* Independent 3D book travelling toward the centre. */}
          <div
            key={flight.id}
            className="book-flight-layer"
            style={{
  '--flight-x': `${flight.startX}px`,
  '--flight-y': `${flight.startY}px`,
  '--start-scale': flight.startScale,
  '--flight-duration': `${FLIGHT_DURATION}ms`,
  '--book-width': `${flight.bookWidth}px`,
  '--book-height': `${flight.bookHeight}px`,
  '--target-x': `${flight.targetX}px`,
  '--target-y': `${flight.targetY}px`,
}}
            onAnimationEnd={finishFlight}
            aria-hidden="true"
          >
<div className="book-3d">
  <div className="book-face book-front">
    <Cover variant="front" />
  </div>

  <div className="book-face book-back" />

  <div className="book-face book-spine">
    <span>DEEPAK · THE TECHY GUY</span>
  </div>

  <div className="book-face book-pages" />
  <div className="book-face book-top" />
  <div className="book-face book-bottom" />
</div>
          </div>
        </>
      )}

      <p className="bookshelf-caption">
        Your next read is waiting.
      </p>
    </section>
  );
}

export default Bookshelf;