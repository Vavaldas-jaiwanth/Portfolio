import heroData from '../content/hero.json';
import metricsData from '../content/metrics.json';
import strengthsData from '../content/strengths.json';
import projectsData from '../content/projects.json';
import experienceData from '../content/experience.json';
import stackData from '../content/stack.json';
import educationData from '../content/education.json';
import contactData from '../content/contact.json';

const MainContainer = () => {
  return (
    <main className="flex-1 overflow-y-auto bg-gray-900">
      <div className="max-w-6xl mx-auto px-8">
        
        <section id="home" className="min-h-screen flex items-center justify-center border-b border-gray-800/50">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-600">{heroData.name}</h2>
            <p className="text-gray-500 mt-4 font-mono text-sm">{heroData.role}</p>
          </div>
        </section>

        <section id="metrics" className="min-h-screen flex items-center justify-center border-b border-gray-800/50">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-600">Metrics</h2>
            <div className="text-gray-500 mt-4 font-mono text-sm flex flex-col gap-2">
              <p>{metricsData.primary.label}: {metricsData.primary.value}</p>
              {metricsData.secondary.map((metric, index) => (
                <p key={index}>{metric.label}: {metric.value}</p>
              ))}
            </div>
          </div>
        </section>

        <section id="strengths" className="min-h-screen flex items-center justify-center border-b border-gray-800/50">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-600">Strengths</h2>
            <div className="text-gray-500 mt-4 font-mono text-sm flex flex-col gap-4">
              {strengthsData.map((strength, index) => (
                <div key={index}>
                  <strong>{strength.title}</strong>
                  <p>{strength.points.join(', ')}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="min-h-screen flex items-center justify-center border-b border-gray-800/50">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-600">Projects</h2>
            <div className="text-gray-500 mt-4 font-mono text-sm flex flex-col gap-4">
              {projectsData.map((project, index) => (
                <div key={index}>
                  <strong>{project.name}</strong> - {project.impact}
                  <p>{project.tech.join(', ')}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="min-h-screen flex items-center justify-center border-b border-gray-800/50">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-600">Experience</h2>
            <div className="text-gray-500 mt-4 font-mono text-sm flex flex-col gap-4">
              {experienceData.map((exp, index) => (
                <div key={index}>
                  <strong>{exp.role} @ {exp.company}</strong>
                  <p>{exp.duration}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="stack" className="min-h-screen flex items-center justify-center border-b border-gray-800/50">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-600">Tech Stack</h2>
            <div className="text-gray-500 mt-4 font-mono text-sm flex flex-col gap-2">
              {Object.entries(stackData).map(([category, techs]) => (
                <p key={category} className="capitalize">
                  <strong>{category}:</strong> {techs.join(', ')}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="min-h-screen flex items-center justify-center border-b border-gray-800/50">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-600">Education</h2>
            <div className="text-gray-500 mt-4 font-mono text-sm">
              <p><strong>{educationData.degree}</strong></p>
              <p>{educationData.college} - CGPA: {educationData.cgpa}</p>
            </div>
          </div>
        </section>

        <section id="contact" className="min-h-screen flex items-center justify-center border-b border-gray-800/50 last:border-b-0">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-600">Contact</h2>
            <div className="text-gray-500 mt-4 font-mono text-sm">
              <p>{contactData.email}</p>
              <p>{contactData.phone}</p>
              <p>{contactData.message}</p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
};

export default MainContainer;
