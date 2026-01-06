
import React, { useState, useEffect, createContext, useContext, useRef } from 'react';
import { HashRouter, Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import { 
  Home as HomeIcon, 
  User, 
  BookOpen, 
  ClipboardList, 
  Bell, 
  Calendar, 
  Image as ImageIcon, 
  LogOut, 
  LogIn, 
  Plus, 
  Trash2, 
  Edit, 
  Heart,
  Gamepad2,
  Dna,
  Download,
  UploadCloud,
  FileText,
  Video,
  X,
  FileUp,
  Save,
  Camera
} from 'lucide-react';
import { 
  GlobalState, 
  Material, 
  Task, 
  Announcement, 
  GalleryItem, 
  QuizQuestion, 
  TeacherProfile,
  Attachment
} from './types';
import { 
  SUBJECTS, 
  TASK_CATEGORIES,
  INITIAL_PROFILE, 
  INITIAL_ANNOUNCEMENTS, 
  INITIAL_TASKS, 
  INITIAL_QUIZZES 
} from './constants';

// --- Context & State Management ---
const AppContext = createContext<{
  state: GlobalState;
  setState: React.Dispatch<React.SetStateAction<GlobalState>>;
  login: (pass: string) => boolean;
  logout: () => void;
} | null>(null);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("AppContext must be used within provider");
  return context;
};

// --- Helper Components ---
const FileIcon = ({ type, size = 20 }: { type: 'pdf' | 'image' | 'video', size?: number }) => {
  switch (type) {
    case 'pdf': return <FileText size={size} className="text-red-500" />;
    case 'image': return <ImageIcon size={size} className="text-green-500" />;
    case 'video': return <Video size={size} className="text-blue-500" />;
    default: return <FileText size={size} />;
  }
};

const DownloadBtn = ({ url, label, type }: { url: string, label: string, type: 'pdf' | 'image' | 'video' }) => (
  <a 
    href={url} 
    target="_blank" 
    rel="noreferrer"
    className="flex items-center space-x-2 bg-white border border-gray-100 px-4 py-2 rounded-xl text-gray-700 font-bold hover:bg-sky-50 transition-colors shadow-sm group"
  >
    <Download size={16} className="text-sky-500 group-hover:scale-110 transition-transform" />
    <span className="text-sm">{label}</span>
    <FileIcon type={type} size={14} />
  </a>
);

// --- Navbar & Navigation ---
const Navbar = () => {
  const { state, logout } = useAppContext();
  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm border-b border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-sky-500 p-2 rounded-xl">
              <HomeIcon className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-sky-600 leading-tight">SDN Angkasa I</h1>
              <p className="text-xs font-medium text-sky-400">Kelas 3 Ceria</p>
            </div>
          </Link>
          <div className="hidden md:flex space-x-6">
            <NavLink to="/" icon={<HomeIcon size={18} />} label="Beranda" />
            <NavLink to="/materi" icon={<BookOpen size={18} />} label="Materi" />
            <NavLink to="/tugas" icon={<ClipboardList size={18} />} label="Tugas" />
            <NavLink to="/pengumuman" icon={<Bell size={18} />} label="Info" />
            <NavLink to="/kuis" icon={<Gamepad2 size={18} />} label="Main" />
          </div>
          <div className="flex items-center space-x-3">
            {state.isAdmin ? (
              <button 
                onClick={logout}
                className="flex items-center space-x-2 bg-red-50 text-red-600 px-4 py-2 rounded-full font-bold hover:bg-red-100 transition-colors"
              >
                <LogOut size={18} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            ) : (
              <Link 
                to="/login"
                className="flex items-center space-x-2 bg-sky-500 text-white px-4 py-2 rounded-full font-bold hover:bg-sky-600 transition-transform active:scale-95 shadow-md shadow-sky-200"
              >
                <LogIn size={18} />
                <span className="hidden sm:inline">Admin</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) => (
  <Link to={to} className="flex flex-col items-center text-gray-500 hover:text-sky-500 transition-colors group">
    <div className="group-hover:scale-110 transition-transform">{icon}</div>
    <span className="text-[10px] uppercase tracking-wider font-bold mt-1">{label}</span>
  </Link>
);

const Footer = () => (
  <footer className="bg-white border-t border-sky-100 mt-12 py-10">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <div className="flex flex-col items-center space-y-4">
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex flex-col items-center p-3 bg-yellow-50 rounded-2xl border-2 border-dashed border-yellow-200">
            <p className="text-xs font-bold text-yellow-600">INFAK & SEDEKAH (DANA)</p>
            <p className="text-lg font-bold text-yellow-800">0813 9406 9854</p>
          </div>
          <div className="flex flex-col items-center p-3 bg-blue-50 rounded-2xl border-2 border-dashed border-blue-200">
            <p className="text-xs font-bold text-blue-600">INFAK & SEDEKAH (GOPAY)</p>
            <p className="text-lg font-bold text-blue-800">0813 9406 9854</p>
          </div>
        </div>
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Website Kelas 3 SD Negeri Angkasa I Kalijati
        </p>
        <p className="text-sky-600 font-bold">
          Dikelola oleh Rudi, S.Pd.
        </p>
        <div className="flex space-x-2 text-red-400">
          <Heart fill="currentColor" size={16} />
          <span className="text-xs font-medium">Belajar dengan Gembira!</span>
        </div>
      </div>
    </div>
  </footer>
);

// --- Pages ---
const HomePage = () => {
  const { state } = useAppContext();
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Welcome */}
      <div className="bg-white rounded-3xl p-8 shadow-xl shadow-sky-100 border-2 border-sky-50 flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8 mb-12 transform hover:scale-[1.01] transition-all duration-300">
        <div className="relative">
          <img 
            src={state.profile.photoUrl} 
            alt="Wali Kelas" 
            className="w-40 h-40 md:w-56 md:h-56 rounded-full border-8 border-sky-200 object-cover shadow-lg"
          />
          <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-white p-3 rounded-2xl shadow-lg animate-bounce">
            <Heart fill="white" />
          </div>
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-bold text-sky-600 mb-4 italic">Halo, Anak-anak Hebat!</h2>
          <p className="text-lg text-gray-600 mb-6 max-w-2xl leading-relaxed">
            Selamat datang di website resmi Kelas 3 SD Negeri Angkasa I Kalijati. 
            Di sini kita akan berbagi semangat, materi seru, dan petualangan belajar bersama Pak Rudi.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <Link to="/profil" className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-sky-200 transition-all flex items-center gap-2">
              <User size={20} /> Kenal Pak Guru
            </Link>
            <Link to="/materi" className="bg-yellow-400 hover:bg-yellow-500 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-yellow-200 transition-all flex items-center gap-2">
              <BookOpen size={20} /> Mulai Belajar
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <FeatureCard 
          to="/materi" 
          title="Materi Belajar" 
          icon={<BookOpen size={40} />} 
          color="bg-purple-500" 
          desc="PDF, JPG & Video"
        />
        <FeatureCard 
          to="/tugas" 
          title="Tugas & PR" 
          icon={<ClipboardList size={40} />} 
          color="bg-pink-500" 
          desc="Kumpulkan Tepat Waktu"
        />
        <FeatureCard 
          to="/galeri" 
          title="Foto Kelas" 
          icon={<ImageIcon size={40} />} 
          color="bg-orange-500" 
          desc="Kenangan Kita"
        />
        <FeatureCard 
          to="/jadwal" 
          title="Jadwal Kita" 
          icon={<Calendar size={40} />} 
          color="bg-teal-500" 
          desc="Jangan Terlambat!"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-sky-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-sky-600 flex items-center gap-2">
              <Bell className="text-yellow-500" /> Pengumuman Terbaru
            </h3>
            <Link to="/pengumuman" className="text-sky-400 font-bold hover:text-sky-600 text-sm">Lihat Semua</Link>
          </div>
          <div className="space-y-4">
            {state.announcements.slice(0, 3).map(a => (
              <div key={a.id} className="p-4 bg-sky-50 rounded-2xl border border-sky-100 flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-bold text-sky-500 uppercase">{a.date}</span>
                  <h4 className="font-bold text-gray-800 text-lg mb-1">{a.title}</h4>
                  <p className="text-gray-600 text-sm line-clamp-1">{a.content}</p>
                </div>
                {a.attachment && (
                  <a href={a.attachment.url} target="_blank" rel="noreferrer" className="bg-white p-3 rounded-xl shadow-sm hover:shadow-md text-sky-500">
                    <Download size={20} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-yellow-100">
           <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-yellow-600 flex items-center gap-2">
              <Gamepad2 className="text-pink-500" /> Kuis Ceria
            </h3>
            <Link to="/kuis" className="text-yellow-400 font-bold hover:text-yellow-600 text-sm">Coba Kuis</Link>
          </div>
          <div className="p-8 bg-yellow-50 rounded-2xl border-2 border-dashed border-yellow-200 text-center">
            <p className="text-yellow-800 font-medium mb-4">Ayo asah otakmu dengan kuis-kuis seru hari ini!</p>
            <div className="text-4xl">🚀 🌟 🧠</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ to, title, icon, color, desc }: { to: string, title: string, icon: React.ReactNode, color: string, desc: string }) => (
  <Link to={to} className="group relative">
    <div className={`p-8 rounded-[40px] shadow-lg flex flex-col items-center justify-center transition-all duration-300 transform group-hover:-translate-y-2 group-hover:rotate-1 ${color}`}>
      <div className="text-white mb-4 transition-transform group-hover:scale-125 duration-300">
        {icon}
      </div>
      <h3 className="text-white text-xl font-bold text-center leading-tight mb-2">{title}</h3>
      <p className="text-white/80 text-[10px] font-medium text-center">{desc}</p>
    </div>
  </Link>
);

const ProfilePage = () => {
  const { state, setState } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<TeacherProfile>(state.profile);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    setState(prev => ({ ...prev, profile: editForm }));
    setIsEditing(false);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setEditForm({ ...editForm, photoUrl: url });
    }
  };

  const p = isEditing ? editForm : state.profile;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-[50px] shadow-2xl overflow-hidden relative">
        {state.isAdmin && !isEditing && (
          <button 
            onClick={() => setIsEditing(true)}
            className="absolute top-6 right-6 z-10 bg-white/90 backdrop-blur text-sky-500 p-3 rounded-2xl shadow-lg hover:bg-white transition-all flex items-center gap-2 font-bold"
          >
            <Edit size={20} /> Edit Profil
          </button>
        )}

        <div className="bg-sky-500 h-48 relative">
           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 group">
             <img src={p.photoUrl} className="w-48 h-48 rounded-full border-8 border-white object-cover shadow-xl" />
             {isEditing && (
               <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
               >
                 <Camera size={40} />
               </button>
             )}
             <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handlePhotoUpload} />
           </div>
        </div>

        <div className="pt-28 pb-12 px-8">
          {isEditing ? (
            <div className="space-y-6 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-sky-600 text-center mb-8">Edit Profil Pak Guru</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <EditInput label="Nama Lengkap" value={editForm.name} onChange={v => setEditForm({...editForm, name: v})} />
                <EditInput label="NIP" value={editForm.nip} onChange={v => setEditForm({...editForm, nip: v})} />
                <EditInput label="TTL" value={editForm.ttl} onChange={v => setEditForm({...editForm, ttl: v})} />
                <EditInput label="Kontak" value={editForm.contact} onChange={v => setEditForm({...editForm, contact: v})} />
                <div className="sm:col-span-2">
                  <EditInput label="Alamat" value={editForm.address} onChange={v => setEditForm({...editForm, address: v})} />
                </div>
                <div className="sm:col-span-2">
                  <EditInput label="Email" value={editForm.email} onChange={v => setEditForm({...editForm, email: v})} />
                </div>
              </div>
              <div className="flex gap-4 mt-10">
                <button onClick={() => setIsEditing(false)} className="flex-1 bg-gray-100 text-gray-500 font-bold py-4 rounded-3xl">Batal</button>
                <button onClick={handleSave} className="flex-1 bg-sky-500 text-white font-bold py-4 rounded-3xl shadow-xl shadow-sky-200 flex items-center justify-center gap-2">
                  <Save size={20} /> Simpan Perubahan
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <h2 className="text-4xl font-bold text-sky-600 mb-2">{p.name}</h2>
              <p className="text-gray-400 font-bold tracking-widest uppercase mb-8">Wali Kelas 3</p>
              <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
                 <ProfileItem label="NIP" value={p.nip} icon={<Dna size={20} />} />
                 <ProfileItem label="TTL" value={p.ttl} icon={<Calendar size={20} />} />
                 <ProfileItem label="Alamat" value={p.address} icon={<HomeIcon size={20} />} />
                 <ProfileItem label="Kontak" value={p.contact} icon={<Bell size={20} />} />
                 <ProfileItem label="Email" value={p.email} icon={<User size={20} />} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const EditInput = ({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) => (
  <div className="text-left">
    <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-4">{label}</label>
    <input 
      type="text" 
      value={value} 
      onChange={e => onChange(e.target.value)} 
      className="w-full px-6 py-3 bg-sky-50 border-2 border-transparent focus:border-sky-500 rounded-2xl outline-none font-bold text-sky-800"
    />
  </div>
);

const ProfileItem = ({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) => (
  <div className="bg-sky-50 p-4 rounded-3xl border border-sky-100 flex items-center space-x-4 text-left">
    <div className="bg-white p-2 rounded-xl text-sky-500 shadow-sm">{icon}</div>
    <div>
      <p className="text-[10px] font-bold text-sky-400 uppercase tracking-tighter">{label}</p>
      <p className="text-sky-800 font-bold">{value}</p>
    </div>
  </div>
);

const SubjectsPage = () => {
  const { state } = useAppContext();
  const [activeSubject, setActiveSubject] = useState<string | null>(null);

  const filteredMaterials = activeSubject 
    ? state.materials.filter(m => m.subject === activeSubject)
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-4xl font-bold text-sky-600 mb-8 text-center">Materi Pembelajaran</h2>
      
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/3 grid grid-cols-1 gap-3">
          {SUBJECTS.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSubject(s)}
              className={`text-left px-6 py-4 rounded-2xl font-bold transition-all border-2 ${
                activeSubject === s 
                ? 'bg-sky-500 text-white border-sky-500 shadow-lg shadow-sky-200' 
                : 'bg-white text-gray-600 border-gray-100 hover:border-sky-300'
              }`}
            >
              {s}
            </button>
          ))}
          <button
              onClick={() => setActiveSubject("Pramuka")}
              className={`text-left px-6 py-4 rounded-2xl font-bold transition-all border-2 ${
                activeSubject === "Pramuka" 
                ? 'bg-orange-500 text-white border-orange-500 shadow-lg shadow-orange-200' 
                : 'bg-white text-gray-600 border-gray-100 hover:border-orange-300'
              }`}
            >
              Ekstrakurikuler: Pramuka
            </button>
        </div>

        <div className="lg:w-2/3">
          {!activeSubject ? (
            <div className="bg-white rounded-3xl p-12 text-center border-4 border-dashed border-sky-100">
               <div className="text-6xl mb-4">📚</div>
               <h3 className="text-2xl font-bold text-gray-400">Pilih mata pelajaran untuk melihat materi</h3>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-sky-50 rounded-3xl p-6 border border-sky-100 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-sky-700">{activeSubject}</h3>
                {state.isAdmin && (
                   <Link to="/admin" className="bg-sky-500 text-white p-3 rounded-2xl shadow-lg hover:bg-sky-600 flex items-center gap-2 font-bold">
                     <UploadCloud size={20} />
                     <span className="text-sm">Upload Baru</span>
                   </Link>
                )}
              </div>

              {filteredMaterials.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border-2 border-gray-50">
                   <p className="text-gray-400 font-bold italic">Belum ada materi yang diunggah untuk {activeSubject}.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {filteredMaterials.map(m => (
                    <div key={m.id} className="bg-white p-6 rounded-3xl shadow-md border border-gray-50 hover:shadow-xl transition-shadow group relative">
                       <div className="flex items-center space-x-4 mb-4">
                          <div className={`p-3 rounded-2xl ${m.type === 'pdf' ? 'bg-red-50 text-red-500' : m.type === 'video' ? 'bg-blue-50 text-blue-500' : 'bg-green-50 text-green-500'}`}>
                             <FileIcon type={m.type} size={24} />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase">{m.type}</p>
                            <h4 className="font-bold text-gray-800 leading-tight">{m.title}</h4>
                          </div>
                       </div>
                       <DownloadBtn url={m.url} label="Download Materi" type={m.type} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const TasksPage = () => {
  const { state } = useAppContext();
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-4xl font-bold text-pink-600">Tugas & Program</h2>
        {state.isAdmin && (
           <Link to="/admin" className="bg-pink-500 text-white p-3 rounded-2xl shadow-lg hover:bg-pink-600 flex items-center gap-2 font-bold">
             <FileUp size={20} />
             <span>Upload Tugas</span>
           </Link>
        )}
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {state.tasks.map(t => (
          <div key={t.id} className="bg-white rounded-[40px] p-8 shadow-lg border border-pink-50 hover:scale-[1.02] transition-transform flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${t.category === 'PR' ? 'bg-pink-100 text-pink-600' : 'bg-purple-100 text-purple-600'}`}>
                {t.category}
              </span>
              <p className="text-[10px] font-bold text-gray-400 uppercase">Deadline: {t.deadline}</p>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">{t.title}</h3>
            <p className="text-gray-600 leading-relaxed mb-6 flex-grow">{t.description}</p>
            {t.attachment && (
              <div className="mb-4">
                <DownloadBtn url={t.attachment.url} label="Download Lampiran" type={t.attachment.type} />
              </div>
            )}
            <div className="pt-6 border-t border-gray-50 text-center">
               <button className="bg-pink-500 text-white font-bold w-full py-3 rounded-2xl shadow-lg shadow-pink-100 hover:bg-pink-600">Konfirmasi Tugas</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const QuizPage = () => {
  const { state } = useAppContext();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState<number | null>(null);

  const handleAnswer = (idx: number) => {
    if (answered !== null) return;
    setAnswered(idx);
    if (idx === state.quizzes[currentIdx].correctAnswer) {
      setScore(s => s + 10);
    }
    setTimeout(() => {
      if (currentIdx < state.quizzes.length - 1) {
        setCurrentIdx(c => c + 1);
        setAnswered(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  if (showResult) {
    return (
      <div className="max-w-md mx-auto py-20 px-4">
        <div className="bg-white rounded-[50px] p-12 text-center shadow-2xl border-4 border-yellow-200">
           <div className="text-8xl mb-6">🏆</div>
           <h2 className="text-4xl font-bold text-yellow-600 mb-2">Selamat!</h2>
           <p className="text-gray-500 mb-8 font-bold text-lg">Kamu menyelesaikan kuis hari ini!</p>
           <div className="bg-yellow-50 rounded-3xl p-8 mb-8">
             <p className="text-6xl font-black text-yellow-600">{score}</p>
             <p className="text-yellow-800 font-bold uppercase tracking-widest">Skor Kamu</p>
           </div>
           <button 
            onClick={() => { setShowResult(false); setCurrentIdx(0); setScore(0); setAnswered(null); }}
            className="w-full bg-sky-500 text-white font-bold py-4 rounded-3xl shadow-lg shadow-sky-200"
           >
             Main Lagi
           </button>
        </div>
      </div>
    );
  }

  const q = state.quizzes[currentIdx];

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white rounded-[50px] p-10 shadow-xl border-t-8 border-yellow-400">
        <div className="flex justify-between items-center mb-10">
           <span className="bg-yellow-100 text-yellow-700 px-6 py-2 rounded-full font-bold text-sm">{q.subject}</span>
           <span className="text-gray-400 font-bold">Soal {currentIdx + 1} / {state.quizzes.length}</span>
        </div>
        <h3 className="text-3xl font-bold text-gray-800 mb-10 text-center leading-tight">
          {q.question}
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              disabled={answered !== null}
              onClick={() => handleAnswer(idx)}
              className={`text-left p-6 rounded-3xl border-2 font-bold text-xl transition-all ${
                answered === null 
                ? 'bg-white border-gray-100 hover:border-yellow-400 hover:bg-yellow-50'
                : idx === q.correctAnswer
                  ? 'bg-green-500 border-green-500 text-white shadow-lg scale-[1.02]'
                  : answered === idx
                    ? 'bg-red-500 border-red-500 text-white'
                    : 'bg-white border-gray-100 opacity-50'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const LoginPage = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      navigate('/admin');
    } else {
      setError('Sandi salah, Pak!');
    }
  };

  return (
    <div className="max-w-md mx-auto py-24 px-4">
      <div className="bg-white rounded-[50px] p-10 shadow-2xl">
        <div className="text-center mb-8">
           <div className="bg-sky-100 text-sky-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
             <LogIn size={40} />
           </div>
           <h2 className="text-3xl font-bold text-sky-600">Login Admin</h2>
           <p className="text-gray-400 font-medium">Hanya untuk Pak Rudi</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
           <div>
             <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-4">Kata Sandi</label>
             <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-8 py-4 bg-sky-50 rounded-3xl border-2 border-transparent focus:border-sky-500 focus:bg-white outline-none transition-all font-bold text-sky-600"
              placeholder="Masukkan sandi..."
             />
           </div>
           {error && <p className="text-red-500 text-center font-bold">{error}</p>}
           <button type="submit" className="w-full bg-sky-500 text-white font-bold py-4 rounded-3xl shadow-xl shadow-sky-100 hover:bg-sky-600 transition-colors">
             Buka Gerbang
           </button>
        </form>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { state, setState } = useAppContext();
  const [activeForm, setActiveForm] = useState<'material' | 'task' | 'announcement' | null>(null);

  if (!state.isAdmin) return <Navigate to="/login" />;

  const deleteMaterial = (id: string) => {
    setState(prev => ({ ...prev, materials: prev.materials.filter(m => m.id !== id) }));
  };

  const deleteAnnouncement = (id: string) => {
    setState(prev => ({ ...prev, announcements: prev.announcements.filter(a => a.id !== id) }));
  };

  const deleteTask = (id: string) => {
    setState(prev => ({ ...prev, tasks: prev.tasks.filter(t => t.id !== id) }));
  };

  const handleAddData = (type: 'material' | 'task' | 'announcement', data: any) => {
    const id = Date.now().toString();
    const date = new Date().toISOString().split('T')[0];
    
    if (type === 'material') {
      setState(prev => ({
        ...prev,
        materials: [...prev.materials, { ...data, id, date }]
      }));
    } else if (type === 'task') {
      setState(prev => ({
        ...prev,
        tasks: [...prev.tasks, { ...data, id }]
      }));
    } else if (type === 'announcement') {
      setState(prev => ({
        ...prev,
        announcements: [...prev.announcements, { ...data, id, date }]
      }));
    }
    setActiveForm(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12">
        <div>
          <h2 className="text-4xl font-bold text-sky-600 mb-2">Halo, Pak Rudi! 👋</h2>
          <p className="text-gray-400 font-bold">Pusat kendali Website Kelas 3 Ceria.</p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-2">
           <button onClick={() => setActiveForm('material')} className="bg-sky-500 text-white font-bold px-6 py-2 rounded-2xl shadow-lg flex items-center gap-2">
             <BookOpen size={18} /> Materi
           </button>
           <button onClick={() => setActiveForm('task')} className="bg-pink-500 text-white font-bold px-6 py-2 rounded-2xl shadow-lg flex items-center gap-2">
             <ClipboardList size={18} /> Tugas
           </button>
           <button onClick={() => setActiveForm('announcement')} className="bg-yellow-500 text-white font-bold px-6 py-2 rounded-2xl shadow-lg flex items-center gap-2">
             <Bell size={18} /> Info
           </button>
        </div>
      </div>

      {activeForm && <UploadModal type={activeForm} onClose={() => setActiveForm(null)} onSubmit={handleAddData} />}

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-[40px] p-8 shadow-lg border border-sky-50">
           <h3 className="text-2xl font-bold text-sky-600 mb-6 flex items-center gap-2">
             <BookOpen className="text-sky-400" /> Kelola Materi
           </h3>
           <div className="space-y-3 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
             {state.materials.map(m => (
               <div key={m.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                 <div className="flex items-center space-x-4">
                   <div className="bg-white p-2 rounded-xl shadow-sm">
                     <FileIcon type={m.type} size={16} />
                   </div>
                   <div>
                     <p className="text-xs font-bold text-gray-800">{m.title}</p>
                     <p className="text-[10px] text-gray-400">{m.subject}</p>
                   </div>
                 </div>
                 <div className="flex space-x-2">
                   <button onClick={() => deleteMaterial(m.id)} className="p-2 text-red-400 hover:text-red-600"><Trash2 size={18} /></button>
                 </div>
               </div>
             ))}
           </div>
        </div>

        <div className="bg-white rounded-[40px] p-8 shadow-lg border border-pink-50">
           <h3 className="text-2xl font-bold text-pink-600 mb-6 flex items-center gap-2">
             <ClipboardList className="text-pink-400" /> Kelola Tugas
           </h3>
           <div className="space-y-3 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
             {state.tasks.map(t => (
               <div key={t.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                 <div>
                   <p className="text-xs font-bold text-gray-800">{t.title}</p>
                   <p className="text-[10px] text-gray-400">{t.category} - {t.deadline}</p>
                 </div>
                 <div className="flex space-x-2">
                   <button onClick={() => deleteTask(t.id)} className="p-2 text-red-400 hover:text-red-600"><Trash2 size={18} /></button>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

const UploadModal = ({ type, onClose, onSubmit }: { type: 'material' | 'task' | 'announcement', onClose: () => void, onSubmit: (type: any, data: any) => void }) => {
  const [formData, setFormData] = useState<any>({
    title: '',
    subject: SUBJECTS[0],
    category: TASK_CATEGORIES[0],
    type: 'pdf',
    url: 'https://example.com/file',
    content: '',
    deadline: '',
    priority: 'medium'
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-[40px] p-8 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-red-500">
          <X size={24} />
        </button>
        <h3 className="text-3xl font-bold text-sky-600 mb-6 capitalize">Tambah {type}</h3>
        
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onSubmit(type, formData); }}>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-4">Judul</label>
            <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-6 py-3 bg-gray-50 border-2 border-transparent focus:border-sky-500 rounded-2xl outline-none" placeholder="Masukkan judul..." />
          </div>

          {type === 'material' && (
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-4">Mata Pelajaran</label>
              <select value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full px-6 py-3 bg-gray-50 border-2 border-transparent focus:border-sky-500 rounded-2xl outline-none">
                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                <option value="Pramuka">Pramuka</option>
              </select>
            </div>
          )}

          {type === 'task' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-4">Kategori</label>
                <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-6 py-3 bg-gray-50 border-2 border-transparent focus:border-pink-500 rounded-2xl outline-none">
                  {TASK_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-4">Deadline</label>
                <input type="date" value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} className="w-full px-6 py-3 bg-gray-50 border-2 border-transparent focus:border-pink-500 rounded-2xl outline-none" />
              </div>
            </div>
          )}

          <div className="p-6 bg-sky-50 border-2 border-dashed border-sky-200 rounded-3xl text-center group">
            <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const ext = file.name.split('.').pop()?.toLowerCase();
                let ftype: 'pdf' | 'image' | 'video' = 'pdf';
                if (['jpg', 'jpeg', 'png', 'gif'].includes(ext || '')) ftype = 'image';
                if (['mp4', 'mov', 'avi'].includes(ext || '')) ftype = 'video';
                
                setFormData({
                  ...formData, 
                  type: ftype,
                  url: URL.createObjectURL(file),
                  attachment: { type: ftype, name: file.name, url: URL.createObjectURL(file) }
                });
              }
            }} />
            <UploadCloud size={40} className="mx-auto text-sky-400 mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-sky-600 font-bold">Klik untuk Pilih File (PDF, JPG, Video)</p>
            <button type="button" onClick={() => fileInputRef.current?.click()} className="mt-4 bg-sky-500 text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-sky-100">Pilih File</button>
            {formData.attachment && <p className="mt-2 text-xs text-green-600 font-bold italic">File: {formData.attachment.name}</p>}
          </div>

          <button type="submit" className="w-full bg-sky-500 text-white font-bold py-4 rounded-3xl shadow-xl hover:bg-sky-600 transition-colors mt-4 flex items-center justify-center gap-2">
            <UploadCloud size={20} />
            Simpan & Publish
          </button>
        </form>
      </div>
    </div>
  );
};

const SchedulePage = () => (
  <div className="max-w-7xl mx-auto px-4 py-8">
    <h2 className="text-4xl font-bold text-teal-600 mb-8 text-center">Jadwal & Agenda Kelas</h2>
    <div className="bg-white rounded-[50px] shadow-2xl overflow-hidden border-8 border-teal-50">
      <div className="grid grid-cols-5 bg-teal-500 text-white font-bold p-6 text-center text-xl">
        <div>Senin</div>
        <div>Selasa</div>
        <div>Rabu</div>
        <div>Kamis</div>
        <div>Jumat</div>
      </div>
      <div className="grid grid-cols-5 divide-x divide-teal-50 h-[400px]">
        {[1,2,3,4,5].map(i => (
          <div key={i} className="p-6 text-center space-y-4">
             <div className="bg-sky-50 p-3 rounded-2xl border border-sky-100">
               <p className="text-[10px] font-bold text-sky-400">07:00 - 08:30</p>
               <p className="font-bold text-sky-800">IPAS</p>
             </div>
             <div className="bg-yellow-50 p-3 rounded-2xl border border-yellow-100">
               <p className="text-[10px] font-bold text-yellow-400">09:00 - 10:30</p>
               <p className="font-bold text-yellow-800">Matematika</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const GalleryPage = () => {
  const { state } = useAppContext();
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
       <div className="flex justify-between items-center mb-8">
         <h2 className="text-4xl font-bold text-orange-600">Galeri Kita</h2>
         {state.isAdmin && (
           <Link to="/admin" className="bg-orange-500 text-white p-3 rounded-2xl shadow-lg flex items-center gap-2 font-bold">
             <ImageIcon size={20} />
             <span>Upload Foto</span>
           </Link>
         )}
       </div>
       <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {state.gallery.map(item => (
            <div key={item.id} className="break-inside-avoid bg-white p-4 rounded-3xl shadow-lg border border-orange-50 transform hover:rotate-1 transition-transform group">
               <div className="relative overflow-hidden rounded-2xl">
                 <img src={item.url} alt={item.title} className="w-full" />
                 <a href={item.url} download className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-md p-2 rounded-xl text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Download size={20} />
                 </a>
               </div>
               <h3 className="font-bold text-gray-800 mt-4">{item.title}</h3>
               <p className="text-sm text-gray-400">{item.description}</p>
            </div>
          ))}
          {[1,2,3,4,5,6].map(i => (
             <div key={i} className="break-inside-avoid bg-white p-4 rounded-3xl shadow-lg border border-orange-50 transform hover:rotate-1 transition-transform group">
                <div className="relative overflow-hidden rounded-2xl">
                  <img src={`https://picsum.photos/600/800?random=${i+10}`} className="w-full" />
                  <a href={`https://picsum.photos/600/800?random=${i+10}`} target="_blank" className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-md p-2 rounded-xl text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Download size={20} />
                  </a>
                </div>
                <h3 className="font-bold text-gray-800 mt-4">Kegiatan Hari ke-{i}</h3>
                <p className="text-sm text-gray-400">Belajar sambil bermain.</p>
             </div>
          ))}
       </div>
    </div>
  );
};

export default function App() {
  const [state, setState] = useState<GlobalState>(() => {
    const saved = localStorage.getItem('angkasa-state-v2');
    if (saved) return JSON.parse(saved);
    return {
      profile: INITIAL_PROFILE,
      materials: [
        { id: '1', subject: 'Matematika', title: 'Belajar Perkalian Dasar', type: 'video', url: '#', date: '2024-03-20' },
        { id: '2', subject: 'Bahasa Indonesia', title: 'Modul Puisi PDF', type: 'pdf', url: '#', date: '2024-03-21' },
      ],
      tasks: INITIAL_TASKS,
      announcements: INITIAL_ANNOUNCEMENTS,
      gallery: [],
      quizzes: INITIAL_QUIZZES,
      isAdmin: false
    };
  });

  useEffect(() => {
    localStorage.setItem('angkasa-state-v2', JSON.stringify(state));
  }, [state]);

  const login = (pass: string) => {
    if (pass === '123456') {
      setState(prev => ({ ...prev, isAdmin: true }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setState(prev => ({ ...prev, isAdmin: false }));
  };

  return (
    <AppContext.Provider value={{ state, setState, login, logout }}>
      <HashRouter>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/profil" element={<ProfilePage />} />
              <Route path="/materi" element={<SubjectsPage />} />
              <Route path="/tugas" element={<TasksPage />} />
              <Route path="/pengumuman" element={<div className="max-w-4xl mx-auto px-4 py-8">
                 <h2 className="text-4xl font-bold text-sky-600 mb-8 text-center">Pengumuman & Info</h2>
                 <div className="space-y-6">
                   {state.announcements.map(a => (
                     <div key={a.id} className="bg-white p-8 rounded-[40px] shadow-lg border-l-8 border-yellow-400">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">{a.date}</span>
                            <h3 className="text-2xl font-bold text-gray-800 my-2">{a.title}</h3>
                          </div>
                          {a.attachment && (
                            <a href={a.attachment.url} target="_blank" rel="noreferrer" className="bg-sky-50 p-3 rounded-2xl text-sky-500 hover:bg-sky-100">
                              <Download size={24} />
                            </a>
                          )}
                        </div>
                        <p className="text-gray-600 leading-relaxed">{a.content}</p>
                     </div>
                   ))}
                 </div>
              </div>} />
              <Route path="/jadwal" element={<SchedulePage />} />
              <Route path="/galeri" element={<GalleryPage />} />
              <Route path="/kuis" element={<QuizPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </AppContext.Provider>
  );
}
