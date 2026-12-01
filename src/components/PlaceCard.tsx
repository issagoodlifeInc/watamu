import { resolveImageUrl } from './Travel';
import type { Place } from '../types';

export default function PlaceCard({
  place,
  onOpen,
}: {
  place: Place;
  onOpen: (place: Place) => void;
}) {
  const cover = place.coverImageUrl ? resolveImageUrl(place.coverImageUrl) : '';
  const stopCount = place.stopCount ?? 0;

  return (
    <button
      type="button"
      className="place--card"
      onClick={() => onOpen(place)}
      aria-label={`Open ${place.name}`}
    >
      {cover && (
        <div className="place--img">
          <img src={cover} alt={place.name} />
        </div>
      )}
      <div className="place--content">
        <h2 className="place--title">{place.name}</h2>
        <p className="place--location">
          {[place.region, place.country].filter(Boolean).join(', ')}
        </p>
        {place.description && (
          <p className="place--description">{place.description}</p>
        )}
        {place.isPlaceholder ? (
          <p className="place--note">Details to be added — open it to add stops and photos.</p>
        ) : (
          <p className="place--note">
            {stopCount} {stopCount === 1 ? 'stop' : 'stops'}
          </p>
        )}
        <span className="place--cta">View place →</span>
      </div>
    </button>
  );
}
