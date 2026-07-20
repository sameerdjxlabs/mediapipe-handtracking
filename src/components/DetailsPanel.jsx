import { CAROUSEL_IMAGES, CAROUSEL_ITEMS } from '../constants';

/**
 * Right-side details panel. Opens and closes on double-pinch, or via ✕ button.
 */
export function DetailsPanel({ isOpen, activeItemIndex, onClose }) {
  const itemData = CAROUSEL_ITEMS[activeItemIndex % CAROUSEL_ITEMS.length];
  const imageUrl = CAROUSEL_IMAGES[activeItemIndex % CAROUSEL_IMAGES.length];

  return (
    <aside
      className={`details-panel${isOpen ? ' details-panel--open' : ''}`}
      aria-hidden={!isOpen}
    >
      <div className="details-panel__inner">
        <header className="details-panel__header">
          <div className="details-panel__header-top">
            <span className="details-panel__badge">Item {activeItemIndex + 1}</span>
            <button
              type="button"
              className="details-panel__close"
              onClick={onClose}
              aria-label="Close details panel"
            >
              ✕
            </button>
          </div>
          <h2 className="details-panel__title">{itemData.title}</h2>
          <p className="details-panel__subtitle">{itemData.subtitle}</p>
        </header>

        <div className="details-panel__image-wrap">
          <img src={imageUrl} alt={itemData.title} className="details-panel__image" />
        </div>

        <p className="details-panel__description">{itemData.description}</p>

        <div className="details-panel__tags">
          {itemData.tags.map((tag) => (
            <span key={tag} className="details-panel__tag">{tag}</span>
          ))}
        </div>

        <p className="details-panel__hint">Double-pinch or ✕ to close</p>
      </div>
    </aside>
  );
}
