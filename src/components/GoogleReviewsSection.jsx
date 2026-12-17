import { useEffect, useState } from 'react';
import { Star, ExternalLink, PenLine } from 'lucide-react';
import { BRAND, GOOGLE_REVIEWS } from '../data/catalog';
import { fetchGoogleReviews } from '../services/api';

function GoogleGIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export default function GoogleReviewsSection() {
  const [data, setData] = useState({
    rating: 5.0,
    googleReviewsUrl: BRAND.googleReviewsUrl,
    googleWriteReviewUrl: BRAND.googleWriteReviewUrl,
    reviews: GOOGLE_REVIEWS,
  });

  useEffect(() => {
    let active = true;
    fetchGoogleReviews().then((result) => {
      if (active && result?.reviews?.length) {
        setData(result);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="section reviews-band" id="resenas">
      <div className="container">
        <div className="reviews-header">
          <div>
            <span className="eyebrow">Confianza Verificada</span>
            <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
              Reseñas en Google
            </h2>
            <p className="section-lead">
              Lo que opinan quienes ya confiaron sus piezas a {BRAND.name} en Medellín.
            </p>
          </div>

          <div className="google-summary-card">
            <div className="google-summary-top">
              <GoogleGIcon />
              <span className="google-score">{Number(data.rating || 5).toFixed(1)}</span>
              <div className="google-stars" aria-label="Calificación en Google">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={16} fill="#eab308" stroke="#eab308" />
                ))}
              </div>
            </div>

            <div className="google-summary-actions">
              <a
                href={data.googleReviewsUrl || BRAND.googleReviewsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-pill btn-pill-outline"
              >
                Ver en Google
                <ExternalLink size={14} />
              </a>
              <a
                href={data.googleWriteReviewUrl || BRAND.googleWriteReviewUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-pill btn-pill-primary"
              >
                <PenLine size={14} />
                Dejar reseña
              </a>
            </div>
          </div>
        </div>

        <div className="reviews-grid">
          {data.reviews.map((review) => (
            <article key={review.id} className="review-card">
              <div className="review-card-top">
                <div className="review-author">
                  <span className="review-avatar" aria-hidden="true">
                    {review.initials}
                  </span>
                  <div>
                    <strong>{review.author}</strong>
                    <small>{review.date}</small>
                  </div>
                </div>
                <GoogleGIcon />
              </div>

              <div className="google-stars" aria-label={`${review.rating} de 5 estrellas`}>
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star key={index} size={14} fill="#eab308" stroke="#eab308" />
                ))}
              </div>

              <p className="review-text">“{review.text}”</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
