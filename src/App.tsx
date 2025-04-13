import './App.css';
import { Route, Routes } from 'react-router-dom';
import WeatherPage from './pages/WeatherPage';

function App() {
  return (
    <div style={{ padding: 1 }}>
      <Routes>
        <Route path="/" element={<WeatherPage />} />
      </Routes>
    </div>
  );
}

export default App;
