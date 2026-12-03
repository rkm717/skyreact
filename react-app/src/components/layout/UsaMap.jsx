import { useNavigate } from 'react-router-dom';
import usaStates from '../../data/usaStates.js';

function pinPath(x, y) {
  // Teardrop: tip at (x, y), round head centred at (x, y - 17).
  return `M ${x} ${y} C ${x - 3} ${y - 6}, ${x - 9} ${y - 11}, ${x - 9} ${y - 17} A 9 9 0 1 1 ${x + 9} ${y - 17} C ${x + 9} ${y - 11}, ${x + 3} ${y - 6}, ${x} ${y} Z`;
}

/**
 * Footer map. `highlighted` is the id of the location currently hovered/focused
 * (in the map or in the footer list); `onHighlight` reports changes back.
 */
export default function UsaMap({ highlighted, onHighlight, locations }) {
  const navigate = useNavigate();
  const activeState = locations.find((loc) => loc.id === highlighted)?.stateCode;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 960 600"
      width="100%"
      height="100%"
      className="usa-map-svg"
    >
      <defs>
        <filter id="pin-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="pin-pulse" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5" result="glow" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="pin-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3cd2ff" />
          <stop offset="100%" stopColor="#0077ed" />
        </linearGradient>
      </defs>

      <g className="map-states-group" aria-hidden="true">
        {usaStates.map((state) => (
          <path
            key={state.code}
            id={`state-${state.code}`}
            className={`state-path state-${state.code}${state.code === activeState ? ' state-active' : ''}`}
            d={state.d}
          />
        ))}
      </g>

      <g className="map-pins-layer">
        {locations.map((loc) => {
          const { x, y } = loc;
          const go = () => navigate(loc.to);
          return (
            <g
              key={loc.id}
              className={`map-pin-group location-pin ${loc.id}${highlighted === loc.id ? ' is-highlighted' : ''}`}
              role="link"
              tabIndex={0}
              aria-label={`${loc.name}, ${loc.state}`}
              onMouseEnter={() => onHighlight(loc.id)}
              onMouseLeave={() => onHighlight(null)}
              onFocus={() => onHighlight(loc.id)}
              onBlur={() => onHighlight(null)}
              onClick={go}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  go();
                }
              }}
            >
              <circle cx={x} cy={y - 16} r="18" className="pin-aura" />
              <circle cx={x} cy={y} r="2.5" className="pin-anchor" />
              <path className="pin-marker" d={pinPath(x, y)} />
              <circle cx={x} cy={y - 17} r="3" className="pin-core-dot" />
              <g className="pin-label-group">
                <rect className="pin-label-bg" x={x - 34} y={y - 44} width="68" height="20" rx="4" />
                <text className="pin-label-text" x={x} y={y - 34}>
                  {loc.name}
                </text>
              </g>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
