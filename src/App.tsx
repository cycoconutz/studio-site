import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import DemoRoute from './components/DemoRoute';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work/:slug" element={<DemoRoute />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
