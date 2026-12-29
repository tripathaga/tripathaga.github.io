import { media } from 'virtual:records';
import { say, t } from '../text/t.ts';

/** The one sound of this stretch. It is fetched and heard only after a tap, and the same button silences it. */
export function sound(id: string): void {
  const button = document.querySelector<HTMLButtonElement>('#sound')!;
  const word = document.querySelector<HTMLElement>('#sound-word')!;
  const medium = media[id]!;
  let player: HTMLAudioElement | null = null;
  let on = false;

  const tell = (text: string) => {
    word.textContent = text;
    button.setAttribute('aria-pressed', String(on));
  };
  const off = () => { on = false; player?.pause(); tell(t('Sound is off')); };
  button.addEventListener('click', () => {
    if (on) { off(); return; }
    on = true;
    if (!player) {
      player = new Audio(medium.file);
      player.loop = true;
    }
    tell(say(medium.label));
    player.play().catch(() => {
      if (!on) return;
      player = null;
      on = false;
      tell(t('The sound could not be fetched'));
    });
  });
  // Nothing sounds from a tab that is not looked at.
  document.addEventListener('visibilitychange', () => {
    if (!player || !on) return;
    if (document.hidden) player.pause(); else player.play().catch(off);
  });
}
