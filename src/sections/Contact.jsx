import contactData from '../content/contact.json';

const Contact = () => {
  return (
    <section id="contact" className="flex flex-col gap-8 py-24 pb-32">
      <div className="flex items-center gap-4 mb-4 w-full">
        <h2 className="text-3xl font-bold text-gray-100 tracking-tight">Contact.</h2>
        <div className="h-[1px] bg-gray-700 flex-1"></div>
      </div>
      
      <div className="border border-gray-700 bg-[#0d1117] p-12 flex flex-col gap-8 items-center justify-center text-center rounded-xl max-w-4xl mx-auto w-full">
        
        {/* 1. Headline */}
        <h3 className="text-3xl md:text-4xl font-bold text-gray-100 mb-2">
          {contactData.headline}
        </h3>
        
        {/* 2. Support Text */}
        <p className="text-gray-400 max-w-md mx-auto text-base">
          {contactData.supportText}
        </p>
        
        {/* 4. Primary Action CTA */}
        <a 
          href={`mailto:${contactData.email}`} 
          className="mt-4 border border-green-500 bg-green-500/10 hover:bg-green-500/20 text-green-400 font-bold py-3 px-8 rounded transition-colors"
        >
          {contactData.ctaText}
        </a>

        {/* 3. Contact Methods */}
        <div className="flex flex-wrap justify-center gap-6 text-gray-300 mt-6 pt-8 border-t border-gray-800/50 w-full max-w-md">
          <a href={`mailto:${contactData.email}`} className="font-mono text-sm hover:text-green-400 transition-colors underline underline-offset-4">
            Email
          </a>
          {contactData.phone && (
            <a href={`tel:${contactData.phone.replace(/[^0-9+]/g, '')}`} className="font-mono text-sm hover:text-green-400 transition-colors underline underline-offset-4">
              Phone
            </a>
          )}
          {contactData.github && (
            <a href={contactData.github} target="_blank" rel="noreferrer" className="font-mono text-sm hover:text-green-400 transition-colors underline underline-offset-4">
              GitHub
            </a>
          )}
          {contactData.linkedin && (
            <a href={contactData.linkedin} target="_blank" rel="noreferrer" className="font-mono text-sm hover:text-green-400 transition-colors underline underline-offset-4">
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
