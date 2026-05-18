import React, { useState, useRef } from 'react';
import type { ImageItem } from '../types';
import { generateId, fileToDataUrl, validateImageUrl } from '../utils/gameUtils';

interface GalleryProps {
  images: ImageItem[];
  onAdd: (img: ImageItem) => void;
  onRemove: (id: string) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ images, onAdd, onRemove }) => {
  const [search, setSearch]     = useState('');
  const [tagFilter, setTagFilter] = useState<string>('all');
  const [urlInput, setUrlInput]   = useState('');
  const [nameInput, setNameInput] = useState('');
  const [tagInput, setTagInput]   = useState('');
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');
  const [deleteId, setDeleteId]   = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const allTags = Array.from(new Set(images.flatMap(i => i.tags))).sort();

  const filtered = images.filter(img => {
    const q = search.toLowerCase();
    const matchSearch = !q || img.name.toLowerCase().includes(q) || img.tags.some(t => t.includes(q));
    const matchTag = tagFilter === 'all' || img.tags.includes(tagFilter);
    return matchSearch && matchTag;
  });

  const handleUrlAdd = async () => {
    if (!urlInput.trim()) return;
    setLoading(true); setError('');
    const valid = await validateImageUrl(urlInput.trim());
    if (!valid) { setError('Image URL could not be loaded. Please check the URL.'); setLoading(false); return; }
    const tags = tagInput.split(',').map(t => t.trim()).filter(Boolean);
    onAdd({ id: generateId(), src: urlInput.trim(), name: nameInput || 'Image', tags, addedAt: Date.now(), isCustom: true });
    setUrlInput(''); setNameInput(''); setTagInput(''); setLoading(false);
  };

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setLoading(true); setError('');
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) { setError(`${file.name} is not an image`); continue; }
      if (file.size > 5 * 1024 * 1024) { setError('File exceeds 5 MB limit'); continue; }
      const dataUrl = await fileToDataUrl(file);
      const tags = tagInput.split(',').map(t => t.trim()).filter(Boolean);
      onAdd({ id: generateId(), src: dataUrl, name: file.name.replace(/\.[^.]+$/, ''), tags: tags.length ? tags : ['uploaded'], addedAt: Date.now(), isCustom: true });
    }
    setLoading(false);
  };

  return (
    <div className="fade-in" style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1rem' }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h2 className="gradient-text" style={{ fontSize: '1.6rem', fontWeight: 800 }}>🖼️ Image Gallery</h2>
        <p style={{ color: '#64748b', fontSize: '0.85rem', marginTop: 4 }}>{images.length} images · used as memory cards</p>
      </div>

      {/* Upload Panel */}
      <div style={{
        background: 'rgba(18,18,26,0.7)', backdropFilter: 'blur(12px)',
        border: '1px solid rgba(42,42,61,0.8)', borderRadius: 16, padding: 20, marginBottom: 24,
      }}>
        <h3 style={{ fontWeight: 700, marginBottom: 16, fontSize: '1rem' }}>➕ Add Images</h3>

        {/* Drop Zone */}
        <div
          onDragOver={e => { e.preventDefault(); }}
          onDrop={e => { e.preventDefault(); handleFileUpload(e.dataTransfer.files); }}
          onClick={() => fileRef.current?.click()}
          style={{
            border: '2px dashed rgba(124,58,237,0.4)', borderRadius: 12,
            padding: '32px 20px', textAlign: 'center', cursor: 'pointer',
            marginBottom: 16, transition: 'border-color 0.2s, background 0.2s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(124,58,237,0.8)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(124,58,237,0.4)'; }}
        >
          <div style={{ fontSize: '2rem', marginBottom: 8 }}>📂</div>
          <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Drop images here or click to browse</div>
          <div style={{ color: '#64748b', fontSize: '0.75rem', marginTop: 4 }}>PNG, JPG, GIF, WebP · max 5 MB each</div>
          <input ref={fileRef} type="file" accept="image/*" multiple style={{ display: 'none' }}
            onChange={e => handleFileUpload(e.target.files)} />
        </div>

        {/* URL input row */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            id="input-image-url"
            className="input-focus"
            value={urlInput}
            onChange={e => setUrlInput(e.target.value)}
            placeholder="Or paste image URL…"
            style={{ flex: 2, minWidth: 200, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(42,42,61,0.9)', borderRadius: 8, padding: '8px 12px', color: '#e2e8f0', fontSize: '0.85rem' }}
          />
          <input
            id="input-image-name"
            className="input-focus"
            value={nameInput}
            onChange={e => setNameInput(e.target.value)}
            placeholder="Name (optional)"
            style={{ flex: 1, minWidth: 140, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(42,42,61,0.9)', borderRadius: 8, padding: '8px 12px', color: '#e2e8f0', fontSize: '0.85rem' }}
          />
          <input
            id="input-image-tags"
            className="input-focus"
            value={tagInput}
            onChange={e => setTagInput(e.target.value)}
            placeholder="Tags: nature, animal…"
            style={{ flex: 1, minWidth: 140, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(42,42,61,0.9)', borderRadius: 8, padding: '8px 12px', color: '#e2e8f0', fontSize: '0.85rem' }}
          />
          <button
            id="btn-add-image"
            onClick={handleUrlAdd}
            disabled={loading}
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              border: 'none', borderRadius: 8, color: '#fff', padding: '8px 20px',
              cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 700, fontSize: '0.85rem',
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? '⏳' : '+ Add'}
          </button>
        </div>
        {error && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: 10 }}>⚠️ {error}</p>}
      </div>

      {/* Search & Filter */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          id="input-gallery-search"
          className="input-focus"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍 Search images or tags…"
          style={{ flex: 1, minWidth: 200, background: 'rgba(18,18,26,0.7)', border: '1px solid rgba(42,42,61,0.8)', borderRadius: 10, padding: '9px 14px', color: '#e2e8f0', fontSize: '0.85rem' }}
        />
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button key="all" onClick={() => setTagFilter('all')} style={{ padding: '6px 14px', borderRadius: 8, fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', border: tagFilter === 'all' ? '1px solid rgba(124,58,237,0.6)' : '1px solid rgba(42,42,61,0.8)', background: tagFilter === 'all' ? 'rgba(124,58,237,0.25)' : 'rgba(255,255,255,0.05)', color: tagFilter === 'all' ? '#c4b5fd' : '#64748b' }}>All</button>
          {allTags.slice(0, 8).map(tag => (
            <button key={tag} onClick={() => setTagFilter(tag === tagFilter ? 'all' : tag)} style={{ padding: '6px 14px', borderRadius: 8, fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', border: tagFilter === tag ? '1px solid rgba(124,58,237,0.6)' : '1px solid rgba(42,42,61,0.8)', background: tagFilter === tag ? 'rgba(124,58,237,0.25)' : 'rgba(255,255,255,0.05)', color: tagFilter === tag ? '#c4b5fd' : '#64748b' }}>
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#64748b' }}>
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>🔍</div>
          <p>No images match your search.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 14 }}>
          {filtered.map(img => (
            <div
              key={img.id}
              className="img-card-hover"
              style={{
                background: 'rgba(18,18,26,0.7)', borderRadius: 14,
                border: '1px solid rgba(42,42,61,0.8)', overflow: 'hidden',
                position: 'relative',
              }}
            >
              <img
                src={img.src}
                alt={img.name}
                style={{ width: '100%', height: 140, objectFit: 'cover', display: 'block' }}
                loading="lazy"
                onError={e => { (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'180\' height=\'140\'%3E%3Crect fill=\'%231a1a28\' width=\'180\' height=\'140\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' text-anchor=\'middle\' dy=\'0.3em\' font-size=\'14\'%3E⚠ Error%3C/text%3E%3C/svg%3E'; }}
              />
              <div style={{ padding: '10px 12px' }}>
                <div style={{ fontWeight: 600, fontSize: '0.82rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{img.name}</div>
                <div style={{ marginTop: 6, display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                  {img.tags.slice(0, 3).map(tag => (
                    <span key={tag} style={{ fontSize: '0.65rem', padding: '2px 7px', borderRadius: 4, background: 'rgba(124,58,237,0.15)', color: '#a78bfa', border: '1px solid rgba(124,58,237,0.25)' }}>{tag}</span>
                  ))}
                </div>
              </div>
              {/* Remove button (custom images only) */}
              {img.isCustom && (
                <button
                  onClick={() => setDeleteId(img.id)}
                  aria-label={`Remove ${img.name}`}
                  style={{
                    position: 'absolute', top: 8, right: 8,
                    background: 'rgba(239,68,68,0.85)', border: 'none', borderRadius: '50%',
                    width: 26, height: 26, cursor: 'pointer', color: '#fff', fontWeight: 700,
                    fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >✕</button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Confirm delete modal */}
      {deleteId && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
        }}>
          <div style={{
            background: '#12121a', border: '1px solid rgba(42,42,61,0.9)', borderRadius: 16,
            padding: 32, textAlign: 'center', maxWidth: 360, width: '90%',
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>🗑️</div>
            <h3 style={{ marginBottom: 8 }}>Remove Image?</h3>
            <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: 24 }}>This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button onClick={() => setDeleteId(null)} style={{ padding: '8px 24px', borderRadius: 8, border: '1px solid rgba(42,42,61,0.8)', background: 'transparent', color: '#e2e8f0', cursor: 'pointer', fontWeight: 600 }}>Cancel</button>
              <button onClick={() => { onRemove(deleteId); setDeleteId(null); }} style={{ padding: '8px 24px', borderRadius: 8, border: 'none', background: '#ef4444', color: '#fff', cursor: 'pointer', fontWeight: 700 }}>Remove</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
