import { Suspense } from 'react';
import usePageBehaviors from '../../hooks/usePageBehaviors.js';

// Rendered next to the lazily loaded page, so its effect runs once the markup exists.
function Behaviors() {
  usePageBehaviors();
  return null;
}

export default function InnerPage({ Component }) {
  return (
    <Suspense fallback={null}>
      <Component />
      <Behaviors />
    </Suspense>
  );
}
