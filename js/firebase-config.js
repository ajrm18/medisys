// =====================================================
// MediSys v3 – firebase-config.js
// =====================================================

const firebaseConfig = {
  apiKey: "AIzaSyA7IYUrRx-_21PLTUkRLn13OaSlJ6ZZKX0",
  authDomain: "medisys-68658.firebaseapp.com",
  projectId: "medisys-68658",
  storageBucket: "medisys-68658.firebasestorage.app",
  messagingSenderId: "290838533504",
  appId: "1:290838533504:web:6a362494a8233f72c15d65"
};

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, onAuthStateChanged, GoogleAuthProvider, signInWithPopup }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, collection, doc, setDoc, getDoc, getDocs, addDoc,
  query, where, orderBy, updateDoc, deleteDoc, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db   = getFirestore(app);

// ── Especialidades ─────────────────────────────────
const ESPECIALIDADES = [
  "Medicina General","Cardiología","Pediatría","Ginecología","Traumatología",
  "Neurología","Dermatología","Oftalmología","Gastroenterología","Psiquiatría","Cirugía General"
];

// ── Fotos reales via randomuser.me (personas reales generadas) ─
// Hombre: https://randomuser.me/api/portraits/men/N.jpg
// Mujer:  https://randomuser.me/api/portraits/women/N.jpg
const MEDICOS = [
  // Medicina General
  { id:"M01", nombre:"Dr. Carlos Mendoza",    especialidad:"Medicina General",  cedula:"1701234561", horario:"Lun-Vie 8:00-17:00",  experiencia:"12 años", avatar:"https://randomuser.me/api/portraits/men/75.jpg" },
  { id:"M02", nombre:"Dra. Patricia Lozano",  especialidad:"Medicina General",  cedula:"1701234562", horario:"Lun-Sáb 7:00-14:00",  experiencia:"8 años",  avatar:"https://randomuser.me/api/portraits/women/65.jpg" },
  { id:"M03", nombre:"Dr. Andrés Villacís",   especialidad:"Medicina General",  cedula:"1701234563", horario:"Mar-Sáb 9:00-18:00",  experiencia:"15 años", avatar:"https://randomuser.me/api/portraits/men/56.jpg" },
  { id:"M04", nombre:"Dra. Sofía Guerrero",   especialidad:"Medicina General",  cedula:"1701234564", horario:"Lun-Vie 8:00-16:00",  experiencia:"6 años",  avatar:"https://randomuser.me/api/portraits/women/47.jpg" },
  { id:"M05", nombre:"Dr. Roberto Cevallos",  especialidad:"Medicina General",  cedula:"1701234565", horario:"Lun-Vie 14:00-22:00", experiencia:"20 años", avatar:"https://randomuser.me/api/portraits/men/90.jpg" },
  // Cardiología
  { id:"M06", nombre:"Dr. Fernando Almeida",  especialidad:"Cardiología",       cedula:"1701234566", horario:"Lun-Vie 8:00-15:00",  experiencia:"18 años", avatar:"https://randomuser.me/api/portraits/men/80.jpg" },
  { id:"M07", nombre:"Dra. Valeria Mora",     especialidad:"Cardiología",       cedula:"1701234567", horario:"Lun-Jue 9:00-17:00",  experiencia:"11 años", avatar:"https://randomuser.me/api/portraits/women/61.jpg" },
  { id:"M08", nombre:"Dr. Santiago Páez",     especialidad:"Cardiología",       cedula:"1701234568", horario:"Mar-Sáb 8:00-16:00",  experiencia:"22 años", avatar:"https://randomuser.me/api/portraits/men/86.jpg" },
  { id:"M09", nombre:"Dra. Camila Vásquez",   especialidad:"Cardiología",       cedula:"1701234569", horario:"Lun-Vie 10:00-18:00", experiencia:"9 años",  avatar:"https://randomuser.me/api/portraits/women/53.jpg" },
  { id:"M10", nombre:"Dr. Héctor Ramos",      especialidad:"Cardiología",       cedula:"1701234570", horario:"Lun-Vie 7:00-14:00",  experiencia:"14 años", avatar:"https://randomuser.me/api/portraits/men/83.jpg" },
  // Pediatría
  { id:"M11", nombre:"Dra. Isabel Flores",    especialidad:"Pediatría",         cedula:"1701234571", horario:"Lun-Vie 8:00-16:00",  experiencia:"13 años", avatar:"https://randomuser.me/api/portraits/women/72.jpg" },
  { id:"M12", nombre:"Dr. Diego Andrade",     especialidad:"Pediatría",         cedula:"1701234572", horario:"Lun-Sáb 9:00-17:00",  experiencia:"7 años",  avatar:"https://randomuser.me/api/portraits/men/54.jpg" },
  { id:"M13", nombre:"Dra. Mónica Suárez",    especialidad:"Pediatría",         cedula:"1701234573", horario:"Mar-Sáb 8:00-15:00",  experiencia:"16 años", avatar:"https://randomuser.me/api/portraits/women/59.jpg" },
  { id:"M14", nombre:"Dr. Javier Espinoza",   especialidad:"Pediatría",         cedula:"1701234574", horario:"Lun-Vie 7:00-15:00",  experiencia:"10 años", avatar:"https://randomuser.me/api/portraits/men/61.jpg" },
  { id:"M15", nombre:"Dra. Ana Terán",        especialidad:"Pediatría",         cedula:"1701234575", horario:"Lun-Vie 14:00-22:00", experiencia:"5 años",  avatar:"https://randomuser.me/api/portraits/women/49.jpg" },
  // Ginecología
  { id:"M16", nombre:"Dra. Lucía Benítez",    especialidad:"Ginecología",       cedula:"1701234576", horario:"Lun-Vie 8:00-16:00",  experiencia:"14 años", avatar:"https://randomuser.me/api/portraits/women/67.jpg" },
  { id:"M17", nombre:"Dr. Raúl Paredes",      especialidad:"Ginecología",       cedula:"1701234577", horario:"Lun-Sáb 9:00-17:00",  experiencia:"19 años", avatar:"https://randomuser.me/api/portraits/men/92.jpg" },
  { id:"M18", nombre:"Dra. Elena Castro",     especialidad:"Ginecología",       cedula:"1701234578", horario:"Mar-Vie 8:00-15:00",   experiencia:"11 años", avatar:"https://randomuser.me/api/portraits/women/73.jpg" },
  { id:"M19", nombre:"Dra. Fernanda Ruiz",    especialidad:"Ginecología",       cedula:"1701234579", horario:"Lun-Vie 10:00-18:00", experiencia:"8 años",  avatar:"https://randomuser.me/api/portraits/women/51.jpg" },
  { id:"M20", nombre:"Dr. Mauricio León",     especialidad:"Ginecología",       cedula:"1701234580", horario:"Lun-Vie 7:00-14:00",  experiencia:"23 años", avatar:"https://randomuser.me/api/portraits/men/96.jpg" },
  // Traumatología
  { id:"M21", nombre:"Dr. Pablo Coronel",     especialidad:"Traumatología",     cedula:"1701234581", horario:"Lun-Vie 8:00-16:00",  experiencia:"17 años", avatar:"https://randomuser.me/api/portraits/men/59.jpg" },
  { id:"M22", nombre:"Dra. Carmen Ríos",      especialidad:"Traumatología",     cedula:"1701234582", horario:"Lun-Sáb 9:00-17:00",  experiencia:"12 años", avatar:"https://randomuser.me/api/portraits/women/74.jpg" },
  { id:"M23", nombre:"Dr. Luis Montero",      especialidad:"Traumatología",     cedula:"1701234583", horario:"Mar-Sáb 7:00-14:00",  experiencia:"20 años", avatar:"https://randomuser.me/api/portraits/men/88.jpg" },
  { id:"M24", nombre:"Dra. Gabriela Ortiz",   especialidad:"Traumatología",     cedula:"1701234584", horario:"Lun-Vie 14:00-22:00", experiencia:"9 años",  avatar:"https://randomuser.me/api/portraits/women/62.jpg" },
  { id:"M25", nombre:"Dr. Tomás Herrera",     especialidad:"Traumatología",     cedula:"1701234585", horario:"Lun-Vie 8:00-15:00",  experiencia:"15 años", avatar:"https://randomuser.me/api/portraits/men/65.jpg" },
  // Neurología
  { id:"M26", nombre:"Dra. Adriana Vega",     especialidad:"Neurología",        cedula:"1701234586", horario:"Lun-Vie 8:00-16:00",  experiencia:"16 años", avatar:"https://randomuser.me/api/portraits/women/69.jpg" },
  { id:"M27", nombre:"Dr. Nicolás Ponce",     especialidad:"Neurología",        cedula:"1701234587", horario:"Lun-Sáb 9:00-17:00",  experiencia:"21 años", avatar:"https://randomuser.me/api/portraits/men/93.jpg" },
  { id:"M28", nombre:"Dra. Daniela Salinas",  especialidad:"Neurología",        cedula:"1701234588", horario:"Mar-Vie 8:00-15:00",   experiencia:"10 años", avatar:"https://randomuser.me/api/portraits/women/57.jpg" },
  { id:"M29", nombre:"Dr. Eduardo Naranjo",   especialidad:"Neurología",        cedula:"1701234589", horario:"Lun-Vie 10:00-18:00", experiencia:"13 años", avatar:"https://randomuser.me/api/portraits/men/70.jpg" },
  { id:"M30", nombre:"Dra. Mariana Játiva",   especialidad:"Neurología",        cedula:"1701234590", horario:"Lun-Vie 7:00-14:00",  experiencia:"7 años",  avatar:"https://randomuser.me/api/portraits/women/44.jpg" },
  // Dermatología
  { id:"M31", nombre:"Dra. Paulina Chávez",   especialidad:"Dermatología",      cedula:"1701234591", horario:"Lun-Vie 8:00-16:00",  experiencia:"11 años", avatar:"https://randomuser.me/api/portraits/women/63.jpg" },
  { id:"M32", nombre:"Dr. Cristian Bernal",   especialidad:"Dermatología",      cedula:"1701234592", horario:"Lun-Sáb 9:00-17:00",  experiencia:"8 años",  avatar:"https://randomuser.me/api/portraits/men/51.jpg" },
  { id:"M33", nombre:"Dra. Stephanie Mora",   especialidad:"Dermatología",      cedula:"1701234593", horario:"Mar-Sáb 8:00-15:00",  experiencia:"14 años", avatar:"https://randomuser.me/api/portraits/women/55.jpg" },
  { id:"M34", nombre:"Dr. Alexis Quiñones",   especialidad:"Dermatología",      cedula:"1701234594", horario:"Lun-Vie 14:00-22:00", experiencia:"6 años",  avatar:"https://randomuser.me/api/portraits/men/53.jpg" },
  { id:"M35", nombre:"Dra. Natalia Cárdenas", especialidad:"Dermatología",      cedula:"1701234595", horario:"Lun-Vie 8:00-15:00",  experiencia:"18 años", avatar:"https://randomuser.me/api/portraits/women/76.jpg" },
  // Oftalmología
  { id:"M36", nombre:"Dr. Gustavo Salas",     especialidad:"Oftalmología",      cedula:"1701234596", horario:"Lun-Vie 8:00-16:00",  experiencia:"19 años", avatar:"https://randomuser.me/api/portraits/men/81.jpg" },
  { id:"M37", nombre:"Dra. Verónica Acosta",  especialidad:"Oftalmología",      cedula:"1701234597", horario:"Lun-Sáb 9:00-17:00",  experiencia:"12 años", avatar:"https://randomuser.me/api/portraits/women/70.jpg" },
  { id:"M38", nombre:"Dr. Marcelo Trujillo",  especialidad:"Oftalmología",      cedula:"1701234598", horario:"Mar-Sáb 7:00-14:00",  experiencia:"16 años", avatar:"https://randomuser.me/api/portraits/men/87.jpg" },
  { id:"M39", nombre:"Dra. Jimena Albán",     especialidad:"Oftalmología",      cedula:"1701234599", horario:"Lun-Vie 10:00-18:00", experiencia:"9 años",  avatar:"https://randomuser.me/api/portraits/women/66.jpg" },
  { id:"M40", nombre:"Dr. Byron Cáceres",     especialidad:"Oftalmología",      cedula:"1701234600", horario:"Lun-Vie 7:00-14:00",  experiencia:"22 años", avatar:"https://randomuser.me/api/portraits/men/94.jpg" },
  // Gastroenterología
  { id:"M41", nombre:"Dra. Rocío Ulloa",      especialidad:"Gastroenterología", cedula:"1701234601", horario:"Lun-Vie 8:00-16:00",  experiencia:"15 años", avatar:"https://randomuser.me/api/portraits/women/60.jpg" },
  { id:"M42", nombre:"Dr. Jorge Peñafiel",    especialidad:"Gastroenterología", cedula:"1701234602", horario:"Lun-Sáb 9:00-17:00",  experiencia:"11 años", avatar:"https://randomuser.me/api/portraits/men/76.jpg" },
  { id:"M43", nombre:"Dra. Silvia Dávila",    especialidad:"Gastroenterología", cedula:"1701234603", horario:"Mar-Vie 8:00-15:00",   experiencia:"17 años", avatar:"https://randomuser.me/api/portraits/women/71.jpg" },
  { id:"M44", nombre:"Dr. César Proaño",      especialidad:"Gastroenterología", cedula:"1701234604", horario:"Lun-Vie 14:00-22:00", experiencia:"8 años",  avatar:"https://randomuser.me/api/portraits/men/62.jpg" },
  { id:"M45", nombre:"Dra. Beatriz Mena",     especialidad:"Gastroenterología", cedula:"1701234605", horario:"Lun-Vie 8:00-15:00",  experiencia:"24 años", avatar:"https://randomuser.me/api/portraits/women/85.jpg" },
  // Psiquiatría
  { id:"M46", nombre:"Dr. Iván Zambrano",     especialidad:"Psiquiatría",       cedula:"1701234606", horario:"Lun-Vie 8:00-16:00",  experiencia:"20 años", avatar:"https://randomuser.me/api/portraits/men/95.jpg" },
  { id:"M47", nombre:"Dra. Lorena Rivadeneira",especialidad:"Psiquiatría",      cedula:"1701234607", horario:"Lun-Sáb 9:00-17:00",  experiencia:"13 años", avatar:"https://randomuser.me/api/portraits/women/75.jpg" },
  { id:"M48", nombre:"Dr. Andrés Segovia",    especialidad:"Psiquiatría",       cedula:"1701234608", horario:"Mar-Sáb 8:00-15:00",  experiencia:"10 años", avatar:"https://randomuser.me/api/portraits/men/58.jpg" },
  { id:"M49", nombre:"Dra. Tatiana Barriga",  especialidad:"Psiquiatría",       cedula:"1701234609", horario:"Lun-Vie 10:00-18:00", experiencia:"16 años", avatar:"https://randomuser.me/api/portraits/women/64.jpg" },
  { id:"M50", nombre:"Dr. Marco Cabrera",     especialidad:"Psiquiatría",       cedula:"1701234610", horario:"Lun-Vie 7:00-14:00",  experiencia:"7 años",  avatar:"https://randomuser.me/api/portraits/men/66.jpg" },
  // Cirugía General
  { id:"M51", nombre:"Dr. Xavier Palacios",   especialidad:"Cirugía General",   cedula:"1701234611", horario:"Lun-Vie 8:00-16:00",  experiencia:"25 años", avatar:"https://randomuser.me/api/portraits/men/91.jpg" },
  { id:"M52", nombre:"Dra. Alexandra Noboa",  especialidad:"Cirugía General",   cedula:"1701234612", horario:"Lun-Sáb 9:00-17:00",  experiencia:"14 años", avatar:"https://randomuser.me/api/portraits/women/79.jpg" },
  { id:"M53", nombre:"Dr. Brayan Rosero",     especialidad:"Cirugía General",   cedula:"1712345678", horario:"Turnos rotativos con guardias", experiencia:"5 años", avatar:"https://randomuser.me/api/portraits/men/30.jpg" },
  { id:"M54", nombre:"Dra. Catalina Viteri",  especialidad:"Cirugía General",   cedula:"1701234614", horario:"Lun-Vie 14:00-22:00", experiencia:"11 años", avatar:"https://randomuser.me/api/portraits/women/68.jpg" },
  { id:"M55", nombre:"Dr. Wilmer Quishpe",    especialidad:"Cirugía General",   cedula:"1701234615", horario:"Lun-Vie 8:00-15:00",  experiencia:"18 años", avatar:"https://randomuser.me/api/portraits/men/85.jpg" },
];

// ── Inicializar médicos en Firestore ───────────────
async function inicializarMedicos() {
  const snap = await getDocs(collection(db, "medicos"));
  if (!snap.empty) return;
  for (const m of MEDICOS) await setDoc(doc(db, "medicos", m.id), m);
}

// ── Validación cédula ecuatoriana completa ─────────
// Verifica algoritmo oficial + que la provincia sea válida (01-24)
// No restringe a Pichincha (17) — acepta cualquier provincia nacional
function validarCedula(cedula) {
  if (!cedula || !/^\d{10}$/.test(cedula)) return false;
  const d = cedula.split("").map(Number);
  const prov = parseInt(cedula.substring(0, 2));
  // Solo provincias ecuatorianas válidas (01-24)
  if (prov < 1 || prov > 24) return false;
  const coef = [2,1,2,1,2,1,2,1,2];
  let suma = 0;
  for (let i = 0; i < 9; i++) {
    let v = d[i] * coef[i];
    if (v >= 10) v -= 9;
    suma += v;
  }
  const ver = suma % 10 === 0 ? 0 : 10 - (suma % 10);
  return ver === d[9];
}

// ── Sanitizar texto ────────────────────────────────
function sanitize(str) {
  if (!str) return "";
  return str.replace(/[<>"'`\\]/g, "").trim();
}

// ── Dark mode ──────────────────────────────────────
function initDarkMode() {
  if (localStorage.getItem("medisys_dark") === "true")
    document.documentElement.classList.add("dark");
}
function toggleDark() {
  const on = document.documentElement.classList.toggle("dark");
  localStorage.setItem("medisys_dark", on);
  const btn = document.getElementById("darkBtn");
  if (btn) btn.textContent = on ? "☀️" : "🌙";
}
initDarkMode();

export {
  auth, db, GoogleAuthProvider, signInWithPopup,
  createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged,
  collection, doc, setDoc, getDoc, getDocs, addDoc, query, where, orderBy,
  updateDoc, deleteDoc, serverTimestamp,
  MEDICOS, ESPECIALIDADES, inicializarMedicos, validarCedula, sanitize, toggleDark
};
