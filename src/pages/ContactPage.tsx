import { Instagram, Sparkles, ArrowUpRight, ShieldCheck } from 'lucide-react';

export default function ContactPage() {
  const INSTAGRAM_URL = "https://www.instagram.com/lazyy.tech?dmpr=YWZmbnhmM2Ryb2Vp&utm_source=qr";

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F5F5F7] space-y-16 pb-24">
      {/* Header */}
      <div className="bg-[#111316] border-b border-[#22262B] py-16">
        <div className="w-[var(--container)] mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#08090A] border border-[#ACFFAC]/30 text-xs font-mono text-[#ACFFAC]">
            <Sparkles className="w-3.5 h-3.5" /> Exclusive Contact
          </div>
          <h1 className="text-3xl sm:text-6xl font-heading font-bold uppercase text-white tracking-wider">
            DIRECT <span className="text-[#ACFFAC]">COMMISSION.</span>
          </h1>
          <p className="text-sm font-mono text-gray-400 max-w-2xl leading-relaxed">
            LAXY TECH maintains an exclusive direct communication channel. We communicate exclusively via Instagram Direct Message.
          </p>
        </div>
      </div>

      <div className="w-[var(--container)] mx-auto max-w-3xl space-y-10">
        <div className="bg-[#111316] border border-[#22262B] p-8 sm:p-12 text-center space-y-8 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-[#ACFFAC]/10 border border-[#ACFFAC] flex items-center justify-center mx-auto text-[#ACFFAC]">
            <Instagram className="w-8 h-8" />
          </div>

          <div className="space-y-3">
            <span className="text-xs font-mono text-[#ACFFAC] uppercase tracking-widest">Single Contact Method</span>
            <h2 className="text-2xl sm:text-4xl font-heading uppercase text-white">Instagram Direct Message Only</h2>
            <p className="text-xs sm:text-sm font-mono text-gray-300 max-w-lg mx-auto leading-relaxed">
              To preserve rapid turnarounds and high-touch design consultations, we do not monitor email, phone numbers, WhatsApp, or contact forms.
            </p>
          </div>

          <div className="p-4 bg-[#08090A] border border-[#22262B] space-y-2 text-left">
            <div className="flex items-center gap-2 text-[#ACFFAC]">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-mono font-bold uppercase">Official Verified Handle</span>
            </div>
            <code className="text-xs font-mono text-white block select-all">@lazyy.tech</code>
          </div>

          <div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-5 bg-[#ACFFAC] text-[#08090A] text-sm font-mono font-bold uppercase tracking-widest hover:bg-[#99f899] transition-all shadow-xl shadow-[#ACFFAC]/10"
            >
              <Instagram className="w-5 h-5" />
              <span>Send Instagram DM</span>
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
