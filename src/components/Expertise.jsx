
import { PageHeader, PageFooter } from './PageChrome';

const frontGroups = [
  {
    number: '01',
    title: 'Programming Languages',
    skills: [
      'Python',
      'JavaScript (ES6+)',
      'Java',
      'C',
      'C#',
      'SQL',
      'Bash',
    ],
  },
  {
    number: '02',
    title: 'Frontend Development',
    skills: [
      'React.js',
      'Blazor',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'Responsive UI Development',
    ],
  },
  {
    number: '03',
    title: 'Backend Development',
    skills: [
      'FastAPI',
      'Django',
      'Node.js',
      'ASP.NET',
      '.NET',
      'RESTful APIs',
      'JWT Authentication',
    ],
  },
  {
    number: '04',
    title: 'Databases & ORM',
    skills: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'SQL Server',
      'SQLite',
      'SQLModel',
      'SQLAlchemy',
      'Entity Framework',
      'Alembic',
      'Database Design',
    ],
  },
];

const backGroups = [
  {
    number: '05',
    title: 'Software Engineering',
    skills: [
      'Object-Oriented Programming (OOP)',
      'Design Patterns',
      'Data Structures & Algorithms',
      'Debugging',
      'Problem-Solving',
      'Unit Testing',
      'Integration Testing',
    ],
  },
  {
    number: '06',
    title: 'Cloud & DevOps',
    skills: [
      'Microsoft Azure (Fundamentals)',
      'Azure DevOps (Fundamentals)',
      'Azure Web Apps',
      'Docker',
      'CI/CD Concepts',
    ],
  },
  {
    number: '07',
    title: 'Testing & Development Tools',
    skills: [
      'Git',
      'GitHub',
      'Postman',
      'VS Code',
      'xUnit',
      'NUnit',
      'Linux (Ubuntu)',
      'Windows',
    ],
  },
];

function SkillGroup({ group }) {
  return (
    <section className="expertise-group" key={group.number}>
      <span className="expertise-number">{group.number}</span>

      <div className="expertise-group-content">
        <h3>{group.title}</h3>

        <div className="expertise-skills">
          {group.skills.map((skill) => (
            <span className="expertise-skill" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Expertise({ variant = 'front' }) {
  const isBack = variant === 'back';
  const groups = isBack ? backGroups : frontGroups;

  return (
    <article className="book-page shared-page expertise-page">
      <PageHeader page={isBack ? '09' : '08'} />

      <main className="expertise-content">
        <p className="shared-eyebrow">
          {isBack ? '02 · ENGINEERING & TOOLS' : '01 · TECHNICAL TOOLKIT'}
        </p>

        <h2 className="shared-page-title">
          {isBack ? (
            <>
              Engineering
              <br />
              &amp; beyond<span>.</span>
            </>
          ) : (
            <>
              My technical
              <br />
              skillset<span>.</span>
            </>
          )}
        </h2>

        <p className="expertise-intro">
          {isBack
            ? 'The engineering principles, platforms and tools that support my development workflow.'
            : 'Technologies and frameworks I use to build, connect and manage software applications.'}
        </p>

        <div className={`expertise-groups ${isBack ? 'expertise-groups-back' : ''}`}>
          {groups.map((group) => (
            <SkillGroup group={group} key={group.number} />
          ))}
        </div>
      </main>

      <PageFooter page={isBack ? '09' : '08'} />
    </article>
  );
}

export default Expertise;
