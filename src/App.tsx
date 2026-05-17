import React from 'react';
import './index.css';
import { AppProvider, useAppContext } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HomeView } from './views/HomeView';
import { GameView } from './views/GameView';
import { Gallery } from './components/Gallery';
import { Leaderboard } from './components/Leaderboard';
import { Settings } from './components/Settings';

function AppShell() {
  const { state, setView, addImage, removeImage, updateSettings, addLeaderboardEntry, importData, clearLeaderboard } = useAppContext();

  const renderView = () => {
    switch (state.currentView) {
      case 'home':        return <HomeView />;
      case 'game':        return <GameView />;
      case 'gallery':     return <Gallery images={state.images} onAdd={addImage} onRemove={removeImage} />;
      case 'leaderboard': return <Leaderboard entries={state.leaderboard} onClear={clearLeaderboard} />;
      case 'settings':    return (
        <Settings
          settings={state.settings}
          appData={state}
          onUpdate={updateSettings}
          onImport={importData}
          onClearLeaderboard={clearLeaderboard}
        />
      );
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      {/* Background gradient blobs */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0,
      }}>
        <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '50%', height: '50%', background: 'radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '-15%', right: '-10%', width: '60%', height: '60%', background: 'radial-gradient(ellipse, rgba(6,182,212,0.08) 0%, transparent 70%)', borderRadius: '50%' }} />
      </div>

      <Navbar currentView={state.currentView} onNavigate={setView} />

      <main
        id="main-content"
        role="main"
        style={{ paddingTop: 80, paddingBottom: 60, position: 'relative', zIndex: 1 }}
      >
        <div style={{ padding: '20px 20px 0' }}>
          {renderView()}
        </div>
      </main>

      <footer style={{
        textAlign: 'center', padding: '20px',
        color: '#374151', fontSize: '0.78rem',
        borderTop: '1px solid rgba(42,42,61,0.4)',
        position: 'relative', zIndex: 1,
      }}>
        MemoryVault · Built with React + TypeScript + Tailwind CSS · 2026
      </footer>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
