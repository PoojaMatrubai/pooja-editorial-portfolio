import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Github, FileText, Send, Check, Sparkles, Coffee, Heart, ArrowUpRight, Star } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';

export default function ContactPostcardSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    
    // Trigger celebratory confetti burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#2D1E18', '#D8E8F2', '#F4D8E1', '#FEF7D8']
    });

    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-32 bg-[#FAF7F2] relative overflow-hidden bg-polka-dots-light border-t border-[#2D1E18]/10">
      
      {/* Decorative Washi Strips */}
      <div className="washi-tape-strip washi-tape-pink top-12 left-10 w-36 -rotate-6 hidden lg:block" />
      <div className="washi-tape-strip washi-tape-blue bottom-16 right-12 w-40 rotate-12 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Section Header (Back Cover Publication Moment) */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#F4D8E1] border border-[#2D1E18]/20 rounded-full shadow-sm -rotate-1">
            <Sparkles className="w-4 h-4 text-[#2D1E18]" />
            <span className="text-xs font-mono-tech text-[#2D1E18] uppercase tracking-widest font-bold">
              Publication Back Cover
            </span>
          </div>

          <h2 className="font-serif-editorial text-5xl sm:text-7xl font-extrabold tracking-tight text-[#2D1E18] leading-tight">
            Let's make something <br />
            <span className="italic font-normal text-[#8C6E63] underline decoration-[#D8E8F2] decoration-4 underline-offset-8">
              lovely together.
            </span>
          </h2>

          <p className="text-[#6E5B54] text-base sm:text-lg">
            Have a new product concept, enterprise AI challenge, or UI/UX role? Send me a note or copy my email directly.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Links & Info (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Email Action Card */}
            <div className="p-8 rounded-3xl bg-white border-2 border-[#2D1E18] shadow-[6px_6px_0px_#2D1E18] space-y-6">
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-tech text-[#2D1E18] uppercase tracking-widest flex items-center gap-2 font-bold">
                  <Mail className="w-4 h-4 text-[#8C6E63]" /> Direct Email
                </span>
                <span className="text-[10px] font-mono-tech text-[#2D1E18] bg-[#FEF7D8] px-3 py-1 rounded-full border border-[#2D1E18]/20 font-bold">
                  24h Response
                </span>
              </div>

              <div>
                <p className="text-xs text-[#6E5B54] font-mono-tech mb-1">Send a message to:</p>
                <p className="font-serif-editorial text-2xl font-bold text-[#2D1E18] break-all">
                  {personalInfo.email}
                </p>
              </div>

              {/* Copy Email Button */}
              <button
                onClick={handleCopyEmail}
                data-cursor="LINK"
                className="w-full py-3.5 px-6 rounded-2xl bg-[#D8E8F2] hover:bg-[#C5DFEF] text-[#2D1E18] font-mono-tech text-xs uppercase tracking-widest font-bold border-2 border-[#2D1E18] shadow-[3px_3px_0px_#2D1E18] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-[#2D1E18]" />
                    <span>Email Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 text-[#2D1E18]" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>

              <div className="pt-2 text-xs font-mono-tech text-[#6E5B54] flex items-center justify-between border-t border-dashed border-[#2D1E18]/20">
                <span className="flex items-center gap-1.5 font-semibold">
                  <Phone className="w-3.5 h-3.5 text-[#2D1E18]" /> {personalInfo.phone}
                </span>
                <span className="flex items-center gap-1.5 text-[#2D1E18] font-bold">
                  <Coffee className="w-3.5 h-3.5 text-[#8C6E63]" /> {personalInfo.coffeeCount} Cups
                </span>
              </div>
            </div>

            {/* Social Network Cards */}
            <div className="grid grid-cols-3 gap-4">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LINK"
                className="p-5 rounded-2xl bg-white border-2 border-[#2D1E18] shadow-[3px_3px_0px_#2D1E18] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 flex flex-col items-center justify-center gap-2 group transition-all"
              >
                <Linkedin className="w-6 h-6 text-[#2D1E18] group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-mono-tech font-bold text-[#2D1E18]">LinkedIn</span>
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LINK"
                className="p-5 rounded-2xl bg-white border-2 border-[#2D1E18] shadow-[3px_3px_0px_#2D1E18] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 flex flex-col items-center justify-center gap-2 group transition-all"
              >
                <Github className="w-6 h-6 text-[#2D1E18] group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-mono-tech font-bold text-[#2D1E18]">GitHub</span>
              </a>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LINK"
                className="p-5 rounded-2xl bg-white border-2 border-[#2D1E18] shadow-[3px_3px_0px_#2D1E18] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 flex flex-col items-center justify-center gap-2 group transition-all"
              >
                <FileText className="w-6 h-6 text-[#2D1E18] group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-mono-tech font-bold text-[#2D1E18]">Resume</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Note Form (Col 7) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#F4EFE6] border-2 border-[#2D1E18] shadow-[6px_6px_0px_#2D1E18] space-y-6">
              
              <div className="space-y-1">
                <h3 className="font-serif-editorial text-2xl font-bold text-[#2D1E18]">
                  Send a Handwritten Note
                </h3>
                <p className="text-xs font-mono-tech text-[#6E5B54]">
                  Fill out this note and I will respond promptly.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-[#FEF7D8] border-2 border-[#2D1E18] text-center space-y-3 animate-fadeIn">
                  <Star className="w-10 h-10 text-[#2D1E18] mx-auto animate-spin" style={{ animationDuration: '6s' }} />
                  <h4 className="font-serif-editorial text-2xl font-bold text-[#2D1E18]">
                    Thank You for Your Note!
                  </h4>
                  <p className="text-sm text-[#52372A] font-mono-tech">
                    Your message has been received. I'll get back to you soon!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono-tech">
                  <div className="space-y-1">
                    <label className="text-[#2D1E18] uppercase tracking-widest font-bold">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#2D1E18] text-[#2D1E18] placeholder-[#A09088] focus:outline-none focus:bg-[#FFFDF4] transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[#2D1E18] uppercase tracking-widest font-bold">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#2D1E18] text-[#2D1E18] placeholder-[#A09088] focus:outline-none focus:bg-[#FFFDF4] transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[#2D1E18] uppercase tracking-widest font-bold">Message</label>
                    <textarea
                      required
                      rows="4"
                      placeholder="Tell me about your project, timeline, or scope..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#2D1E18] text-[#2D1E18] placeholder-[#A09088] focus:outline-none focus:bg-[#FFFDF4] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-[#2D1E18] hover:bg-[#3D271D] text-[#FAF7F2] text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 border-2 border-[#2D1E18] shadow-[4px_4px_0px_#2D1E18] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all active:scale-95"
                  >
                    <span>Send Note</span>
                    <Send className="w-4 h-4 text-[#F4D8E1]" />
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
