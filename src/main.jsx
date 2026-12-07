import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { initNarrator } from './audio/narrator.js';
import { clips, recording } from './data/limpets-dulse.js';
import './styles.css';

initNarrator({ ...clips, all: { range: [6, recording.duration], label: 'The whole conversation' } });
createRoot(document.getElementById('root')).render(<App />);
