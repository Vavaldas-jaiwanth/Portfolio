import { useState } from 'react';
import contactData from '../content/contact.json';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setStatus('sending');

    if (contactData.form_endpoint && contactData.form_endpoint.startsWith("http") && !contactData.form_endpoint.includes("YOUR_ENDPOINT_ID")) {
      try {
        const res = await fetch(contactData.form_endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(formData)
        });
        if (res.ok) {
          setStatus('success');
          setFormData({ name: '', email: '', message: '' });
          setTimeout(() => setStatus('idle'), 6000);
        } else {
          setStatus('error');
          setTimeout(() => setStatus('idle'), 6000);
        }
      } catch (err) {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 6000);
      }
    } else {
      // Simulate network request if no endpoint is configured
      setTimeout(() => {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 6000);
      }, 1500);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="flex flex-col gap-8 scroll-mt-24 pb-24">
      <div className="flex items-center gap-4">
        <h2 className="font-h2 text-[24px] font-semibold text-on-surface border-l-[3px] border-primary pl-[10px]">Contact.</h2>
        <div className="h-[1px] bg-outline-variant flex-1"></div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left: Info & Form */}
        <div className="flex flex-col gap-6 bg-white/[0.02] border border-outline-variant rounded-xl p-8 backdrop-blur-md">
          <div>
            <h3 className="font-h1 text-3xl text-white mb-2">{contactData.headline}</h3>
            <p className="font-body-main text-outline text-sm">{contactData.supportText}</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-code-block text-outline uppercase tracking-wider">Name</label>
              <input 
                name="name"
                type="text" 
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-[#0a0e1a] border border-[#1e2d40] rounded px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors font-code-block"
                placeholder="John Doe"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-code-block text-outline uppercase tracking-wider">Email</label>
              <input 
                name="email"
                type="email" 
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-[#0a0e1a] border border-[#1e2d40] rounded px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors font-code-block"
                placeholder="john@example.com"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-code-block text-outline uppercase tracking-wider">Message</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={3}
                className="bg-[#0a0e1a] border border-[#1e2d40] rounded px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors font-code-block resize-none"
                placeholder="Initiate handshake..."
              ></textarea>
            </div>
            <button 
              type="submit" 
              disabled={status === 'sending'}
              className="mt-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 rounded py-3 font-code-block text-xs uppercase tracking-widest transition-all hover:shadow-[0_0_15px_rgba(93,202,165,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? '[ EXECUTING SCRIPT... ]' : '[ EXEC ] ./contact.sh'}
            </button>
          </form>
          
          <div className="flex gap-4 mt-4 pt-6 border-t border-[#1e2d40]">
             <div className="flex items-center gap-2 text-outline text-sm mr-auto relative group/email">
                <span className="material-symbols-outlined text-primary text-[18px]">email</span>
                <span>{contactData.email}</span>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(contactData.email);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="ml-1 bg-[#0d1220] p-1.5 rounded border border-[#1e2d40] hover:text-primary hover:border-primary/50 transition-all flex items-center justify-center opacity-0 group-hover/email:opacity-100"
                  title="Copy email address"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[14px]">content_copy</span>
                </button>
                
                <div 
                  className={`absolute -top-10 left-0 bg-primary/10 border border-primary/30 text-primary font-code-block text-[10px] font-bold px-3 py-1.5 rounded shadow-[0_0_10px_rgba(93,202,165,0.2)] whitespace-nowrap transition-all duration-300 pointer-events-none ${copied ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
                >
                  Copied to clipboard!
                </div>
             </div>
             {contactData.linkedin && (
               <a href={contactData.linkedin} target="_blank" rel="noreferrer" className="text-outline hover:text-primary transition-colors flex items-center bg-[#0d1220] p-2 rounded-full border border-[#1e2d40]" title="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
               </a>
             )}
             {contactData.github && (
               <a href={contactData.github} target="_blank" rel="noreferrer" className="text-outline hover:text-primary transition-colors flex items-center bg-[#0d1220] p-2 rounded-full border border-[#1e2d40]" title="GitHub">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
               </a>
             )}
          </div>
        </div>

        {/* Right: Terminal Response Panel */}
        <div className="bg-[#0d1220] border border-[#1e2d40] rounded-xl flex flex-col overflow-hidden group hover:border-primary/50 transition-colors shadow-lg">
          <div className="h-10 bg-white/5 border-b border-[#1e2d40] flex items-center px-4 gap-2 backdrop-blur-md">
            <div className="w-3 h-3 rounded-full bg-error/90 shadow-[0_0_8px_rgba(255,180,171,0.4)]"></div>
            <div className="w-3 h-3 rounded-full bg-secondary/90 shadow-[0_0_8px_rgba(255,185,93,0.4)]"></div>
            <div className="w-3 h-3 rounded-full bg-primary/90 shadow-[0_0_8px_rgba(122,230,192,0.4)]"></div>
            <div className="ml-auto bg-black/20 px-2 py-0.5 rounded border border-white/5 font-code-block text-[10px] text-outline">
              execution.log
            </div>
          </div>
          
          <div className="p-6 font-code-block text-[13px] leading-loose flex-1 relative flex flex-col">
            {(status === 'idle' || status === 'sending') && (
              <div className={`text-outline opacity-80 ${status === 'sending' ? 'mb-4' : 'mb-8'}`}>
                <span className="text-primary mr-2">$</span><span className="text-[#AFA9EC]">./contact.sh --verbose</span>
                <br/>
                <span className="text-[#6e7f96]">{"// Preparing payload variables..."}</span>
                <br/>
                <span className="text-[#6e7f96]">{"{"}</span>
                <br/>
                <span className="text-primary ml-4">"script"</span><span className="text-[#6e7f96]">: </span><span className="text-[#AFA9EC]">"/bin/bash"</span><span className="text-[#6e7f96]">,</span>
                <br/>
                <span className="text-primary ml-4">"action"</span><span className="text-[#6e7f96]">: </span><span className="text-[#AFA9EC]">"INIT_HANDSHAKE"</span><span className="text-[#6e7f96]">,</span>
                <br/>
                <span className="text-primary ml-4">"args"</span><span className="text-[#6e7f96]">: {"{"}</span>
                <br/>
                <span className="text-primary ml-8">"name"</span><span className="text-[#6e7f96]">: </span><span className="text-[#AFA9EC]">"{formData.name || '...'}"</span><span className="text-[#6e7f96]">,</span>
                <br/>
                <span className="text-primary ml-8">"email"</span><span className="text-[#6e7f96]">: </span><span className="text-[#AFA9EC]">"{formData.email || '...'}"</span><span className="text-[#6e7f96]">,</span>
                <br/>
                <span className="text-primary ml-8">"message"</span><span className="text-[#6e7f96]">: </span><span className="text-[#AFA9EC]">"{formData.message ? formData.message.substring(0, 20) + (formData.message.length > 20 ? '...' : '') : '...'}"</span>
                <br/>
                <span className="text-[#6e7f96] ml-4">{"}"}</span>
                <br/>
                <span className="text-[#6e7f96]">{"}"}</span>
              </div>
            )}

            {status === 'sending' && (
              <div className="text-primary mb-8 leading-[2] animate-fade-in border-t border-[#1e2d40] pt-4">
                [ OK ] Resolving DNS...<br/>
                [ OK ] Establishing secure connection...<br/>
                [ OK ] Encrypting payload...<br/>
                <span className="animate-pulse">[ .. ] Awaiting server response...</span>
              </div>
            )}

            {status === 'success' && (
              <div className="text-outline mb-8 animate-fade-in">
                <span className="text-primary">HTTP/1.1 201 Created</span>
                <br/>
                <span className="text-[#6e7f96]">{"{"}</span>
                <br/>
                <span className="text-primary ml-4">"status"</span><span className="text-[#6e7f96]">: </span><span className="text-[#AFA9EC]">201</span><span className="text-[#6e7f96]">,</span>
                <br/>
                <span className="text-primary ml-4">"message"</span><span className="text-[#6e7f96]">: </span><span className="text-[#AFA9EC]">"Message received."</span><span className="text-[#6e7f96]">,</span>
                <br/>
                <span className="text-primary ml-4">"response_time"</span><span className="text-[#6e7f96]">: </span><span className="text-[#AFA9EC]">"&lt; 24hrs"</span><span className="text-[#6e7f96]">,</span>
                <br/>
                <span className="text-primary ml-4">"success"</span><span className="text-[#6e7f96]">: </span><span className="text-secondary">true</span>
                <br/>
                <span className="text-[#6e7f96]">{"}"}</span>
                <br/><br/>
                <span className="text-[#6e7f96]">{"// Connection closed by foreign host."}</span>
              </div>
            )}

            {status === 'error' && (
              <div className="text-error mb-8 animate-fade-in">
                <span className="text-error">HTTP/1.1 500 Internal Server Error</span>
                <br/>
                <span className="text-[#6e7f96]">{"{"}</span>
                <br/>
                <span className="text-error ml-4">"error"</span><span className="text-[#6e7f96]">: </span><span className="text-[#AFA9EC]">"Connection failed."</span><span className="text-[#6e7f96]">,</span>
                <br/>
                <span className="text-error ml-4">"message"</span><span className="text-[#6e7f96]">: </span><span className="text-[#AFA9EC]">"Could not route payload to destination."</span><span className="text-[#6e7f96]">,</span>
                <br/>
                <span className="text-error ml-4">"success"</span><span className="text-[#6e7f96]">: </span><span className="text-error">false</span>
                <br/>
                <span className="text-[#6e7f96]">{"}"}</span>
              </div>
            )}
            
            <div className="mt-auto text-primary flex items-center gap-2">
              <span className="mr-1">$</span>
              <span className="w-2 h-4 bg-primary inline-block blink align-middle -mt-1"></span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
