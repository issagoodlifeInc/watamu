import Travel from './Travel';
import type { PlaceWithStops } from '../types';

export default function PlaceDetail({
  place,
  onBack,
  onAddStop,
}: {
  place: PlaceWithStops;
  onBack: () => void;
  onAddStop: () => void;
}) {
  return (
    <div>
      <div className="detail--actions">
        <button type="button" className="btn btn--secondary" onClick={onBack}>
          ← All places
        </button>
        <button type="button" className="btn" onClick={onAddStop}>
          + Add a stop
        </button>
      </div>

      <header className="detail--header">
        <h1 className="detail--title">{place.name}</h1>
        <p className="place--location">
          {[place.region, place.country].filter(Boolean).join(', ')}
        </p>
        {place.googleMapsUrl && (
          <a
            href={place.googleMapsUrl}
            rel="noreferrer"
            target="_blank"
            className="travel--content_link"
          >
            View on Google Maps
          </a>
        )}
        {place.description && (
          <p className="detail--description">{place.description}</p>
        )}
      </header>

      {place.isPlaceholder && place.stops.length === 0 && (
        <p className="place--note detail--placeholder">
          Details to be added — no stops or photos yet. Use “Add a stop”
          above to start filling this place in.
        </p>
      )}

      <main className="container">
        {place.stops.map((stop) => (
          <Travel key={stop._id} stop={stop} />
        ))}
      </main>
    </div>
  );
}
