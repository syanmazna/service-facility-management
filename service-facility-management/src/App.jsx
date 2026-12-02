import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import BuatLaporan from './pages/BuatLaporan';
import DetailLaporan from './pages/DetailLaporan';
import KelolaFasilitas from './pages/KelolaFasilitas';
import Login from './pages/Login';
import Register from './pages/Register';
import { INITIAL_REPORTS, INITIAL_FACILITIES } from './data/mockData';

function AppRoutes() {
  const { user } = useAuth();
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [facilities, setFacilities] = useState(INITIAL_FACILITIES);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      pesan: 'Laporan "Koneksi Wi-Fi Kampus Terputus" sedang Diproses oleh Petugas.',
      waktu: 'Baru saja',
    },
  ]);

  const handleAddReport = (newReport) => {
    setReports((prev) => [newReport, ...prev]);
  };

  const handleUpdateStatus = (id, newStatus) => {
    setReports((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          setNotifications((nPrev) => [
            {
              id: Date.now(),
              pesan: `Status laporan "${item.judul}" diperbarui menjadi ${newStatus}.`,
              waktu: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            },
            ...nPrev,
          ]);
          return { ...item, status: newStatus };
        }
        return item;
      })
    );
  };

  const handleAddComment = (reportId, newComment) => {
    setReports((prev) =>
      prev.map((item) =>
        item.id === reportId
          ? { ...item, komentar: [...item.komentar, newComment] }
          : item
      )
    );
  };

  const handleRateReport = (reportId, ratingValue) => {
    setReports((prev) =>
      prev.map((item) =>
        item.id === reportId ? { ...item, rating: ratingValue } : item
      )
    );
  };

  const handleDeleteReport = (reportId) => {
    setReports((prev) => prev.filter((item) => item.id !== reportId));
  };

  const handleAddFacility = (newFacility) => {
    setFacilities((prev) => [newFacility, ...prev]);
  };

  const handleUpdateFacility = (updatedFacility) => {
    setFacilities((prev) =>
      prev.map((item) => (item.id === updatedFacility.id ? updatedFacility : item))
    );
  };

  const handleDeleteFacility = (id) => {
    setFacilities((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {user && (
        <Navbar
          notifications={notifications}
          onClearNotifications={() => setNotifications([])}
        />
      )}
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
        <Route
          path="/"
          element={
            user ? (
              <Dashboard reports={reports} onUpdateStatus={handleUpdateStatus} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/lapor"
          element={
            user ? (
              <BuatLaporan onAddReport={handleAddReport} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/laporan/:id"
          element={
            user ? (
              <DetailLaporan
                reports={reports}
                onUpdateStatus={handleUpdateStatus}
                onAddComment={handleAddComment}
                onRateReport={handleRateReport}
                onDeleteReport={handleDeleteReport}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/fasilitas"
          element={
            user ? (
              <KelolaFasilitas
                facilities={facilities}
                onAddFacility={handleAddFacility}
                onUpdateFacility={handleUpdateFacility}
                onDeleteFacility={handleDeleteFacility}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}