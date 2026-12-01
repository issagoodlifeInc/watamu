import map from '../images/map.png';
import crabshack from '../images/crabshack.jpg';
import juavilla from '../images/juavilla.jpg';
import philipo from '../images/philipo.jpg';
import sgr from '../images/sgr.jpg';
import turtlebay from '../images/turtlebay.jpg';
import vascodagamma from '../images/vascodagamma.jpg';
import watamubeach from '../images/watamubeach.jpg';
import type { Stop } from '../types';

// The seeded Watamu photos are local files bundled with the app.
// A full URL (e.g. a Cloudinary URL from an upload) is used as-is.
const imageMap: Record<string, string> = {
  'crabshack.jpg': crabshack,
  'juavilla.jpg': juavilla,
  'philipo.jpg': philipo,
  'sgr.jpg': sgr,
  'turtlebay.jpg': turtlebay,
  'vascodagamma.jpg': vascodagamma,
  'watamubeach.jpg': watamubeach,
};

export function resolveImageUrl(imageUrl: string): string {
  if (!imageUrl) return map;
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
    return imageUrl;
  }
  return imageMap[imageUrl] || map;
}

export default function Travel({ stop }: { stop: Stop }) {
  const src = resolveImageUrl(stop.imageUrl);
  const dates =
    stop.startDate && stop.endDate
      ? `${stop.startDate} - ${stop.endDate}`
      : stop.startDate || stop.endDate || '';

  return (
    <div className="travel--card">
      <div className="travel-img">
        <img src={src} alt={stop.title} />
      </div>
      <div className="travel--content">
        <div className="travel--content_top">
          <img src={map} alt="Map Icon" />
          <h5 className="travel--content_top-location">{stop.location}</h5>
          {stop.googleMapsUrl && (
            <a
              href={stop.googleMapsUrl}
              rel="noreferrer"
              target="_blank"
              className="travel--content_link"
            >
              View on Google Maps
            </a>
          )}
        </div>
        <h1 className="travel--title">{stop.title}</h1>
        {dates && <h4 className="travel-dates">{dates}</h4>}
        <p className="travel--content-text">{stop.description}</p>
        <hr />
      </div>
    </div>
  );
}
