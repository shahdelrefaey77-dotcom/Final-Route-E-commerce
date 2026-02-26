import { faStar, faStarHalfStroke } from "@fortawesome/free-solid-svg-icons";
import {
  faStar as faStarRegular
} from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Rating({ rating = 0 }: { rating: number }) {
  const getStarIcon = (index: number) => {
    const starPosition = index + 1;

    if (rating >= starPosition) {
      return faStar; // Full star
    } else if (rating >= starPosition - 0.5) {
      return faStarHalfStroke; // Half star
    } else {
      return faStarRegular; // Empty star
    }
  };

  return (
  <div className="flex items-center gap-1 text-yellow-400 shrink-0">
    {Array.from({ length: 5 }, (_, index) => (
      <FontAwesomeIcon
        key={index}
        icon={getStarIcon(index)}
        className="text-sm"
      />
    ))}
  </div>
);
}


export function calculateDistribution(average: number) {
  const distribution = [0, 0, 0, 0, 0];

  for (let star = 1; star <= 5; star++) {
    const distance = Math.abs(star - average);
    const weight = Math.max(0, 5 - distance * 2);
    distribution[star - 1] = weight;
  }

  const totalWeight = distribution.reduce((a, b) => a + b, 0);

  return distribution.map((value, index) => ({
    stars: index + 1,
    percentage: ((value / totalWeight) * 100).toFixed(0)
  }));
}