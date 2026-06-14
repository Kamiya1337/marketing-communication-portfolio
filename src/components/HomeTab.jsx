import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Hero from './Hero';

const modules = [
  { number: '01', title: 'Coursework', copy: 'Assignments and applied academic work.', tab: 'projects' },
  { number: '02', title: 'Evidence', copy: 'Reports, media, and linked learning artifacts.', tab: 'evidence' },
  { number: '03', title: 'Rubric', copy: 'Evaluation criteria and portfolio readiness.', tab: 'rubric' },
  { number: '04', title: 'Reflection', copy: 'Personal insight, challenges, and next steps.', tab: 'summary' },
];

export default function HomeTab({ setActiveTab }) {
  const { student } = portfolioData;
  return (
    <div className="bg-ivory">
      <Hero student={student} setActiveTab={setActiveTab} />
      <section className="border-t border-border-light px-6 py-24 sm:px-8 xl:px-16 xl:py-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7"><p className="editorial-label">Portfolio Navigation</p><h2 className="mt-4 text-5xl font-black tracking-[-0.055em] sm:text-6xl">Module Explorer</h2></div>
            <p className="max-w-md text-sm leading-7 text-muted-dark lg:col-span-5 lg:justify-self-end">Navigate the academic journey through coursework, supporting evidence, assessment criteria, and reflection.</p>
          </div>
          <div className="mt-16 grid border-l border-t border-border-light sm:grid-cols-2 xl:grid-cols-4">
            {modules.map((item, index) => (
              <button type="button" key={item.number} onClick={() => setActiveTab(item.tab)} className={`group min-h-72 border-b border-r border-border-light bg-[#F6F3ED] p-7 text-left transition-colors hover:bg-paper ${index > 1 ? 'xl:translate-y-8' : ''}`}>
                <span className="text-6xl font-black tracking-[-0.05em] text-charcoal/10">{item.number}</span>
                <div className="mt-16 flex items-start justify-between gap-4"><div><h3 className="text-xl font-extrabold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-muted-dark">{item.copy}</p></div><ArrowUpRight size={17} className="mt-1 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="px-6 pb-24 pt-8 sm:px-8 xl:px-16 xl:pb-32 xl:pt-16">
        <div className="mx-auto flex min-h-80 max-w-[1440px] items-center justify-center bg-charcoal p-10 text-center text-ivory">
          <div><p className="editorial-label text-muted-light">Academic Framework</p><p className="mt-6 max-w-4xl text-3xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">Strategy becomes credible when it is documented, reviewed, and reflected upon.</p></div>
        </div>
      </section>
    </div>
  );
}
