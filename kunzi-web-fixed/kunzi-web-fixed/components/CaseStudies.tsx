import React from 'react';
import { Language } from '../types';

interface CaseStudiesProps {
  lang: Language;
}

const CASES = [
  {
    category: { en: 'Cross-border M&A', zh: '跨境并购' },
    date: '2026',
    title: {
      en: 'Viomi Technology (NASDAQ: VIOT) acquires Brondell, Inc.',
      zh: '云米科技（NASDAQ: VIOT）收购 Brondell, Inc.'
    },
    desc: {
      en: 'Viomi Technology acquired Brondell in an all-cash merger. Brondell, founded in 2003 and based in San Francisco, makes water filtration products, bidets and smart toilets. The transaction closed in November 2026.',
      zh: '云米科技以全现金合并方式收购 Brondell。Brondell 成立于 2003 年，总部位于旧金山，主营净水器、智能马桶盖及智能马桶。交易于 2026 年 11 月完成交割。'
    }
  }
];

export const CaseStudies: React.FC<CaseStudiesProps> = ({ lang }) => {
  return (
    <section id="cases" className="py-32 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-20 max-w-2xl">
          <span className="text-[10px] font-bold tracking-[0.5em] text-indigo-600 uppercase mb-4 block">
            {lang === 'en' ? 'Track Record' : '成功案例'}
          </span>
          <h3 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-slate-900 leading-none">
            {lang === 'en' ? 'Selected Transactions' : '代表性交易'}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {CASES.map((c, i) => (
            <div key={i} className="p-10 bg-slate-50 border border-slate-100 rounded-sm">
              <div className="flex items-center space-x-4 mb-6">
                <span className="text-[10px] font-bold text-white bg-indigo-600 px-3 py-1.5 uppercase tracking-widest rounded-sm">
                  {c.category[lang]}
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{c.date}</span>
                <div className="h-px flex-1 bg-slate-200"></div>
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4 leading-tight tracking-tight">
                {c.title[lang]}
              </h4>
              <p className="text-sm text-slate-500 leading-relaxed font-light">
                {c.desc[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
