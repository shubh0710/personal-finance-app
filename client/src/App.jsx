import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import PotsPage from './pages/PotsPage.jsx';
import TransactionsPage from './pages/TransactionsPage.jsx';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navigate replace to='/transactions' />} />
        <Route path='/transactions' element={<TransactionsPage />} />
        <Route path='/pots' element={<PotsPage />} />
        <Route path='*' element={<h2>404 - Page Not Found</h2>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
