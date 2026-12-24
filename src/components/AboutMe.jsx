
import { PageHeader, PageFooter } from './PageChrome';

function AboutMe({ variant = 'front' }) {
  
if (variant === 'back') {
  return (
    <article className="book-page shared-page about-page">
      <PageHeader page="05" />

      <main className="about-content">
        <p className="shared-eyebrow">02 · BEYOND THE CODE</p>

        <h2 className="shared-page-title">
          More than just
          <br />
          writing code<span>.</span>
        </h2>

        <p className="about-lead">
          For me, development is about understanding
          problems and turning ideas into something useful.
        </p>

        <div className="about-body">
          <p>
            <strong>Building with purpose.</strong>
            {' '}I enjoy working across the full stack,
            understanding how different technologies connect
            and how individual components come together
            to create a complete application.
          </p>

          <p>
            <strong>Thinking through problems.</strong>
            {' '}I believe good development goes beyond making
            something work. It involves understanding the
            problem, exploring possible solutions and writing
            code that is reliable and maintainable.
          </p>

          <p>
            <strong>Never standing still.</strong>
            {' '}Technology keeps evolving, and so do I.
            I'm continuously strengthening my fundamentals,
            exploring new tools and challenging myself
            through hands-on projects.
          </p>
        </div>

        <div className="about-signature">
          <span>THINK DEEPER.</span>
          <span>BUILD BETTER.</span>
          <span>KEEP GROWING.</span>
        </div>
      </main>

      <PageFooter page="05" />
    </article>
  );
}


if (variant === 'continued') {
  return (
    <article className="book-page shared-page about-page">
      <PageHeader page="06" />

      <main className="about-content">
        <p className="shared-eyebrow">03 · LEARNING BY BUILDING</p>

        <h2 className="shared-page-title">
          Turning ideas
          <br />
          into applications<span>.</span>
        </h2>

        <p className="about-lead">
          Every project has been an opportunity to move
          beyond theory and understand how software works
          in the real world.
        </p>

        <div className="about-body">
          <p>
            Working on full-stack applications has given me
            experience connecting frontend interfaces,
            backend services, APIs and databases into
            complete systems.
          </p>

          <p>
            I've explored application features such as
            authentication, role-based access, order
            management, database relationships and
            location-based delivery workflows.
          </p>

          <p>
            These experiences have helped me understand
            that software development involves much more
            than writing code. It requires patience,
            logical thinking, testing and continuous
            improvement.
          </p>
        </div>

        <div className="about-signature">
          <span>IDEAS INTO CODE.</span>
          <span>LEARNING INTO EXPERIENCE.</span>
        </div>
      </main>

      <PageFooter page="06" />
    </article>
  );
}


  return (
    <article className="book-page shared-page about-page">
      <PageHeader page="04" />

      <main className="about-content">
       <p className="shared-eyebrow">01 · INTRODUCTION</p>

<h2 className="shared-page-title">
  The person
  <br />
  behind the code<span>.</span>
</h2>

<p className="about-lead">
  Hello, I'm Deepak — a Computer Science graduate
  who enjoys turning ideas into practical software.
</p>

<div className="about-body">
  <p>
    I'm interested in full-stack development and enjoy
    exploring how frontend interfaces, backend systems
    and databases work together.
  </p>

  <p>
    Through building projects, I've developed a strong
    interest in problem-solving, learning new technologies
    and creating applications that solve real-world problems.
  </p>
</div>

<div className="about-signature">
  <span>CURIOUS BY NATURE.</span>
  <span>BUILT THROUGH CODE.</span>
</div>
      </main>

      <PageFooter page="04" />
    </article>
  );
}

export default AboutMe;
