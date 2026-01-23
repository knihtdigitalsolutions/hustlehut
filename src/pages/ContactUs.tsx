import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { AlertCircle, CheckCircle } from 'lucide-react';

export default function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<{ type: 'idle' | 'sending' | 'success' | 'error'; message?: string }>({ type: 'idle' });

  // EmailJS configuration via Vite env variables. Set these in .env as:
  // VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY
  const SERVICE_ID = (import.meta as any).env.VITE_EMAILJS_SERVICE_ID;
  const TEMPLATE_ID = (import.meta as any).env.VITE_EMAILJS_TEMPLATE_ID;
  const PUBLIC_KEY = (import.meta as any).env.VITE_EMAILJS_PUBLIC_KEY;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus({ type: 'sending' });

    const formData = new FormData(formRef.current);
    const templateParams = Object.fromEntries(formData.entries());

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.warn('EmailJS not configured. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY');
      console.log('Form data:', templateParams);
      setStatus({ type: 'success', message: 'Form captured locally (EmailJS not configured).' });
      return;
    }

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams as any, PUBLIC_KEY);
      setStatus({ type: 'success', message: "Message sent — we'll be in touch!" });
      formRef.current.reset();
    } catch (err: any) {
      console.error('EmailJS error', err);
      setStatus({ type: 'error', message: 'Failed to send message — please try again or email us directly.' });
    }
  };

  setTimeout(() => {
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  }, 5000);
  return (
    <section id="contact" className="mt-20 py-24 px-6 max-w-4xl mx-auto text-center">
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4 bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
        <h2 className="text-4xl font-bold mb-4">Contact the Hut</h2>
        <p className="text-neutral-300 mb-12">Drop us a line and let's build something together.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <input 
            name="user_name"
            placeholder="Name" 
            required
            className="bg-slate-950 border border-white/10 p-4 rounded-xl focus:border-amber-500 outline-none text-white"
          />
          <input 
            name="user_email"
            type="email" 
            placeholder="Email" 
            required
            className="bg-slate-950 border border-white/10 p-4 rounded-xl focus:border-amber-500 outline-none text-white"
          />
        </div>
        <textarea 
          name="message"
          placeholder="How can we help your hustle?" 
          rows={5}
          required
          className="w-full bg-slate-950 border border-white/10 p-4 rounded-xl focus:border-amber-500 outline-none text-white"
        />
        
        <motion.button
          disabled={status.type === 'sending'}
          whileHover={{ scale: 1.05 }} 
          whileTap={{ scale: 0.95 }} 
          className="bg-amber-500 hover:bg-amber-500 text-black font-bold px-4 py-3 rounded-lg transition-colors duration-300 shadow-lg" 
          type="submit"
        >
          {status.type === 'sending' ? 'Sending...' : 'Send Message'}
        </motion.button>

        {status.type === 'success' && (
          <div className="flex items-center justify-center gap-2 text-green-400 mt-4">
            <CheckCircle size={18} /> Message sent successfully!
          </div>
        )}
        {status.type === 'error' && (
          <div className="flex items-center justify-center gap-2 text-red-400 mt-4">
            <AlertCircle size={18} /> Something went wrong. Try again.
          </div>
        )}
      </form>
    </section>
  );
}
