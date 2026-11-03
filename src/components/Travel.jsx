import map from '../images/map.png';
import crabshack from '../images/crabshack.jpg';
import juavilla from '../images/juavilla.jpg';
import philipo from '../images/philipo.jpg';
import sgr from '../images/sgr.jpg';
import turtlebay from '../images/turtlebay.jpg';
import vascodagamma from '../images/vascodagamma.jpg';
import watamubeach from '../images/watamubeach.jpg';

const imageMap = {
  'crabshack.jpg': crabshack,
  'juavilla.jpg': juavilla,
  'philipo.jpg': philipo,
  'sgr.jpg': sgr,
  'turtlebay.jpg': turtlebay,
  'vascodagamma.jpg': vascodagamma,
  'watamubeach.jpg': watamubeach,
};

export default function Travel(props) {
  const src = imageMap[props.imageUrl] || map;

  return (
    <div className="travel--card">
      <div className="travel-img">
        <img src={src} alt="Travel Img" />
      </div>
      <div className="travel--content">
        <div className="travel--content_top">
          <img src={map} alt="Map Icon" />
          <h5 className="travel--content_top-location">{props.location}</h5>
          <a href={props.googleMapsUrl} rel="noreferrer" target="_blank" className="travel--content_link">
            View on Google Maps
          </a>
        </div>
        <h1 className="travel--title">{props.title}</h1>
        <h4 className="travel-dates">{props.startDate} - {props.endDate}</h4>
        <p className="travel--content-text">{props.description}</p>
        <hr />
      </div>
    </div>
  );
}
