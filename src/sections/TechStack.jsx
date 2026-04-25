const TechStack = () => {
  return (
    <section id="stack" className="flex flex-col gap-8 scroll-mt-24">
      <div className="flex items-center gap-4">
        <h2 className="font-h2 text-[24px] font-semibold text-on-surface border-l-[3px] border-primary pl-[10px]">Technical Stack.</h2>
        <div className="h-[1px] bg-outline-variant flex-1"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Panel 1 - Backend */}
        <div className="bg-[#0d1117] border border-[#1e2d40] rounded-lg p-4 px-5">
          <div className="text-[10px] text-outline uppercase tracking-widest font-code-block mb-3 opacity-80">// backend</div>
          <pre className="font-code-block text-[13px] leading-loose whitespace-pre-wrap">
            <span className="text-[#6e7f96]">[</span>
            <span className="text-[#AFA9EC]">"Java"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"Spring Boot"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"Jakarta EE"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"Node.js"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"Express.js"</span>
            <span className="text-[#6e7f96]">]</span>
          </pre>
        </div>

        {/* Panel 2 - Frontend */}
        <div className="bg-[#0d1117] border border-[#1e2d40] rounded-lg p-4 px-5">
          <div className="text-[10px] text-outline uppercase tracking-widest font-code-block mb-3 opacity-80">// frontend</div>
          <pre className="font-code-block text-[13px] leading-loose whitespace-pre-wrap">
            <span className="text-[#6e7f96]">[</span>
            <span className="text-[#AFA9EC]">"React.js"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"JavaScript"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"HTML"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"CSS"</span>
            <span className="text-[#6e7f96]">]</span>
          </pre>
        </div>

        {/* Panel 3 - Databases */}
        <div className="bg-[#0d1117] border border-[#1e2d40] rounded-lg p-4 px-5">
          <div className="text-[10px] text-outline uppercase tracking-widest font-code-block mb-3 opacity-80">// databases</div>
          <pre className="font-code-block text-[13px] leading-loose whitespace-pre-wrap">
            <span className="text-[#6e7f96]">[</span>
            <span className="text-[#AFA9EC]">"MySQL"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"MongoDB"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"PostgreSQL"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"SAP HANA"</span>
            <span className="text-[#6e7f96]">]</span>
          </pre>
        </div>

        {/* Panel 4 - AI & Tools */}
        <div className="bg-[#0d1117] border border-[#1e2d40] rounded-lg p-4 px-5">
          <div className="text-[10px] text-outline uppercase tracking-widest font-code-block mb-3 opacity-80">// ai & tools</div>
          <pre className="font-code-block text-[13px] leading-loose whitespace-pre-wrap">
            <span className="text-[#6e7f96]">{"{\n  "}</span>
            <span className="text-primary">"ai"</span><span className="text-[#6e7f96]">: [</span>
            <span className="text-[#AFA9EC]">"Stable Diffusion"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"Generative AI"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"Prompt Engineering"</span>
            <span className="text-[#6e7f96]">],{"\n  "}</span>
            <span className="text-primary">"tools"</span><span className="text-[#6e7f96]">: [</span>
            <span className="text-[#AFA9EC]">"Git"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"Docker"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"CI/CD"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"Postman"</span><span className="text-[#6e7f96]">, </span>
            <span className="text-[#AFA9EC]">"UFT One"</span>
            <span className="text-[#6e7f96]">]{"\n}"}</span>
          </pre>
        </div>

      </div>
    </section>
  );
};

export default TechStack;
