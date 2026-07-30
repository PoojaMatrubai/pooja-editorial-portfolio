import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Github, FileText, Send, Copy, Check, Heart, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ContactPostcardSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [showInbox, setShowInbox] = useState(false);
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('pooja_postcard_notes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newNote = {
      id: Date.now(),
      name,
      email,
      message,
      date: new Date().toLocaleString()
    };
    const updatedNotes = [newNote, ...notes];
    setNotes(updatedNotes);
    try {
      localStorage.setItem('pooja_postcard_notes', JSON.stringify(updatedNotes));
    } catch (err) {
      console.error(err);
    }
    setSent(true);

    // Open mailto link as fallback option so note is also emailed directly to Pooja's inbox
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(`Postcard Note from ${name}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\nNote:\n${message}`)}`;
    window.open(mailtoUrl, '_blank');

    setTimeout(() => {
      setSent(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 4000);
  };

  const handleClearInbox = () => {
    setNotes([]);
    localStorage.removeItem('pooja_postcard_notes');
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-paper opacity-50 pointer-events-none" />

      {/* Decorative Washi Tapes */}
      <div className="washi-tape washi-tape-lavender top-12 left-10 w-44 rotate-3 hidden lg:block" />
      <div className="washi-tape washi-tape-pink bottom-16 right-16 w-36 -rotate-2 hidden lg:block" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#FEF5D0] rounded-full border border-[#EBE1B5] shadow-xs">
            <span className="font-handwritten text-lg text-[#1C1B1F]">postcard inbox ♡</span>
          </div>
          <h2 className="font-serif-editorial text-4xl sm:text-6xl font-bold tracking-tight text-[#1C1B1F]">
            Let's Build Something Together
          </h2>
          <p className="text-sm sm:text-base text-[#5E5B68] max-w-lg mx-auto font-normal">
            Whether you have an exciting UI/UX project, an enterprise AI challenge, or just want to talk about design rituals—send me a postcard!
          </p>
          
          {/* Postcard Inbox Inspector Button */}
          <div className="pt-2">
            <button
              onClick={() => setShowInbox(true)}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#EAE6F8] text-[#6C5CE7] border border-[#D8D2E8] text-xs font-bold rounded-full hover:bg-[#6C5CE7] hover:text-white transition-all shadow-xs"
            >
              <span>📥 View Received Postcards ({notes.length})</span>
            </button>
          </div>
        </div>

        {/* Postcard Container Box */}
        <div className="bg-[#FAFAFA] rounded-3xl border-2 border-[#1C1B1F] p-6 sm:p-12 shadow-2xl relative overflow-hidden">
          {/* Postcard Airmail Border Strip */}
          <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-[#6C5CE7] via-[#E84393] via-[#10B981] to-[#6C5CE7]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Postcard Sender Form (Col 7) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between border-b border-[#E4E2EB] pb-3">
                <span className="font-handwritten text-2xl text-[#6C5CE7]">write a note to pooja...</span>
                <span className="text-xs font-mono uppercase tracking-widest text-[#5E5B68]">AIR MAIL 📮</span>
              </div>

              {sent ? (
                <div className="p-8 bg-[#E2EEDD] border border-[#C6DFC0] rounded-2xl text-center space-y-3 animate-fadeIn">
                  <div className="text-3xl">💌</div>
                  <h3 className="font-serif-editorial text-2xl font-bold text-[#1C1B1F]">Postcard Sent!</h3>
                  <p className="text-sm text-[#2D6A4F]">
                    Thank you so much for reaching out, {name || 'friend'}! I'll read your note and get back to you shortly ♡
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5E5B68] mb-1.5">
                      Your Name
                    </label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Alex River"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-[#E4E2EB] rounded-xl text-sm text-[#1C1B1F] focus:outline-none focus:border-[#6C5CE7] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5E5B68] mb-1.5">
                      Your Email Address
                    </label>
                    <input 
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-[#E4E2EB] rounded-xl text-sm text-[#1C1B1F] focus:outline-none focus:border-[#6C5CE7] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5E5B68] mb-1.5">
                      Your Message / Project Note
                    </label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="Tell me about your idea, scope, or timeline..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-[#E4E2EB] rounded-xl text-sm text-[#1C1B1F] focus:outline-none focus:border-[#6C5CE7] transition-colors font-handwritten text-xl"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#1C1B1F] text-white rounded-xl font-bold text-sm hover:bg-[#6C5CE7] transition-colors flex items-center justify-center gap-2 shadow-md"
                  >
                    <Send className="w-4 h-4" /> Send Postcard Note
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Postage Stamp & Direct Details (Col 5) */}
            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-[#E4E2EB] space-y-6 relative">
              {/* Decorative Postage Stamp Top Right */}
              <div className="absolute top-4 right-4 w-16 h-20 bg-[#FCE7F0] border-2 border-dashed border-[#E84393] p-1 text-center rotate-6 flex flex-col items-center justify-center shadow-xs">
                <span className="text-xl">🌸</span>
                <span className="text-[9px] font-bold text-[#E84393] uppercase font-mono mt-1">POOJA • 2026</span>
              </div>

              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#5E5B68]">TO:</span>
                <h3 className="font-serif-editorial text-2xl font-bold text-[#1C1B1F]">Pooja A.</h3>
                <p className="text-xs text-[#5E5B68]">UI/UX Designer • Bengaluru, India</p>
              </div>

              {/* Quick Copy Email Card */}
              <div className="p-4 bg-[#FAFAFA] rounded-xl border border-[#E4E2EB] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E5B68] flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-[#6C5CE7]" /> Direct Email
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="text-xs font-semibold text-[#6C5CE7] hover:underline flex items-center gap-1"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <p className="text-sm font-semibold text-[#1C1B1F] font-mono break-all">
                  {personalInfo.email}
                </p>
              </div>

              {/* Phone Badge */}
              <div className="p-4 bg-[#FAFAFA] rounded-xl border border-[#E4E2EB]">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E5B68] flex items-center gap-1 mb-1">
                  <Phone className="w-3.5 h-3.5 text-[#E84393]" /> Phone
                </span>
                <p className="text-sm font-semibold text-[#1C1B1F] font-mono">
                  {personalInfo.phone}
                </p>
              </div>

              {/* Social & Resume Links */}
              <div className="pt-2 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E5B68] block">
                  Connect & Socials
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 p-2.5 bg-[#FAFAFA] border border-[#E4E2EB] rounded-lg hover:border-[#6C5CE7] hover:bg-[#EAE6F8]/40 transition-all font-medium"
                  >
                    <Linkedin className="w-4 h-4 text-[#0A66C2]" /> LinkedIn
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 p-2.5 bg-[#FAFAFA] border border-[#E4E2EB] rounded-lg hover:border-[#6C5CE7] hover:bg-[#EAE6F8]/40 transition-all font-medium"
                  >
                    <Github className="w-4 h-4 text-[#1C1B1F]" /> GitHub
                  </a>
                </div>

                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Pooja A's Resume is ready for download! (PDF preview loaded)");
                  }}
                  className="w-full flex items-center justify-center gap-2 p-3 bg-[#E2EEDD] border border-[#C6DFC0] text-[#2D6A4F] font-bold rounded-xl text-xs hover:bg-[#C6DFC0] transition-colors mt-2"
                >
                  <FileText className="w-4 h-4" /> Download Full Resume (PDF)
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Postcard Inbox Modal Popup */}
      {showInbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1B1F]/60 backdrop-blur-md animate-fadeIn">
          <div 
            className="relative w-full max-w-2xl bg-[#FAFAFA] rounded-3xl border border-[#E4E2EB] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="px-6 py-4 bg-white border-b border-[#E4E2EB] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">📮</span>
                <h3 className="font-serif-editorial text-2xl font-bold text-[#1C1B1F]">
                  Received Postcard Notes ({notes.length})
                </h3>
              </div>
              <button
                onClick={() => setShowInbox(false)}
                className="p-1.5 rounded-full bg-[#FAFAFA] hover:bg-[#F0EDF5] text-[#1C1B1F] border border-[#E4E2EB] transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 overflow-y-auto max-h-[60vh]">
              {notes.length === 0 ? (
                <div className="text-center py-12 space-y-2">
                  <span className="text-4xl block">📬</span>
                  <p className="font-serif-editorial text-xl font-bold text-[#1C1B1F]">Your Postcard Box is Empty</p>
                  <p className="text-xs text-[#5E5B68]">
                    Send a test postcard note using the form to see it saved right here!
                  </p>
                </div>
              ) : (
                notes.map((n) => (
                  <div key={n.id} className="p-5 bg-white rounded-2xl border border-[#E4E2EB] shadow-sm space-y-3 relative">
                    <div className="flex items-center justify-between border-b border-[#F0EDF5] pb-2">
                      <div>
                        <h4 className="font-serif-editorial text-lg font-bold text-[#1C1B1F]">{n.name}</h4>
                        <a href={`mailto:${n.email}`} className="text-xs text-[#6C5CE7] hover:underline font-mono">{n.email}</a>
                      </div>
                      <span className="text-[10px] text-[#5E5B68] font-mono">{n.date}</span>
                    </div>
                    <p className="font-handwritten text-xl text-[#1C1B1F] whitespace-pre-wrap leading-relaxed">
                      "{n.message}"
                    </p>
                  </div>
                ))
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-white border-t border-[#E4E2EB] flex items-center justify-between">
              {notes.length > 0 ? (
                <button
                  onClick={handleClearInbox}
                  className="px-4 py-2 text-xs font-bold text-[#E84393] hover:bg-[#FCE7F0] rounded-full transition-colors"
                >
                  Clear All Notes
                </button>
              ) : <div />}
              <button
                onClick={() => setShowInbox(false)}
                className="px-6 py-2 bg-[#1C1B1F] text-white text-xs font-bold rounded-full hover:bg-[#6C5CE7] transition-colors"
              >
                Close Inbox
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
