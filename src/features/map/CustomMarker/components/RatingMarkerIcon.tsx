import { getCO2RatingColor } from '@/shared/utils/getRatingColor';

function RatingMarkerIcon({ rating }: { rating: number }) {
  const formattedRating = rating.toFixed(1);
  const ratingColor = getCO2RatingColor(rating);

  return (
    <div className="relative">
      <svg
        width="36"
        height="52"
        viewBox="0 0 36 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 0C8.059 0 0 8.059 0 18C0 27.941 18 52 18 52C18 52 36 27.941 36 18C36 8.059 27.941 0 18 0Z"
          fill={ratingColor}
          fillOpacity={0.5}
        />
        <circle cx="18" cy="18" r="12" fill="white" />
      </svg>
      <span className="absolute top-2.25 left-0 w-full text-center font-bold text-black">
        {formattedRating}
      </span>
    </div>
  );
}

export default RatingMarkerIcon;
