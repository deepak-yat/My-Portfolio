
import { useEffect, useRef, useState } from 'react';
import { GrabfoldBook } from 'grabfold/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import '../styles/Book.css';
import '../styles/Cover.css';


import Expertise from './Expertise';
import AboutMe from './AboutMe';
import AuthorPortrait from './AuthorPortrait';
import Cover from './Cover';
import Contents from './Contents';
import Introduction from './Introduction';
function Book({ isVisible = false, onCoverReady }) {
    const bookRef = useRef(null);
const [position, setPosition] = useState(-2);
useEffect(() => {
  const wrapper = document.querySelector('.grabfold-wrapper');

  if (!wrapper || !onCoverReady) return;

  const measureCover = () => {
    const cover = wrapper.querySelector(
      '.cover-page:not(.cover-inside):not(.cover-back)'
    );

    if (!cover) return;

    const rect = cover.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    onCoverReady(rect);
  };

  measureCover();

  const observer = new ResizeObserver(measureCover);

  observer.observe(wrapper);

  window.addEventListener('resize', measureCover);

  return () => {
    observer.disconnect();
    window.removeEventListener('resize', measureCover);
  };
}, [onCoverReady]);

const handleBookClick = (event) => {
  if (
    event.target.closest(
      'a, button, input, textarea, select, [data-no-drag]'
    )
  ) {
    return;
  }

  // Open the book when its cover is clicked.
  if (position <= -2) {
    bookRef.current?.next();
    return;
  }

  const bounds = event.currentTarget.getBoundingClientRect();
  const clickX = event.clientX - bounds.left;

  if (clickX >= bounds.width / 2) {
    bookRef.current?.next();
  } else {
    bookRef.current?.prev();
  }
};
  return (
<section
  className={`interactive-book ${
    isVisible ? 'book-is-visible' : 'book-is-hidden'
  }`}
>      <div className="book-caption">
        <span>AN INTERACTIVE PORTFOLIO</span>
        <span>GRAB · FOLD · EXPLORE</span>
      </div>

      <div
  className="book-wrapper grabfold-wrapper"
  onClick={handleBookClick}
>
        <GrabfoldBook
          ref={bookRef}
          sheets={5}
pageRatio={400 / 540}
fit="width"
layout="auto"
covers="hard"
defaultPosition={-2}
          duration={850}
          commitAt={0.4}
          dragThreshold={8}
          shadow={0.55}
          gutter={0.35}
          lift={45}
          thickness={8}
          peek
          flick
          gestures
          keyboard
          label="Deepak's developer portfolio"
          position={position}
          onPositionChange={setPosition}
          renderPage={(page) => {
            console.log('Grabfold page metadata:', page);
if (page.kind === 'cover') {
return (
<div className="grabfold-page-content">
{page.face === 'inside' ? (
<Cover variant="inside" />
) : page.side === 'back' ? (
<Cover variant="back" />
) : (
<Cover variant="front" />
)}
</div>
);
}

// Portrait page
if (page.sheet === 0 && page.kind === 'front') {
  return (
    <div className="grabfold-page-content">
      <AuthorPortrait />
    </div>
  );
}

// Blank back of portrait
if (page.sheet === 0 && page.kind === 'back') {
  return <div className="grabfold-page-content blank-book-page" />;
}

// Table of Contents
if (page.sheet === 1 && page.kind === 'front') {
  return (
    <div className="grabfold-page-content contents-page-shell">
      <Contents />
    </div>
  );
}

// Blank back of Contents
if (page.sheet === 1 && page.kind === 'back') {
  return <div className="grabfold-page-content blank-book-page" />;
}

// About Me
if (page.sheet === 2 && page.kind === 'front') {
  return (
    <div className="grabfold-page-content">
      <AboutMe />
    </div>
  );
}

// Back of About Me
if (page.sheet === 2 && page.kind === 'back') {
  return (
    <div className="grabfold-page-content">
      <AboutMe variant="back" />
    </div>
  );
}
// About Me — additional page
if (page.sheet === 3 && page.kind === 'front') {
  return (
    <div className="grabfold-page-content">
      <AboutMe variant="continued" />
    </div>
  );
}

// Blank reverse of additional About Me page
if (page.sheet === 3 && page.kind === 'back') {
  return (
    <div className="grabfold-page-content blank-book-page" />
  );
}

// Expertise — front
if (page.sheet === 4 && page.kind === 'front') {
  return (
    <div className="grabfold-page-content">
      <Expertise variant="front" />
    </div>
  );
}

if (page.sheet === 4 && page.kind === 'back') {
  return (
    <div className="grabfold-page-content">
      <Expertise variant="back" />
    </div>
  );
}

            return (
              <div className="grabfold-page-content">
                <article className="book-page">
                  <p className="eyebrow">MORE COMING SOON</p>
                  <h2>
                    Every page
                    <br />
                    has a story.
                  </h2>
                </article>
              </div>
            );
          }}
        />
      </div>

      <div className="book-controls">
        <button
          className="page-control"
          onClick={() => bookRef.current?.prev()}
          disabled={position <= -1}
          aria-label="Previous page"
        >
          <ArrowLeft size={17} />
          <span>PREVIOUS</span>
        </button>

        <span className="page-counter" aria-live="polite">
          {String(Math.max(1, position + 2)).padStart(2, '0')}
          <span> / </span>
          04
        </span>

        <button
          className="page-control"
          onClick={() => bookRef.current?.next()}
          aria-label="Next page"
        >
          <span>NEXT</span>
          <ArrowRight size={17} />
        </button>
      </div>
    </section>
  );
}

export default Book;
