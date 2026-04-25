import contactData from '../content/contact.json';

const Contact = () => {
  return (
    <section id="contact" className="flex flex-col gap-8 scroll-mt-24 pb-24">
      <div className="flex items-center gap-4">
        <h2 className="font-h2 text-[24px] font-semibold text-on-surface border-l-[3px] border-primary pl-[10px]">Contact.</h2>
        <div className="h-[1px] bg-outline-variant flex-1"></div>
      </div>
      
      <div className="border border-outline-variant bg-surface-container p-12 flex flex-col gap-8 items-center justify-center text-center rounded-xl">
        
        <div>
          <h3 className="font-h1 text-3xl text-on-surface mb-4">
            {contactData.headline}
          </h3>
          
          <p className="font-body-main text-outline mb-8 max-w-md mx-auto">
            {contactData.supportText}
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6 font-body-main text-on-surface mb-8">
            <div className="flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-primary">email</span>
              <span>{contactData.email}</span>
            </div>
            {contactData.phone && (
              <div className="flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-primary">phone</span>
                <span>{contactData.phone}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-4">
          {contactData.linkedin && (
            <a href={contactData.linkedin} target="_blank" rel="noreferrer" className="border border-outline-variant bg-[#0d1117] p-4 rounded-full hover:border-primary hover:bg-[#111827] transition-all flex items-center justify-center group w-14 h-14 hover:scale-[1.02] active:scale-[0.98]">
              <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">link</span>
            </a>
          )}
          {contactData.github && (
            <a href={contactData.github} target="_blank" rel="noreferrer" className="border border-outline-variant bg-[#0d1117] p-4 rounded-full hover:border-primary hover:bg-[#111827] transition-all flex items-center justify-center group w-14 h-14 hover:scale-[1.02] active:scale-[0.98]">
              <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">code</span>
            </a>
          )}
        </div>

        <div className="mt-8 pt-8 border-t border-outline-variant w-full max-w-md">
          <p className="font-code-block text-xs text-primary"><span className="text-outline">bash --</span> ready_to_collaborate = true<span className="blink">_</span></p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
