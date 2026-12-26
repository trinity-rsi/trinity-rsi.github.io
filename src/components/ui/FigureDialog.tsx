import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft01Icon, Cancel01Icon, ZoomInIcon, ZoomOutIcon } from '@hugeicons/core-free-icons';
import Icon from './Icon';

const control = 'grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-paper-2 text-ink hover:text-accent';

type Props = {
  title: string;
  figure?: { src: string; caption: string } | null;
  onClose: () => void;
  onBack?: () => void;
  children?: ReactNode;
};

/** The figure can open over a paused replay without losing the selected frame. */
export default function FigureDialog({ title, figure, onClose, onBack, children }: Props) {
  const heading = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    const el = dialog.current!;
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    el.showModal();
    return () => {
      el.close();
      document.documentElement.style.overflow = before;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={heading}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      className={`m-auto max-h-[94dvh] w-[94vw] overflow-auto overscroll-contain rounded-[20px] bg-surface text-ink shadow-2xl backdrop:bg-black/75 ${figure ? 'max-w-[1360px]' : 'max-w-[700px]'}`}
    >
      <div>
        <div className="sticky top-0 z-10 flex items-center gap-2 bg-surface px-4 py-3 sm:px-6">
          {figure && onBack && (
            <button type="button" aria-label="Back to replay" className={control} onClick={() => { setZoom(false); onBack(); }}>
              <Icon icon={ArrowLeft01Icon} />
            </button>
          )}
          <h3 id={heading} className="flex-1 font-[740]">{title}</h3>
          {figure && (
            <button type="button" className={control} aria-label={zoom ? 'Fit figure' : 'Zoom in'} onClick={() => setZoom(!zoom)}>
              <Icon icon={zoom ? ZoomOutIcon : ZoomInIcon} />
            </button>
          )}
          <button type="button" className={control} aria-label="Close" onClick={() => dialog.current?.close()}><Icon icon={Cancel01Icon} /></button>
        </div>
        {figure && (
          <figure>
            <div className="max-h-[70dvh] overflow-auto bg-white">
              <img src={figure.src} alt={figure.caption} className={zoom ? 'mx-auto block w-[max(1600px,135vw)] max-w-none' : 'mx-auto block max-h-[70dvh] w-auto'} />
            </div>
            <figcaption className="px-5 py-4 text-[14px] text-ink-2">{figure.caption}</figcaption>
          </figure>
        )}
        {children && <div hidden={!!figure}>{children}</div>}
      </div>
    </dialog>
  );
}
