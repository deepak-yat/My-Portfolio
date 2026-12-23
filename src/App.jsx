
import { useCallback, useState, useEffect } from 'react';
import Book from './components/Book';
import Bookshelf from './components/Bookshelf';
import './App.css';

function App() {
  const [phase, setPhase] = useState('shelf');
  const [targetRect, setTargetRect] = useState(null);

  const handleBookReady = useCallback((rect) => {
    if (!rect) return;

    setTargetRect({
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    });
  }, []);

  const handleFlightStart = () => {
    setPhase('flying');
  };

  const handleFlightComplete = () => {
    setPhase('landed');
  };

  const handleBackToShelf = () => {
    setPhase('shelf');
  };
useEffect(() => {
  document.documentElement.classList.toggle(
    'golden-dissolve',
    phase !== 'shelf'
  );

  return () => {
    document.documentElement.classList.remove('golden-dissolve');
  };
}, [phase]);
  return (
    <main
      className={`portfolio ${
        phase === 'landed' ? 'has-book-arrived' : ''
      }`}
    >
      <header className="portfolio-header">
        <a className="brand" href="#home">
          DEEPAK T D
          <span>PERSONAL PORTFOLIO · 2026</span>
        </a>

        <div className="header-note">
          AN INTERACTIVE PORTFOLIO
          <span>DESIGNED AS A BOOK</span>
        </div>
      </header>

      <section className="opening-stage" id="home">
        <div
          className="opening-layout"
          aria-hidden={phase !== 'shelf'}
          inert={phase !== 'shelf'}
        >
          <section className="opening-intro">
            <span className="intro-eyebrow">
              A LITTLE INTRODUCTION
            </span>

            <h1>
              Good to see you<span className="intro-period">.</span>
              <br />
              I'm <span className="intro-name">Deepak.</span>
            </h1>

            <p className="intro-description">
              A passionate software engineer who loves turning
              ideas into meaningful digital experiences.
            </p>

            <div className="intro-invitation">
              <span className="invitation-line" />
              <p>
                Wanna know more about me?
                <br />
                Grab that book over there named
                <br />
                <strong>“Deepak: The Techy Guy.”</strong>
              </p>
              <span className="invitation-arrow" aria-hidden="true">
                ↗
              </span>
            </div>

            <p className="intro-footnote">
              NO BORING BIOS. JUST MY STORY, ONE PAGE AT A TIME.
            </p>
          </section>

          <Bookshelf
            targetRect={targetRect}
            onFlightStart={handleFlightStart}
            onFlightComplete={handleFlightComplete}
          />
        </div>

        <div
          className={`book-arrival ${
            phase === 'landed' ? 'is-visible' : ''
          }`}
          aria-hidden={phase !== 'landed'}
          inert={phase !== 'landed'}
        >
          <button
            type="button"
            className="back-to-shelf"
            onClick={handleBackToShelf}
            tabIndex={phase === 'landed' ? 0 : -1}
          >
            <span aria-hidden="true">←</span>
            Back to the shelf
          </button>

          <Book
            isVisible={phase === 'landed'}
            onCoverReady={handleBookReady}
          />
        </div>
      </section>

      <footer className="portfolio-footer">
        <span>INDEPENDENT DEVELOPER PORTFOLIO</span>
        <span>KOCHI, INDIA</span>
      </footer>
    </main>
  );
}

export default App;
