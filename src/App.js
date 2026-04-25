import React from 'react';
// Make sure the path matches your folder capitalization (Components vs components)
import AudioVisualizer from './Components/AudioVisualizer'; 

function App() {
  // Styles defined as an object for easy editing
  const pageStyle = {
    // CHANGE YOUR BACKGROUND HERE:
    // For solid: backgroundColor: '#121212',
    // For gradient:
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', 
    
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#ffffff',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    textAlign: 'center',
    padding: '20px'
  };

  const headerStyle = {
    fontSize: '2.5rem',
    marginBottom: '10px',
    letterSpacing: '1px',
    fontWeight: '700'
  };

  const subTextStyle = {
    opacity: 0.7,
    marginBottom: '40px',
    maxWidth: '500px'
  };

  return (
    <div style={pageStyle}>
      <header>
        <h1 style={headerStyle}>Voice Centric Animation</h1>
        <p style={subTextStyle}>
          An interactive GSAP visualizer powered by your microphone.
        </p>
      </header>

      <main>
        {/* Your visualizer component handles its own buttons and logic */}
        <AudioVisualizer />
      </main>

      <footer style={{ marginTop: '50px', fontSize: '0.8rem', opacity: 0.5 }}>
        Built with React & GSAP
      </footer>
    </div>
  );
}

export default App;