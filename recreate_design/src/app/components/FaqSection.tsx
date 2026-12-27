import { FAQ_ITEMS } from '../data/marketing';

/** Shared FAQ block (homepage and future buyer pages). Answers stay in the DOM for crawlers. */
export function FaqSection() {
  return (
    <section className="n-section n-section--alt" id="faq">
      <div className="n-wrap n-faq reveal">
        <div className="n-head">
          <h2 className="n-h2">FAQ</h2>
        </div>
        <div className="n-faq__list">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="n-faq__item" open>
              <summary className="n-faq__q">{item.question}</summary>
              <p className="n-copy n-faq__a">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}