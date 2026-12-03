import { MediaField } from './MediaPicker.jsx';

/*
 * A form generated from a JSON document (site settings). Strings become text inputs,
 * long strings text areas, image fields an image picker, lists can be added to,
 * reordered and removed.
 */

const IMAGE_KEY = /(^|[a-z])(image|photo|logo|icon|thumb|src)$/i;
const LONG_KEY = /(text|quote|bio|about|answer|description|excerpt|subtitle)$/i;

const humanize = (key) =>
  String(key)
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/^./, (c) => c.toUpperCase());

/** Empty copy of a list item, used for "Add". */
function blankLike(sample) {
  if (Array.isArray(sample)) return [];
  if (sample && typeof sample === 'object') return Object.fromEntries(Object.entries(sample).map(([k, v]) => [k, blankLike(v)]));
  if (typeof sample === 'number') return 0;
  if (typeof sample === 'boolean') return false;
  if (sample === null) return null;
  return '';
}

const itemTitle = (item, index) => {
  if (item && typeof item === 'object') {
    const t = item.label || item.name || item.title || item.question || (Array.isArray(item.lines) && item.lines.join(' ')) || item.id;
    if (t) return String(t);
  }
  if (typeof item === 'string' && item) return item.length > 60 ? `${item.slice(0, 60)}…` : item;
  return `Item ${index + 1}`;
};

export default function JsonEditor({ value, onChange, labels = {}, hints = {} }) {
  return <ObjectFields value={value} onChange={onChange} path="" labels={labels} hints={hints} />;
}

function ObjectFields({ value, onChange, path, labels, hints }) {
  return (
    <div className="admin-json-object">
      {Object.entries(value || {}).map(([key, v]) => (
        <JsonField
          key={key}
          name={key}
          path={path ? `${path}.${key}` : key}
          value={v}
          labels={labels}
          hints={hints}
          onChange={(next) => onChange({ ...value, [key]: next })}
        />
      ))}
    </div>
  );
}

function JsonField({ name, path, value, onChange, labels, hints }) {
  const genericPath = path.replace(/\.\d+/g, '.*');
  const label = labels[genericPath] || labels[name] || humanize(name);
  const hint = hints[genericPath] || hints[name];

  if (Array.isArray(value)) {
    return (
      <fieldset className="admin-json-list">
        <legend>{label}</legend>
        {hint && <p className="admin-hint">{hint}</p>}
        <ListItems value={value} onChange={onChange} path={path} labels={labels} hints={hints} />
      </fieldset>
    );
  }
  if (value && typeof value === 'object') {
    return (
      <fieldset className="admin-json-group">
        <legend>{label}</legend>
        {hint && <p className="admin-hint">{hint}</p>}
        <ObjectFields value={value} onChange={onChange} path={path} labels={labels} hints={hints} />
      </fieldset>
    );
  }
  if (typeof value === 'boolean') {
    return (
      <label className="admin-check">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} /> {label}
      </label>
    );
  }
  if (typeof value === 'number') {
    return (
      <label className="admin-field">
        <span>{label}</span>
        <input className="admin-input" type="number" value={value} onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))} />
        {hint && <small className="admin-hint">{hint}</small>}
      </label>
    );
  }
  if (IMAGE_KEY.test(name) && (value === '' || value === null || /^(%UPLOADS%|https?:|\/)/.test(String(value)))) {
    return (
      <div className="admin-field">
        <span>{label}</span>
        <MediaField value={value || ''} onChange={onChange} />
        {hint && <small className="admin-hint">{hint}</small>}
      </div>
    );
  }
  const text = value == null ? '' : String(value);
  const long = LONG_KEY.test(name) || text.length > 90 || text.includes('\n');
  return (
    <label className="admin-field">
      <span>{label}</span>
      {long ? (
        <textarea className="admin-input" rows={Math.min(10, Math.max(3, Math.ceil(text.length / 90)))} value={text} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className="admin-input" type="text" value={text} onChange={(e) => onChange(e.target.value)} />
      )}
      {hint && <small className="admin-hint">{hint}</small>}
    </label>
  );
}

function ListItems({ value, onChange, path, labels, hints }) {
  const move = (from, to) => {
    if (to < 0 || to >= value.length) return;
    const next = [...value];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  };
  const remove = (i) => {
    if (window.confirm(`Remove “${itemTitle(value[i], i)}”?`)) onChange(value.filter((_, j) => j !== i));
  };
  const add = () => onChange([...value, value.length ? blankLike(value[value.length - 1]) : '']);
  const primitive = value.every((v) => typeof v !== 'object' || v === null);

  return (
    <div className="admin-json-items">
      {value.map((item, i) => {
        const controls = (
          <div className="admin-item-controls">
            <button type="button" className="admin-icon-btn" title="Move up" disabled={i === 0} onClick={() => move(i, i - 1)}>
              ↑
            </button>
            <button type="button" className="admin-icon-btn" title="Move down" disabled={i === value.length - 1} onClick={() => move(i, i + 1)}>
              ↓
            </button>
            <button type="button" className="admin-icon-btn is-danger" title="Remove" onClick={() => remove(i)}>
              ✕
            </button>
          </div>
        );
        const set = (next) => onChange(value.map((v, j) => (j === i ? next : v)));
        if (primitive) {
          return (
            <div className="admin-json-row" key={i}>
              <JsonField name={String(i)} path={`${path}.${i}`} value={item} onChange={set} labels={{ ...labels, [`${path.replace(/\.\d+/g, '.*')}.*`]: `${i + 1}.` }} hints={{}} />
              {controls}
            </div>
          );
        }
        return (
          <details className="admin-json-item" key={i}>
            <summary>
              <span>{itemTitle(item, i)}</span>
              {controls}
            </summary>
            <div className="admin-json-item-body">
              {item && typeof item === 'object' ? (
                <ObjectFields value={item} onChange={set} path={`${path}.${i}`} labels={labels} hints={hints} />
              ) : (
                <JsonField name={String(i)} path={`${path}.${i}`} value={item} onChange={set} labels={labels} hints={hints} />
              )}
            </div>
          </details>
        );
      })}
      <button type="button" className="admin-btn admin-btn-small" onClick={add}>
        + Add
      </button>
    </div>
  );
}
