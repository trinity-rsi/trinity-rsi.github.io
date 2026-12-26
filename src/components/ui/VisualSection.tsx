import type { ReactNode } from 'react';
import { VISUALS, VISUAL_IDS, type VisualId } from '@/data/visuals';
import { Container } from './Section';

type Props = {
  id: VisualId;
  links?: ReactNode;
  children: ReactNode;
};

export default function VisualSection({ id, links, children }: Props) {
  const { label, source, title, description } = VISUALS[id];
  const index = VISUAL_IDS.indexOf(id);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative scroll-mt-16 py-12 sm:py-16 lg:py-20 ${index % 2 ? 'bg-paper-2' : 'bg-paper'}`}
    >
      <Container wide className="@container">
        <header className="mb-7 grid items-end gap-4 @min-[940px]:mb-10 @min-[940px]:grid-cols-[1.15fr_1fr] @min-[940px]:gap-12">
          <div>
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] font-[700] text-accent-ink">
              <span className="tabular">{String(index + 1).padStart(2, '0')}</span>
              <span aria-hidden className="h-px w-6 bg-current opacity-60" />
              {label}
              <span className="border-l border-rule-2 pl-2.5 text-[13px] font-[570] text-ink-2">{source}</span>
            </p>
            <h2 id={`${id}-title`} className="display-lg mt-3 text-[clamp(1.8rem,9.5cqw,2rem)] leading-[1.02] text-balance @min-[540px]:text-[clamp(2rem,4.6cqw,3.75rem)]">
              {title}
            </h2>
          </div>
          <div>
            <p className="prose-serif">{description}</p>
            {links && <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">{links}</div>}
          </div>
        </header>
        {children}
      </Container>
    </section>
  );
}
