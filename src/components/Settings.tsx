import React from 'react';
import type { AppSettings, Difficulty } from '../types';
import { exportData, importData } from '../utils/storage';
import type { AppData } from '../types';

interface SettingsProps {
  settings: AppSettings;
  appData: AppData;
  onUpdate: (s: Partial<AppSettings>) => void;
  onImport: (data: AppData) => void;
  onClearLeaderboard: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ settings, appData, onUpdate, onImport, onClearLeaderboard }) => {
  const [importError, setImportError] = React.useState('');
  const [saved, setSaved] = React.useState(false);
  const fileRef = React.useRef<HTMLInputElement>(null);

  const handleImport = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setImportError('');
    try {
      const data = await importData(files[0]);
      onImport(data);
      setSaved(true); setTimeout(() => setSaved(false), 2000);
    } catch (e: any) {
      setImportError(e.message);
    }
  };

  const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 0', borderBottom: '1px solid rgba(42,42,61,0.5)', gap: 16, flexWrap: 'wrap',
    }}>
      <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>{label}</span>
      {children}
    </div>
  );

  const Toggle = ({ value, onChange, id }: { value: boolean; onChange: (v: boolean) => void; id: string }) => (
    <button
      id={id}
      role="switch"
      aria-checked={value}
      onClick={() => onChange(!value)}
      style={{
        width: 48, height: 26, borderRadius: 13, border: 'none', cursor: 'pointer',
        background: value ? 'linear-gradient(135deg, #7c3aed, #06b6d4)' : 'rgba(42,42,61,0.9)',
        position: 'relative', transition: 'background 0.3s', flexShrink: 0,
      }}
    >
      <span style={{
        position: 'absolute', top: 3, left: value ? 25 : 3,
        width: 20, height: 20, borderRadius: '50%', background: '#fff',
        transition: 'left 0.3s', display: 'block',
      }} />
    </button>
  );

  return (
    <div className="fade-in" style={{ maxWidth: 600, margin: '0 auto', padding: '0 1rem' }}>
      <h2 className="gradient-text" style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 8 }}>⚙️ Settings</h2>
      <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: 28 }}>Customize your gameplay experience</p>

      {saved && (
        <div style={{ background: 'rgba(16,185,129,0.2)', border: '1px solid rgba(16,185,129,0.4)', borderRadius: 10, padding: '10px 16px', marginBottom: 20, color: '#10b981', fontSize: '0.85rem', fontWeight: 600 }}>
          ✅ Imported successfully!
        </div>
      )}

      {/* Profile */}
      <section style={{ background: 'rgba(18,18,26,0.7)', backdropFilter: 'blur(12px)', border: '1px solid rgba(42,42,61,0.8)', borderRadius: 16, padding: '20px 24px', marginBottom: 20 }}>
        <h3 style={{ fontSize: '0.85rem', letterSpacing: 2, color: '#64748b', marginBottom: 16, fontWeight: 700 }}>PROFILE</h3>
        <Row label="Player Name">
          <input
            id="input-player-name"
            className="input-focus"
            value={settings.playerName}
            onChange={e => onUpdate({ playerName: e.target.value })}
            maxLength={24}
            style={{ width: 180, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(42,42,61,0.9)', borderRadius: 8, padding: '7px 12px', color: '#e2e8f0', fontSize: '0.85rem' }}
          />
        </Row>
      </section>

      {/* Gameplay */}
      <section style={{ background: 'rgba(18,18,26,0.7)', backdropFilter: 'blur(12px)', border: '1px solid rgba(42,42,61,0.8)', borderRadius: 16, padding: '20px 24px', marginBottom: 20 }}>
        <h3 style={{ fontSize: '0.85rem', letterSpacing: 2, color: '#64748b', marginBottom: 16, fontWeight: 700 }}>GAMEPLAY</h3>
        <Row label="Default Difficulty">
          <div style={{ display: 'flex', gap: 6 }}>
            {(['easy', 'medium', 'hard'] as Difficulty[]).map(d => (
              <button
                key={d}
                id={`setting-diff-${d}`}
                onClick={() => onUpdate({ difficulty: d })}
                className={settings.difficulty === d ? `badge-${d}` : ''}
                style={{
                  padding: '5px 14px', borderRadius: 8, fontWeight: 700,
                  fontSize: '0.78rem', cursor: 'pointer', transition: 'all 0.2s',
                  background: settings.difficulty !== d ? 'rgba(255,255,255,0.05)' : undefined,
                  border: settings.difficulty !== d ? '1px solid rgba(42,42,61,0.8)' : '1px solid transparent',
                  color: settings.difficulty !== d ? '#64748b' : undefined,
                }}
              >
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>
        </Row>
        <Row label="Show Timer">
          <Toggle id="toggle-timer" value={settings.showTimer} onChange={v => onUpdate({ showTimer: v })} />
        </Row>
        <Row label="Animations">
          <Toggle id="toggle-animations" value={settings.animationsEnabled} onChange={v => onUpdate({ animationsEnabled: v })} />
        </Row>
        <Row label="Sound Effects">
          <Toggle id="toggle-sound" value={settings.soundEnabled} onChange={v => onUpdate({ soundEnabled: v })} />
        </Row>
      </section>

      {/* Data */}
      <section style={{ background: 'rgba(18,18,26,0.7)', backdropFilter: 'blur(12px)', border: '1px solid rgba(42,42,61,0.8)', borderRadius: 16, padding: '20px 24px', marginBottom: 20 }}>
        <h3 style={{ fontSize: '0.85rem', letterSpacing: 2, color: '#64748b', marginBottom: 16, fontWeight: 700 }}>DATA MANAGEMENT</h3>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button
            id="btn-export"
            onClick={() => exportData(appData)}
            style={{ padding: '9px 20px', borderRadius: 10, background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.4)', color: '#c4b5fd', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}
          >
            ⬇ Export Backup
          </button>
          <button
            id="btn-import"
            onClick={() => fileRef.current?.click()}
            style={{ padding: '9px 20px', borderRadius: 10, background: 'rgba(6,182,212,0.15)', border: '1px solid rgba(6,182,212,0.35)', color: '#67e8f9', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}
          >
            ⬆ Import Backup
          </button>
          <button
            id="btn-clear-lb"
            onClick={onClearLeaderboard}
            style={{ padding: '9px 20px', borderRadius: 10, background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}
          >
            🗑 Clear Leaderboard
          </button>
          <input ref={fileRef} type="file" accept=".json" style={{ display: 'none' }} onChange={e => handleImport(e.target.files)} />
        </div>
        {importError && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: 12 }}>⚠️ {importError}</p>}
      </section>
    </div>
  );
};
