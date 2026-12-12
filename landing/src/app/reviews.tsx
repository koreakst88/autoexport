import { clientReviews } from "../data/studio";
import { ArrowUpRight } from "./icons";

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="section section-compact reviews-section"
      aria-labelledby="reviews-title"
    >
      <div className="container">
        <div className="section-head">
          <div className="section-head-copy">
            <h2 id="reviews-title">Отзывы клиентов</h2>
          </div>
        </div>

        <div className="reviews-grid">
          {clientReviews.map(({ project, category, quote, href, voice }, index) => (
            <figure className="review-card" key={quote}>
              <figcaption className="review-head">
                <div>
                  <strong translate="no">{project}</strong>
                  <span>{category}</span>
                </div>
                {href && <a
                  className="review-project-link"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Открыть проект ${project}`}
                >
                  <ArrowUpRight />
                </a>}
              </figcaption>

              {quote ? <blockquote className="review-quote">«{quote}»</blockquote> : null}

              {voice ? (
                <div className="review-voice">
                  <p>Голосовое сообщение из переписки</p>
                  <audio
                    controls
                    preload="none"
                    aria-label="Голосовое сообщение по проекту Честный пригон"
                  >
                    {index === 1 ? (
                      <source src="/reviews/chestny-prigon-followup.ogg" type="audio/ogg; codecs=opus" />
                    ) : (
                      <>
                        <source src="/reviews/chestny-prigon.m4a" type="audio/mp4" />
                        <source src="/reviews/chestny-prigon.ogg" type="audio/ogg" />
                      </>
                    )}
                    <a href={index === 1 ? "/reviews/chestny-prigon-followup.ogg" : "/reviews/chestny-prigon.m4a"}>Открыть аудиозапись</a>
                  </audio>
                </div>
              ) : null}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
