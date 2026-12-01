import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import PlaceCard from './components/PlaceCard';
import PlaceDetail from './components/PlaceDetail';
import AddPlaceForm from './components/AddPlaceForm';
import AddStopForm from './components/AddStopForm';
import { fetchPlace, fetchPlaces, fetchStatus } from './api';
import type { ApiStatus, Place, PlaceWithStops } from './types';

type View =
  | { name: 'list' }
  | { name: 'detail'; placeId: string }
  | { name: 'add-place' }
  | { name: 'add-stop'; placeId: string };

export default function App() {
  const [view, setView] = useState<View>({ name: 'list' });
  const [places, setPlaces] = useState<Place[]>([]);
  const [detail, setDetail] = useState<PlaceWithStops | null>(null);
  const [status, setStatus] = useState<ApiStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPlaces = useCallback(async () => {
    const data = await fetchPlaces();
    setPlaces(data);
  }, []);

  const loadDetail = useCallback(async (placeId: string) => {
    const data = await fetchPlace(placeId);
    setDetail(data);
  }, []);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchStatus(), fetchPlaces()])
      .then(([s, p]) => {
        setStatus(s);
        setPlaces(p);
        setError('');
      })
      .catch((err: unknown) => {
        setError(
          err instanceof Error
            ? err.message
            : 'Could not load places. Is the API running? (cd server && npm start)'
        );
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (view.name === 'detail') {
      setDetail(null);
      loadDetail(view.placeId).catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Could not load this place.');
      });
    }
  }, [view, loadDetail]);

  function openPlace(place: Place) {
    setView({ name: 'detail', placeId: place._id });
  }

  async function refreshAfterAdd() {
    await loadPlaces();
    setView({ name: 'list' });
  }

  async function refreshDetailAfterAdd(placeId: string) {
    await loadPlaces();
    await loadDetail(placeId);
    setView({ name: 'detail', placeId });
  }

  const detailPlace =
    view.name === 'add-stop'
      ? places.find((p) => p._id === view.placeId) ?? detail
      : null;

  return (
    <div className="App">
      <Navbar />

      {status?.mode === 'dev-fallback' && (
        <p className="banner">
          Dev fallback: showing seed data — nothing you add here is saved
          until MongoDB is connected. See the README.
        </p>
      )}
      {error && <p className="form--error page--error">{error}</p>}

      {loading ? (
        <p className="loading">Loading places…</p>
      ) : view.name === 'list' ? (
        <main>
          <div className="places--header">
            <h1 className="places--title">Exciting places visited</h1>
            <button
              type="button"
              className="btn"
              onClick={() => setView({ name: 'add-place' })}
            >
              + Add a place
            </button>
          </div>
          <div className="places--grid">
            {places.map((place) => (
              <PlaceCard key={place._id} place={place} onOpen={openPlace} />
            ))}
          </div>
          {places.length === 0 && (
            <p className="loading">No places yet — add the first one.</p>
          )}
        </main>
      ) : view.name === 'detail' ? (
        detail ? (
          <PlaceDetail
            place={detail}
            onBack={() => setView({ name: 'list' })}
            onAddStop={() => setView({ name: 'add-stop', placeId: detail._id })}
          />
        ) : (
          <p className="loading">Loading place…</p>
        )
      ) : view.name === 'add-place' ? (
        <main className="form--wrap">
          <AddPlaceForm
            onCreated={refreshAfterAdd}
            onCancel={() => setView({ name: 'list' })}
          />
        </main>
      ) : detailPlace ? (
        <main className="form--wrap">
          <AddStopForm
            place={detailPlace}
            onCreated={() => refreshDetailAfterAdd(detailPlace._id)}
            onCancel={() => setView({ name: 'detail', placeId: detailPlace._id })}
          />
        </main>
      ) : (
        <p className="loading">Loading place…</p>
      )}
    </div>
  );
}
