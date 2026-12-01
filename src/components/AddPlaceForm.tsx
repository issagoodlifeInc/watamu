import { useState } from 'react';
import type { FormEvent } from 'react';
import { createPlace, uploadPhoto } from '../api';

export default function AddPlaceForm({
  onCreated,
  onCancel,
}: {
  onCreated: () => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState('');
  const [region, setRegion] = useState('');
  const [country, setCountry] = useState('Kenya');
  const [description, setDescription] = useState('');
  const [googleMapsUrl, setGoogleMapsUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [uploadNote, setUploadNote] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setUploadNote('');
    if (!name.trim()) {
      setError('A place name is required.');
      return;
    }
    setSaving(true);
    try {
      let coverImageUrl = imageUrl.trim();
      if (file) {
        try {
          coverImageUrl = await uploadPhoto(file);
        } catch (err) {
          // Photo upload is not configured — fall back to the image URL
          // field instead of failing the whole form.
          setUploadNote(
            err instanceof Error
              ? err.message
              : 'Photo upload is not available right now.'
          );
        }
      }
      await createPlace({
        name: name.trim(),
        region: region.trim(),
        country: country.trim() || 'Kenya',
        description: description.trim(),
        coverImageUrl,
        googleMapsUrl: googleMapsUrl.trim(),
      });
      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the place.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2 className="form--title">Add a place</h2>
      {error && <p className="form--error">{error}</p>}
      {uploadNote && <p className="form--note">{uploadNote}</p>}

      <label className="form--label">
        Place name *
        <input
          className="form--input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Watamu"
          required
        />
      </label>
      <label className="form--label">
        Region
        <input
          className="form--input"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          placeholder="e.g. Kilifi County"
        />
      </label>
      <label className="form--label">
        Country
        <input
          className="form--input"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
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
        Cover photo — upload a file
        <input
          className="form--input"
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
      </label>
      <label className="form--label">
        …or paste a cover photo URL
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
          {saving ? 'Saving…' : 'Save place'}
        </button>
        <button type="button" className="btn btn--secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
