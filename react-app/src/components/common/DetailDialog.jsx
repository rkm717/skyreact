import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

/** Modal built on the native <dialog>. Pass `detail` ({ title, text, category }) to open it, null to close. */
export default function DetailDialog({ detail, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (detail && !dialog.open) dialog.showModal();
    if (!detail && dialog.open) dialog.close();
  }, [detail]);

  const onBackdropClick = (event) => {
    if (event.target !== ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const outside =
      event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) onClose();
  };

  return (
    <dialog className="detail-dialog" ref={ref} aria-labelledby="dialog-title" onClose={onClose} onClick={onBackdropClick}>
      <button className="dialog-close" type="button" aria-label="Close details" onClick={onClose}>
        ×
      </button>
      <p className="eyebrow">{detail?.category || 'SkyView Technology'}</p>
      <h2 id="dialog-title">{detail?.title}</h2>
      <div>
        <p>{detail?.text}</p>
      </div>
      <Link className="button button-blue dialog-cta" to="/appointment" onClick={onClose}>
        Talk to our team <Icon name="arrow" />
      </Link>
    </dialog>
  );
}
