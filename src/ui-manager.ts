import { MemoryCard, cardTemplate } from './template';

/**
 * Renders a screen template into #app with a smooth CSS transition.
 * @param html - The HTML markup string to render.
 * @param onRendered - Optional callback executed after the DOM is updated.
 */
export function renderScreen(html: string, onRendered?: () => void): void {
  const app = document.getElementById('app');
  if (!app) return;
  app.classList.add('is-transitioning');
  setTimeout(() => {
    app.innerHTML = html;
    if (onRendered) onRendered();
    requestAnimationFrame(() => {
      app.classList.remove('is-transitioning');
    });
  }, 180);
}

/**
 * Shows or hides a modal dialog based on the visibility flag.
 * @param modalId - The DOM ID of the modal element.
 * @param isVisible - Whether the modal should be displayed.
 */
export function toggleModal(modalId: string, isVisible: boolean): void {
  const modal = document.getElementById(modalId);
  modal?.classList.toggle('hidden', !isVisible);
}

/**
 * Renders all memory cards onto the board and attaches the click listener.
 * @param memoryCards - The shuffled array of memory cards to display.
 * @param backfaceImagePath - The image path for the card backfaces.
 * @param onCardClick - The click event handler for the game board.
 */
export function renderGameBoard(
  memoryCards: MemoryCard[],
  backfaceImagePath: string,
  onCardClick: (e: MouseEvent) => void
): void {
  const board = document.getElementById('game-bord');
  if (!board) return;
  board.classList.remove('board-16', 'board-24', 'board-36');
  board.classList.add(`board-${memoryCards.length}`);
  board.innerHTML = memoryCards.map((card) => cardTemplate(card, backfaceImagePath)).join('');
  board.onclick = (e: MouseEvent): void => onCardClick(e);
}
