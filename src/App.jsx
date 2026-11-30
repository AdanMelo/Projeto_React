import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Rodape from './components/Rodape';

import Home from './pages/Home';
import EraGta5 from './pages/EraGta5';
import EraGta6 from './pages/EraGta6';
import Sobre from './pages/Sobre';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/era-gta-5" element={<EraGta5 />} />
          <Route path="/era-gta-6" element={<EraGta6 />} />
          <Route path="/sobre" element={<Sobre />} />
        </Routes>
      </main>
      <Rodape />
    </BrowserRouter>
  );
}

export default App;