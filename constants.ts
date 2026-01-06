
export const SUBJECTS = [
  "Pendidikan Agama Islam dan Budi Pekerti",
  "Pendidikan Agama Kristen dan Budi Pekerti",
  "Pendidikan Agama Khatolik dan Budi Pekerti",
  "Pendidikan Pancasila",
  "Bahasa Indonesia",
  "Matematika",
  "Ilmu Pengetahuan Alam dan Sosial",
  "Seni Budaya",
  "PJOK",
  "Bahasa Inggris",
  "Bahasa Sunda"
];

export const TASK_CATEGORIES = [
  "PR",
  "Program Wali Kelas",
  "Literasi",
  "Karakter",
  "P5",
  "Kokurikuler"
];

export const INITIAL_PROFILE = {
  name: "Rudi, S.Pd.",
  nip: "198501012010011001",
  ttl: "Subang, 1 Januari 1985",
  address: "Kalijati, Subang",
  contact: "081394069854",
  email: "rudi.angkasa@gmail.com",
  photoUrl: "https://picsum.photos/400/400?random=1"
};

export const INITIAL_ANNOUNCEMENTS = [
  {
    id: '1',
    title: 'Pembagian Raport Semester Ganjil',
    content: 'Diberitahukan kepada orang tua siswa kelas 3 bahwa pembagian raport akan dilaksanakan pada hari Jumat.',
    date: '2023-12-20',
    priority: 'high'
  },
  {
    id: '2',
    title: 'Persiapan Outing Class',
    content: 'Anak-anak diharapkan membawa bekal dan memakai seragam olahraga.',
    date: '2024-01-15',
    priority: 'medium'
  }
];

export const INITIAL_TASKS = [
  {
    id: '1',
    title: 'Latihan Perkalian',
    description: 'Kerjakan soal latihan di buku cetak halaman 45-46.',
    deadline: '2024-03-25',
    category: 'PR'
  },
  {
    id: '2',
    title: 'Proyek P5 - Daun Kering',
    description: 'Membuat kolase dari daun kering di lingkungan sekitar rumah.',
    deadline: '2024-04-01',
    category: 'P5'
  }
];

export const INITIAL_QUIZZES = [
  {
    id: '1',
    subject: 'Matematika',
    question: 'Berapakah hasil dari 5 x 4?',
    options: ['15', '20', '25', '30'],
    correctAnswer: 1
  },
  {
    id: '2',
    subject: 'Bahasa Indonesia',
    question: 'Siapakah tokoh utama dalam cerita "Kancil yang Cerdik"?',
    options: ['Gajah', 'Harimau', 'Kancil', 'Kura-kura'],
    correctAnswer: 2
  }
];
