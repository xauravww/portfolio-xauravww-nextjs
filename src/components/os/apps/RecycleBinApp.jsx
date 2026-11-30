'use client';
import { useEffect, useState } from 'react';
import { TrashSimple, ArrowClockwise } from '@phosphor-icons/react';
import { Page, Card, Tag, SectionLabel, Centered } from './ui';
import LoadingSpinner from '../../LoadingSpinner';
import OptimizedImage from '../../OptimizedImage';

const RecycleBinApp = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/portfolio/projects?archived=true');
        if (res.ok) setProjects(await res.json());
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('Error fetching archived projects:', e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Centered><LoadingSpinner text="Loading Recycle Bin..." /></Centered>;

  return (
    <Page>
      <div className="flex items-center gap-3 mb-4 select-none">
        <span className="w-10 h-10 rounded-[10px] bg-gradient-to-b from-[#8E8E93] to-[#5A5A5E] flex items-center justify-center shadow-sm shrink-0">
          <TrashSimple size={20} weight="fill" color="rgba(255,255,255,0.92)" />
        </span>
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-white leading-tight">Recycle Bin</p>
          <p className="text-[12.5px] text-white/55 leading-tight mt-0.5">
            {projects.length} archived project{projects.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {projects.length === 0 ? (
        <Centered>
          <div className="text-center px-6">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center mb-3">
              <TrashSimple size={30} weight="duotone" className="text-white/40" />
            </div>
            <p className="text-[14px] text-white/60">The Recycle Bin is empty.</p>
          </div>
        </Centered>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {projects.map(p => (
            <Card key={p.id} className="flex flex-col overflow-hidden opacity-90">
              <div className="relative w-full aspect-[16/10] overflow-hidden">
                <OptimizedImage
                  className="opacity-80"
                  src={p.img}
                  alt={p.title || 'Project'}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-3.5 flex flex-col gap-2 flex-1">
                <div>
                  <h3 className="text-[15px] font-semibold text-white leading-tight truncate">{p.title}</h3>
                  <p className="text-[13px] text-white/55 leading-relaxed mt-1 line-clamp-2">{p.description}</p>
                </div>
                {p.techStacks?.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {p.techStacks.slice(0, 4).map(t => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                )}
                <div className="flex items-center gap-1.5 mt-auto pt-1 text-[11.5px] text-white/40">
                  <ArrowClockwise size={12} weight="bold" />
                  Archived: removed from the main Projects view
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-5">
        <SectionLabel>Note</SectionLabel>
        <p className="text-[12.5px] text-white/50 leading-relaxed">
          Archived projects are never deleted. They are kept here so they can be restored to the main
          showcase later.
        </p>
      </div>
    </Page>
  );
};

export default RecycleBinApp;
