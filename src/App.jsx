import React from 'react';
import {
  ABOUT_RIGHT,
  CONTACTS,
  EXPERIENCES,
  RUBRIKS,
  STATS,
  WRITING_FORMATS,
} from './data/portfolioData';

export default function App() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Dark Hero & Navbar */}
      <div className="bg-[#0F1218] text-white">
        <header className="max-w-5xl mx-auto px-6 sm:px-10 py-6 flex items-center justify-between">
          <a href="#" className="text-sm font-bold tracking-tight text-white">
            Sindhy Nurhaliza
          </a>
          <nav className="flex items-center gap-6 sm:gap-8 text-xs sm:text-[13px] text-slate-300">
            <a href="#karya" className="hover:text-white transition-colors">
              Karya
            </a>
            <a href="#pengalaman" className="hover:text-white transition-colors">
              Pengalaman
            </a>
            <a href="#tentang" className="hover:text-white transition-colors">
              Tentang
            </a>
            <a href="#kontak" className="hover:text-white transition-colors">
              Kontak
            </a>
          </nav>
        </header>

        <section className="max-w-5xl mx-auto px-6 sm:px-10 pt-10 sm:pt-14 pb-12 sm:pb-16">
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-slate-400 mb-3">
            PORTOFOLIO JURNALISTIK · SURABAYA
          </p>
          <h1 className="text-[44px] sm:text-[64px] md:text-[72px] font-extrabold tracking-[-0.03em] leading-[1.03] mb-6">
            Sindhy <span className="text-[#E12D4A]">Nurhaliza</span>
          </h1>
          <p className="max-w-xl text-sm sm:text-[15px] leading-relaxed text-slate-300 mb-8">
            Jurnalis, content creator, MC, dan pengisi suara. Ahli di public speaking, public
            relations, dan event. Menulis liputan event, drama Korea, K-pop, film, dan kabar
            selebriti untuk Harian Disway.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-14">
            <a
              href="#karya"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-white text-[#0F1218] text-xs sm:text-[13px] font-semibold hover:bg-slate-200 transition-colors"
            >
              Lihat karya
            </a>
            <a
              href="#kontak"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-white/20 text-white text-xs sm:text-[13px] font-medium hover:border-white/50 hover:bg-white/5 transition-colors"
            >
              Hubungi saya
            </a>
          </div>

          <div className="border-t border-white/10 pt-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-[32px] font-extrabold tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-400 mt-1.5 leading-snug">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Karya Terpilih Overview */}
      <section id="karya" className="bg-[#F3F5F8] pt-16 sm:pt-20 pb-12">
        <div className="max-w-5xl mx-auto px-6 sm:px-10">
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-slate-500 mb-2">
            KARYA TERPILIH
          </p>
          <h2 className="text-3xl sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#111318] leading-tight mb-3">
            Enam rubrik, satu suara.
          </h2>
          <p className="max-w-lg text-sm text-slate-600 leading-relaxed mb-10">
            Dari panggung festival di Surabaya sampai comeback idola K-pop. Pilih rubrik untuk
            langsung membaca tulisannya.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {RUBRIKS.map((rubrik) => (
              <a
                key={rubrik.id}
                href={`#${rubrik.id}`}
                className="group bg-white rounded-2xl border border-slate-200/80 p-6 hover:border-[#E12D4A]/40 hover:shadow-md transition-all"
              >
                <div className="text-3xl font-extrabold text-[#E12D4A] mb-3 tracking-tight">
                  {rubrik.articles.length}
                </div>
                <h3 className="text-[15px] font-bold text-[#111318] group-hover:text-[#E12D4A] transition-colors mb-1.5">
                  {rubrik.shortTitle}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">{rubrik.cardDescription}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Rubrik Article Lists */}
      <section className="bg-[#F3F5F8] pb-16 sm:pb-20">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 space-y-16 pt-6">
          {RUBRIKS.map((rubrik) => (
            <div key={rubrik.id} id={rubrik.id} className="scroll-mt-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-slate-500 mb-1.5">
                    {rubrik.code}
                  </p>
                  <h3 className="text-2xl sm:text-[32px] font-extrabold tracking-[-0.02em] text-[#111318]">
                    {rubrik.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-500 md:max-w-xs leading-relaxed">
                  {rubrik.headerDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                {rubrik.articles.map((article) => (
                  <a
                    key={article.num + article.url}
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 py-4 border-b border-slate-200/90 hover:border-slate-400 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-xs font-medium text-slate-400 tabular-nums pt-0.5 shrink-0">
                        {article.num}
                      </span>
                      <span className="text-[13.5px] font-medium text-[#111318] group-hover:text-[#E12D4A] transition-colors leading-snug">
                        {article.title}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-sm text-slate-400 group-hover:text-[#E12D4A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 pt-0.5"
                    >
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Jangkauan Menulis */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-6 sm:px-10">
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-slate-500 mb-2">
            JANGKAUAN MENULIS
          </p>
          <h2 className="text-3xl sm:text-[38px] font-extrabold tracking-[-0.025em] text-[#111318] mb-7">
            Satu topik, banyak format.
          </h2>
          <div className="flex flex-wrap gap-3">
            {WRITING_FORMATS.map((fmt) => (
              <span
                key={fmt}
                className="inline-flex items-center px-5 py-2.5 rounded-full border border-slate-300 text-xs sm:text-[13px] font-medium text-[#111318]"
              >
                {fmt}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Pengalaman */}
      <section id="pengalaman" className="bg-[#F3F5F8] py-16 sm:py-20 scroll-mt-10">
        <div className="max-w-5xl mx-auto px-6 sm:px-10">
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-slate-500 mb-2">
            PENGALAMAN
          </p>
          <h2 className="text-3xl sm:text-[38px] font-extrabold tracking-[-0.025em] text-[#111318] leading-tight max-w-md mb-12">
            Dari ruang redaksi sampai panggung acara.
          </h2>

          <div className="divide-y divide-slate-200/90">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.period + exp.role}
                className="py-8 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-3 md:gap-8"
              >
                <div className="text-xs font-medium text-slate-500 pt-1">{exp.period}</div>
                <div>
                  <h3 className="text-base font-bold text-[#111318]">{exp.role}</h3>
                  <p className="text-xs sm:text-[13px] text-slate-500 mt-1 mb-3">{exp.company}</p>
                  <ul className="space-y-1.5 text-[13px] text-slate-700 list-disc pl-4">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="leading-relaxed">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tentang */}
      <section id="tentang" className="bg-white py-16 sm:py-20 scroll-mt-10">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-slate-500 mb-2">
              TENTANG
            </p>
            <h2 className="text-3xl sm:text-[36px] font-extrabold tracking-[-0.025em] text-[#111318] leading-tight mb-6">
              Bercerita untuk audiens, di panggung mana pun.
            </h2>
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <p>
                Saya Sindhy, komunikator asal Surabaya yang ahli di public speaking, public
                relations, event, dan marketing. Pengalaman saya mencakup jurnalistik, content
                creation, MC dan moderator skala nasional, serta host live e-commerce.
              </p>
              <p>
                Di Harian Disway saya meliput kegiatan di Surabaya dan menulis kabar hiburan yang
                sedang ramai, dari sinopsis drakor sampai kabar idola K-pop. Sebelumnya saya
                memproduksi lebih dari 100 konten video dan infografis di JTV Surabaya.
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-200/90">
            {ABOUT_RIGHT.map((item) => (
              <div key={item.label} className="py-5 first:pt-0 last:pb-0">
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-slate-400 mb-1.5">
                  {item.label}
                </p>
                <p className="text-[13px] text-[#111318] leading-relaxed">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontak & Footer */}
      <footer id="kontak" className="bg-[#0F1218] text-white pt-16 sm:pt-20 pb-10 scroll-mt-10">
        <div className="max-w-5xl mx-auto px-6 sm:px-10">
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-slate-400 mb-2">
            KONTAK
          </p>
          <h2 className="text-4xl sm:text-[52px] font-extrabold tracking-[-0.03em] leading-none mb-4">
            Mari <span className="text-[#E12D4A]">berkolaborasi.</span>
          </h2>
          <p className="text-sm text-slate-300 mb-10">
            Terbuka untuk peluang di bidang jurnalistik, konten, public relations, dan event.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-12 border-b border-white/10">
            {CONTACTS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noopener noreferrer' : undefined}
                className="group block"
              >
                <div className="text-[11px] font-medium tracking-[0.14em] uppercase text-slate-400 mb-1.5">
                  {c.label}
                </div>
                <div className="text-sm font-medium text-white group-hover:text-[#E12D4A] transition-colors">
                  {c.value}
                </div>
              </a>
            ))}
          </div>

          <div className="pt-6 flex items-center justify-between text-xs text-slate-500">
            <span>© 2026 Sindhy Nurhaliza · Surabaya</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="text-slate-400 hover:text-white transition-colors"
            >
              Kembali ke atas
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
