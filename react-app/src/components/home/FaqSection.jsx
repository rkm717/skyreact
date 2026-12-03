import { useState } from 'react';
import { faqs } from '../../data/home.js';

export default function FaqSection() {
  // Only one answer open at a time.
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="faq-section section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div>
          <p className="eyebrow">Frequently Asked Questions</p>
          <h2 id="faq-title">
            Managed Service <br />
            Provider: Frequently <br />
            Asked Questions
          </h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              open={openIndex === i}
              onToggle={(event) => {
                if (event.currentTarget.open) setOpenIndex(i);
                else if (openIndex === i) setOpenIndex(null);
              }}
            >
              <summary>
                {faq.question}
                <span className="faq-plus" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                {faq.answer.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
