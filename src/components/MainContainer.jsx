const MainContainer = () => {
  const sections = [
    { id: 'home', title: 'Hero Section' },
    { id: 'metrics', title: 'Metrics Section' },
    { id: 'strengths', title: 'Core Strengths Section' },
    { id: 'projects', title: 'Projects Section' },
    { id: 'experience', title: 'Experience Section' },
    { id: 'stack', title: 'Tech Stack Section' },
    { id: 'education', title: 'Education Section' },
    { id: 'contact', title: 'Contact Section' },
  ];

  return (
    <main className="flex-1 overflow-y-auto bg-gray-900">
      <div className="max-w-6xl mx-auto px-8">
        {sections.map((section) => (
          <section 
            key={section.id} 
            id={section.id} 
            className="min-h-screen flex items-center justify-center border-b border-gray-800/50 last:border-b-0"
          >
            <div className="text-center">
              <h2 className="text-4xl font-bold text-gray-600">{section.title}</h2>
              <p className="text-gray-500 mt-4 font-mono text-sm">#{section.id}</p>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
};

export default MainContainer;
