export function StarRating({
  rating,
  size = 20,
  className = "",
}: {
  rating: number;
  size?: number;
  className?: string;
}) {
  const stars = [1, 2, 3, 4, 5];
  const label =
    rating % 1 === 0
      ? `${rating} étoiles sur 5`
      : `${String(rating).replace(".", ",")} étoiles sur 5`;

  return (
    <span
      role="img"
      aria-label={label}
      className={`vxh-stars ${className}`.trim()}
      style={{ gap: 2 }}
    >
      {stars.map((n) => {
        if (n <= Math.floor(rating)) {
          return <Star key={n} size={size} fill="#FFB020" />;
        }
        if (n === Math.ceil(rating) && rating % 1 !== 0) {
          return <HalfStar key={n} size={size} />;
        }
        return (
          <Star
            key={n}
            size={size}
            fill={size >= 22 ? "rgba(255, 255, 255, 0.35)" : "#DCE6FF"}
          />
        );
      })}
    </span>
  );
}

function Star({ size, fill }: { size: number; fill: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} aria-hidden>
      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
    </svg>
  );
}

function HalfStar({ size }: { size: number }) {
  const fill = size >= 22 ? "#FFC93C" : "#FFB020";
  const empty = size >= 22 ? "rgba(255, 255, 255, 0.35)" : "#DCE6FF";
  return (
    <span
      className="vxh-star-half"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill={empty} aria-hidden>
        <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
      </svg>
      <span
        className="vxh-star-half-fill"
        style={{ width: size / 2, height: size }}
      >
        <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} aria-hidden>
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
        </svg>
      </span>
    </span>
  );
}

export function HeroStarBadge() {
  return (
    <span role="img" aria-label="4,5 étoiles sur 5" className="vxh-stars">
      {[1, 2, 3, 4].map((n) => (
        <svg key={n} width={15} height={15} viewBox="0 0 24 24" fill="#FFC93C" aria-hidden>
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
        </svg>
      ))}
      <span className="vxh-star-half" style={{ width: 15, height: 15 }}>
        <svg width={15} height={15} viewBox="0 0 24 24" fill="rgba(255, 255, 255, 0.35)" aria-hidden>
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
        </svg>
        <span className="vxh-star-half-fill" style={{ width: 7, height: 15 }}>
          <svg width={15} height={15} viewBox="0 0 24 24" fill="#FFC93C" aria-hidden>
            <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
          </svg>
        </span>
      </span>
    </span>
  );
}