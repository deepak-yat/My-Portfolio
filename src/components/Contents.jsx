
function Contents() {
  const sections = [
    { number: '01', title: 'About Me', detail: 'THE PERSON BEHIND THE CODE' },
    { number: '02', title: 'Expertise', detail: 'TOOLS & TECHNOLOGIES' },
    { number: '03', title: 'Experience', detail: 'MY PROFESSIONAL JOURNEY' },
{
  number: '04',
  title: 'Education',
  detail: 'MY ACADEMIC BACKGROUND',
},
{
  number: '05',
  title: 'Projects',
  detail: 'A COLLECTION OF MY WORK',
},
    { number: '06', title: 'Get in Touch', detail: "LET'S CONNECT" },
  ];

  return (
    <article className="book-page content-page">
      <header className="contents-topline">
        <span>DEEPAK T D</span>
        <span>PORTFOLIO · 03</span>
      </header>

      <section className="contents-heading">
        <p className="eyebrow">A GUIDE TO THIS BOOK</p>
        <h2>Contents<span>.</span></h2>
        <p className="contents-description">
          An overview of my journey, skills and work.
        </p>
      </section>

      <nav className="contents-list" aria-label="Table of contents">
        {sections.map((section) => (
          <div className="contents-item" key={section.number}>
            <span className="contents-number">{section.number}</span>

            <div className="contents-info">
              <h3>{section.title}</h3>
              <p>{section.detail}</p>
            </div>

            <span className="contents-arrow" aria-hidden="true">↗</span>
          </div>
        ))}
      </nav>

      <footer className="contents-footer">
        <span>DESIGNED & DEVELOPED BY DEEPAK</span>
        <span>03</span>
      </footer>
    </article>
  );
}

export default Contents;
