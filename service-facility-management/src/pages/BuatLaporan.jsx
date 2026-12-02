import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Upload, Camera, ArrowLeft, Image as ImageIcon, AlertCircle, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { KATEGORI_LIST, KAMPUS_LIST } from '../data/mockData';

export default function BuatLaporan({ onAddReport }) {
  const { user } = useAuth();
  const { lang, translateCategory } = useLanguage();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    judul: '',
    kategori: KATEGORI_LIST[0],
    kampus: KAMPUS_LIST[0],
    gedung: '',
    lantai: '',
    ruangan: '',
    deskripsi: '',
  });

  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // State & Ref untuk Fitur Kamera Live
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraOpen(false);
  };

  const startCamera = async () => {
    setErrorMsg('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      setIsCameraOpen(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 100);
    } catch {
      setErrorMsg(
        lang === 'id'
          ? 'Gagal mengakses kamera. Pastikan izin kamera di browser sudah diizinkan.'
          : 'Failed to access camera. Please allow camera permission in your browser.'
      );
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const capturedFile = new File([blob], `kamera-${Date.now()}.jpg`, {
          type: 'image/jpeg',
        });
        setPhotoFile(capturedFile);
        setPhotoPreview(URL.createObjectURL(capturedFile));
        stopCamera();
      },
      'image/jpeg',
      0.9
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setErrorMsg('');
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(file.type)) {
      setErrorMsg(
        lang === 'id'
          ? 'Format file tidak didukung! Gunakan JPG, JPEG, atau PNG.'
          : 'Unsupported file format! Please use JPG, JPEG, or PNG.'
      );
      e.target.value = null;
      setPhotoFile(null);
      setPhotoPreview('');
      return;
    }

    stopCamera();
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!photoFile) {
      setErrorMsg(
        lang === 'id'
          ? 'Harap unggah atau ambil foto bukti kerusakan fasilitas.'
          : 'Please upload or capture a photo of the damaged facility.'
      );
      return;
    }

    const newReport = {
      id: Date.now(),
      ...formData,
      foto_url: photoPreview,
      foto_file: photoFile,
      status: 'Menunggu',
      pelapor: user.nama,
      tanggal: new Date().toISOString().split('T')[0],
      rating: null,
      komentar: [],
    };

    onAddReport(newReport);
    navigate('/');
  };

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-blue-600 mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        {lang === 'id' ? 'Kembali ke Dashboard' : 'Back to Dashboard'}
      </Link>

      <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <h1 className="text-xl font-bold text-slate-800 mb-1">
          {lang === 'id' ? 'Form Pelaporan Kerusakan Fasilitas' : 'Facility Damage Report Form'}
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          {lang === 'id'
            ? 'Lengkapi detail lokasi dan unggah foto kerusakan agar segera ditindaklanjuti.'
            : 'Fill in the location details and upload a photo of the damage.'}
        </p>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Judul & Kategori */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {lang === 'id' ? 'Judul Laporan' : 'Report Title'}
              </label>
              <input
                type="text"
                required
                placeholder={lang === 'id' ? 'Contoh: Proyektor Mati Total' : 'e.g., Projector Not Working'}
                value={formData.judul}
                onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {lang === 'id' ? 'Kategori Fasilitas' : 'Facility Category'}
              </label>
              <select
                value={formData.kategori}
                onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white text-slate-700"
              >
                {KATEGORI_LIST.map((kat) => (
                  <option key={kat} value={kat}>{translateCategory(kat)}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Pilihan Area Kampus */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              {lang === 'id' ? 'Area Kampus' : 'Campus Area'}
            </label>
            <select
              value={formData.kampus}
              onChange={(e) => setFormData({ ...formData, kampus: e.target.value })}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white text-slate-700"
            >
              {KAMPUS_LIST.map((kmp) => (
                <option key={kmp} value={kmp}>{kmp}</option>
              ))}
            </select>
          </div>

          {/* Informasi Lokasi: Gedung, Lantai, Ruangan */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {lang === 'id' ? 'Gedung' : 'Building'}
              </label>
              <input
                type="text"
                required
                placeholder={lang === 'id' ? 'Contoh: Gedung FST' : 'e.g., FST Building'}
                value={formData.gedung}
                onChange={(e) => setFormData({ ...formData, gedung: e.target.value })}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {lang === 'id' ? 'Lantai' : 'Floor'}
              </label>
              <input
                type="text"
                required
                placeholder={lang === 'id' ? 'Contoh: Lantai 4' : 'e.g., 4th Floor'}
                value={formData.lantai}
                onChange={(e) => setFormData({ ...formData, lantai: e.target.value })}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {lang === 'id' ? 'Ruangan' : 'Room'}
              </label>
              <input
                type="text"
                required
                placeholder={lang === 'id' ? 'Contoh: R. 402' : 'e.g., Room 402'}
                value={formData.ruangan}
                onChange={(e) => setFormData({ ...formData, ruangan: e.target.value })}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Deskripsi */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              {lang === 'id' ? 'Deskripsi Kerusakan' : 'Damage Description'}
            </label>
            <textarea
              rows="3"
              required
              placeholder={
                lang === 'id'
                  ? 'Jelaskan detail kondisi kerusakan fasilitas...'
                  : 'Describe the facility damage in detail...'
              }
              value={formData.deskripsi}
              onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Upload Foto atau Ambil dari Kamera */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              {lang === 'id' ? 'Foto Bukti Kerusakan (JPG, JPEG, PNG)' : 'Damage Photo (JPG, JPEG, PNG)'}
            </label>

            <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 mb-3">
              <label className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg cursor-pointer transition">
                <Upload className="w-4 h-4 text-blue-600" />
                {lang === 'id' ? 'Pilih dari Galeri / File' : 'Choose from File'}
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={isCameraOpen ? stopCamera : startCamera}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition"
              >
                <Camera className="w-4 h-4" />
                {isCameraOpen
                  ? lang === 'id' ? 'Tutup Kamera' : 'Close Camera'
                  : lang === 'id' ? 'Ambil Foto Kamera' : 'Take Photo with Camera'}
              </button>
            </div>

            {isCameraOpen && (
              <div className="mb-3 rounded-xl overflow-hidden border border-slate-300 bg-black relative">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full max-h-72 object-contain mx-auto"
                />
                <div className="p-3 bg-slate-900 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={capturePhoto}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5"
                  >
                    <Camera className="w-4 h-4" />
                    {lang === 'id' ? 'Jepret Foto' : 'Capture Photo'}
                  </button>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white text-xs font-medium rounded-lg flex items-center gap-1"
                  >
                    <X className="w-4 h-4" />
                    {lang === 'id' ? 'Batal' : 'Cancel'}
                  </button>
                </div>
              </div>
            )}

            {!isCameraOpen && (
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center bg-slate-50/50">
                {photoPreview ? (
                  <div className="space-y-2">
                    <img
                      src={photoPreview}
                      alt="Preview"
                      className="max-h-52 rounded-lg mx-auto object-contain border border-slate-200 bg-white"
                    />
                    <p className="text-xs text-blue-600 font-medium flex items-center justify-center gap-1">
                      <ImageIcon className="w-3.5 h-3.5" /> {photoFile?.name}
                    </p>
                  </div>
                ) : (
                  <div className="text-slate-400 space-y-1 py-2">
                    <ImageIcon className="w-8 h-8 mx-auto opacity-60" />
                    <p className="text-xs">
                      {lang === 'id'
                        ? 'Belum ada foto dipilih. Gunakan tombol di atas untuk upload file atau buka kamera.'
                        : 'No photo selected yet. Use the buttons above to upload a file or open the camera.'}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Tombol Submit */}
          <div className="pt-2 flex flex-col-reverse sm:flex-row justify-end gap-2.5">
            <Link
              to="/"
              className="px-4 py-2 text-center text-sm font-medium text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-50"
            >
              {lang === 'id' ? 'Batal' : 'Cancel'}
            </Link>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
            >
              {lang === 'id' ? 'Kirim Laporan' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}