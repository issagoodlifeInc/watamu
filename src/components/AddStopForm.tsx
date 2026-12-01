import { useState } from 'react';
import type { FormEvent } from 'react';
import { createStop, uploadPhoto } from '../api';
import type { Place } from '../types';

export default function AddStopForm({
  place,
  onCreated,
  onCancel,
}: {
  place: Place;
  onCreated: () => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [googleMapsUrl, setGoogleMapsUrl] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [uploadNote, setUploadNote] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setUploadNote('');
    if (!title.trim()) {
      setError('A stop title is required.');
      return;
    }
    setSaving(true);
    try {
      let finalImageUrl = imageUrl.trim();
      if (file) {
        try {
          finalImageUrl = await uploadPhoto(file);
        } catch (err) {
          setUploadNote(
            err instanceof Error
              ? err.message
              : 'Photo upload is not available right now.'
          );
        }
      }
      await createStop(place._id, {
        title: title.trim(),
        location: location.trim(),
        googleMapsUrl: googleMapsUrl.trim(),
        startDate: startDate.trim(),
        endDate: endDate.trim(),
        description: description.trim(),
        imageUrl: finalImageUrl,
      });
      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the stop.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2 className="form--title">Add a stop to {place.name}</h2>
      {error && <p className="form--error">{error}</p>}
      {uploadNote && <p className="form--note">{uploadNote}</p>}

      <label className="form--label">
        Title *
        <input
          className="form--input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Turtle Bay Resort"
          required
        />
      </label>
      <label className="form--label">
        Location
        <input
          className="form--input"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="e.g. Watamu"
        />
      </label>
      <label className="form--label">
        Start date
        <input
          className="form--input"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          placeholder="e.g. 31 May, 2022"
        />
      </label>
      <label className="form--label">
        End date
        <input
          className="form--input"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          placeholder="e.g. 31 May, 2022"
        />
      </label>
      <label className="form--label">
        Description
        <textarea
          className="form--input"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
      </label>
      <label className="form--label">
        Google Maps link
        <input
          className="form--input"
          value={googleMapsUrl}
          onChange={(e) => setGoogleMapsUrl(e.target.value)}
          placeholder="https://www.google.com/maps/…"
        />
      </label>
      <label className="form--label">
        Photo — upload a file
        <input
          className="form--input"
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
      </label>
      <label className="form--label">
        …or paste a photo URL
        <input
          className="form--input"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="https://…"
        />
      </label>
      <p className="form--hint">
        If photo upload is not set up yet, paste an image URL instead — the
        file upload will be ignored with a note.
      </p>

      <div className="form--actions">
        <button type="submit" className="btn" disabled={saving}>
          {saving ? 'Saving…' : 'Save stop'}
        </button>
        <button type="button" className="btn btn--secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
