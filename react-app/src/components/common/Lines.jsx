import { Fragment } from 'react';

/**
 * Renders text split over several lines with <br />. A space is kept before each
 * break, so words stay separated when small-screen CSS hides the <br>.
 */
export default function Lines({ lines }) {
  return lines.map((line, index) => (
    <Fragment key={index}>
      {line}
      {index < lines.length - 1 && (
        <>
          {' '}
          <br />
        </>
      )}
    </Fragment>
  ));
}
