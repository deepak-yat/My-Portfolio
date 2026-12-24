
import '../styles/AuthorPortrait.css';

function AuthorPortrait() {
  return (
    <article className="book-page author-portrait-page">
      <div className="author-portrait-topline">
        <span>A PERSONAL PORTFOLIO</span>
        <span>THE AUTHOR</span>
      </div>

      <div className="author-portrait-content">
        <p className="author-portrait-eyebrow">
          THE PERSON BEHIND THE CODE
        </p>

        <div className="author-portrait-frame">
          <div className="author-portrait-inner">
            <img
              src="/images/deepak-portrait.png"
              alt="Portrait of Deepak"
              className="author-portrait-image"
            />
          </div>
        </div>

        <h2 className="author-portrait-name">
          Deepak T D
        </h2>

        <div className="author-portrait-ornament">
          <span />
          <span className="author-portrait-star">✳</span>
          <span />
        </div>

        <p className="author-portrait-caption">
          SOFTWARE ENGINEER · CREATIVE THINKER
        </p>
      </div>

      <div className="author-portrait-bottomline">
        <span>DEEPAK T D</span>
        <span>02</span>
      </div>
    </article>
  );
}

export default AuthorPortrait;
