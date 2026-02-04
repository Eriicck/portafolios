import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  ArrowUpRight,
  X, 
  ChevronDown, 
  CheckCircle2, 
  Layout, 
  LayoutDashboard, 
  Bot, 
  Code, 
  Zap, 
  Database, 
  Smartphone,
  ExternalLink,
  Mail,
  Send,
  Moon,
  Sun,
  Globe,
  Cpu,
  MonitorPlay,
  Layers,
  Home,
  Briefcase,
  User
} from 'lucide-react';

/**
 * CONFIGURACIÓN DE IMAGEN DE PERFIL
 */
const MI_FOTO_URL = "https://firebasestorage.googleapis.com/v0/b/misuperappmayorista.firebasestorage.app/o/Foto%20perfil%20Febrero%202026%20IA%20copia%20sin%20marca%20de%20agua.png?alt=media&token=531dac6f-fd71-49de-bdd2-434e57e600dd";

/**
 * DATOS DEL TECH STACK (LOGOS REALES)
 */
const trustedTech = [
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'Tailwind CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Vite', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vite/vite-original.svg' },
  { name: 'Firebase', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
  { name: 'n8n', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/53/N8n-logo-new.svg' },
  { name: 'OpenAI', logo: 'https://cdn.worldvectorlogo.com/logos/openai-2.svg' },
  { name: 'Google Gemini', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg' },
];

const categories = [
  { 
    id: 'web', 
    name: 'Web & E-commerce', 
    description: 'Interfaces de conversión global.',
    icon: <Layout strokeWidth={1.5} size={24} /> 
  },
  { 
    id: 'systems', 
    name: 'Sistemas & CRM', 
    description: 'Arquitectura de datos escalable.',
    icon: <LayoutDashboard strokeWidth={1.5} size={24} /> 
  },
  { 
    id: 'automation', 
    name: 'Inteligencia Artificial', 
    description: 'Agentes autónomos 24/7.',
    icon: <Bot strokeWidth={1.5} size={24} /> 
  },
];

const projects = [
  {
    id: 1,
    title: "Landing Page de Alto Impacto",
    category: "web",
    status: "Esencial",
    demoUrl: "https://google.com", 
    desc: "Estructura persuasiva para captura de leads.",
    details: "Arquitectura orientada a la conversión inmediata con integración de API de mensajería.",
    backInfo: "Stack: React + Tailwind. Performance: 99/100 Lighthouse.",
    tags: ["Conversión", "UX/UI"]
  },
  {
    id: 101, 
    title: "Agentes IA Autónomos",
    category: "automation",
    status: "Innovación",
    demoUrl: "https://openai.com", 
    desc: "Personal digital operativo 24/7.",
    details: "Entrenamiento de LLMs con datos específicos para soporte y ventas automáticas.",
    backInfo: "Engine: GPT-4o + n8n. Eficiencia operativa +60%.",
    tags: ["LLM", "RAG"]
  },
  {
    id: 5,
    title: "CRM: Centro de Comando",
    category: "systems",
    status: "Gestión",
    demoUrl: "", 
    desc: "Centralización de operaciones empresariales.",
    details: "Sistema SaaS para gestión de bases de datos y seguimiento de KPIs en tiempo real.",
    backInfo: "Database: Firebase Firestore. Gestión multiusuario segura.",
    tags: ["SaaS", "Admin"]
  },
  {
    id: 2,
    title: "E-commerce Pro",
    category: "web",
    status: "Ventas",
    demoUrl: "",
    desc: "Tienda online sin comisiones.",
    details: "Carrito inteligente con envío de órdenes detalladas a canales de despacho.",
    backInfo: "Integración: Checkout global y Stripe Payments.",
    tags: ["E-commerce", "Stripe"]
  },
  {
    id: 6,
    title: "Dashboard Logístico",
    category: "systems",
    status: "Control",
    demoUrl: "",
    desc: "Trazabilidad de envíos y flotas.",
    details: "Panel de control para monitoreo de activos y optimización de rutas.",
    backInfo: "Visualización: Mapas dinámicos en tiempo real.",
    tags: ["Métricas", "Tracking"]
  },
  {
    id: 102, 
    title: "Automatización de Flujos",
    category: "automation",
    status: "Eficiencia",
    demoUrl: "",
    desc: "Interconexión de aplicaciones (API).",
    details: "Eliminación de tareas manuales conectando todo tu stack de software.",
    backInfo: "Flujo: Lead -> CRM -> WhatsApp -> Email.",
    tags: ["n8n", "Webhooks"]
  }
];

/**
 * COMPONENTES AUXILIARES
 */

const Reveal = ({ children, className = "", delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const ProjectFlipCard = ({ project, isDark, onClick }) => (
  <div className="group h-[380px] [perspective:1500px] cursor-pointer" onClick={() => onClick(project)}>
    <div className="relative h-full w-full rounded-2xl transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-xl">
      {/* Cara Frontal */}
      <div className={`absolute inset-0 h-full w-full rounded-2xl border p-8 flex flex-col justify-between [backface-visibility:hidden] ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
        <div>
          <div className="flex justify-between items-start mb-6">
            <span className={`text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded border ${isDark ? 'bg-zinc-950 border-zinc-700 text-zinc-400' : 'bg-zinc-50 border-zinc-200 text-zinc-500'}`}>
               {project.category}
            </span>
            <ArrowUpRight size={18} className={isDark ? 'text-zinc-700 group-hover:text-green-500' : 'text-zinc-300 group-hover:text-black'} />
          </div>
          <h3 className={`text-2xl font-medium mb-3 ${isDark ? 'text-white' : 'text-black'}`}>{project.title}</h3>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>{project.desc}</p>
        </div>
        <div className="flex gap-3 text-[10px] font-bold text-zinc-500 uppercase tracking-tighter">
           {project.tags.map((t, i) => <span key={i}>#{t}</span>)}
        </div>
      </div>

      {/* Cara Trasera */}
      <div className={`absolute inset-0 h-full w-full rounded-2xl border p-8 flex flex-col justify-center items-center text-center [backface-visibility:hidden] [transform:rotateY(180deg)] ${isDark ? 'bg-zinc-800 border-zinc-700' : 'bg-zinc-100 border-zinc-300'}`}>
         <div className="mb-4 p-3 rounded-full bg-green-500/10 text-green-500">
            <Layers size={24} />
         </div>
         <h4 className={`text-lg font-medium mb-2 ${isDark ? 'text-white' : 'text-black'}`}>Stack Técnico</h4>
         <p className={`text-sm mb-6 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>{project.backInfo}</p>
         <button className="text-[10px] font-bold uppercase tracking-widest py-2 px-6 rounded-full bg-black text-white">
            Detalles completos
         </button>
      </div>
    </div>
  </div>
);

// MODAL LIMPIO
const Modal = ({ isOpen, onClose, children, title, isDark }) => {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className={`relative w-full max-w-4xl border shadow-2xl rounded-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh] ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
        <div className={`flex items-center justify-between p-6 border-b ${isDark ? 'border-zinc-800' : 'border-zinc-100'}`}>
          <h3 className={`text-xl font-serif font-medium ${isDark ? 'text-white' : 'text-black'}`}>{title}</h3>
          <button onClick={onClose} className={`p-2 transition-colors ${isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-400 hover:text-black'}`}>
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>
        <div className="p-8 overflow-y-auto custom-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};

// BOTON GENERICO
const OpenButton = ({ children, onClick, variant = 'primary', className = '', type="button", isDark }) => {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 text-sm font-medium transition-all duration-300 ease-in-out border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 relative overflow-hidden group";
  
  const variants = {
    primary: isDark 
      ? "bg-white text-black hover:bg-zinc-200 border-transparent focus:ring-white" 
      : "bg-black text-white hover:bg-zinc-800 border-transparent focus:ring-black",
    outline: isDark
      ? "bg-transparent text-white border-zinc-700 hover:bg-zinc-800 focus:ring-zinc-500"
      : "bg-transparent text-black border-zinc-300 hover:bg-zinc-50 focus:ring-black",
  };

  return (
    <button type={type} onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

// SLOGAN DINAMICO
const DynamicTagline = ({ isDark, text }) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const textRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!textRef.current || window.innerWidth < 768) return; // Desactivar movimiento en mobile para evitar scroll
    const { left, top, width, height } = textRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 20; 
    const y = (e.clientY - top - height / 2) / 20; 
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div 
      className="perspective-container inline-block cursor-default py-4 w-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      ref={textRef}
    >
      <p 
        className={`text-xl md:text-3xl font-light leading-relaxed transition-colors duration-300 slogan-animate-mobile ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px)`,
          transition: 'transform 0.1s ease-out',
          willChange: 'transform'
        }}
      >
        {text}
      </p>
    </div>
  );
};


export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [formStep, setFormStep] = useState(0);
  const [heroActive, setHeroActive] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // ESTADOS DEL FORMULARIO
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneCode, setPhoneCode] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setHeroActive(true);
    // Verificar si es desktop antes de agregar listener para ahorrar recursos en mobile
    const handleMouseMove = (e) => {
        if(window.innerWidth > 768) setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setFormStep(1);
    setTimeout(() => {
      setFormStep(2);
      setTimeout(() => {
        setFormStep(0);
        // Limpiar formulario
        setName(''); setEmail(''); setPhoneCode(''); setPhoneNumber(''); setMessage('');
      }, 4000);
    }, 1500);
  };

  return (
    // Agregado overflow-x-hidden para prevenir scroll horizontal en mobile
    <div className={`min-h-screen font-sans selection:bg-green-500 selection:text-white transition-colors duration-500 overflow-x-hidden ${isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-white text-zinc-900'}`}>
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&display=swap');
        .font-sans { font-family: 'Inter', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
        
        .parallax-hero {
          background-image: url('https://automatizaia.net/wp-content/uploads/2025/11/robot-futurista-inteligencia-artificial-automatiza-ia.webp-scaled.png');
          background-size: cover;
          background-position: center;
          background-attachment: scroll;
        }

        .parallax-contact {
          background-image: url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop'); 
          background-size: cover;
          background-position: center;
          background-attachment: scroll;
        }

        .parallax-tech {
          background-image: url('https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop'); 
          background-size: cover;
          background-position: center;
          background-attachment: scroll;
        }

        @media (min-width: 768px) {
          .parallax-hero, .parallax-contact, .parallax-tech { background-attachment: fixed; }
        }

        .clip-cyborg {
           clip-path: polygon(15% 0, 100% 0, 100% 85%, 85% 100%, 0 100%, 0 15%);
        }

        .human-tech-filter {
           filter: contrast(110%) saturate(120%);
        }
      `}</style>

      {/* NAVBAR SUPERIOR (Escritorio: Completo | Mobile: Solo Logo) */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-md border-b transition-all duration-500 ${isDark ? 'bg-zinc-950/80 border-zinc-800' : 'bg-white/80 border-zinc-100'}`}>
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className={`w-9 h-9 flex items-center justify-center border-2 rounded-lg transition-colors ${isDark ? 'border-white text-white group-hover:bg-white group-hover:text-black' : 'border-black text-black group-hover:bg-black group-hover:text-white'}`}>
               <span className="font-serif font-bold italic text-lg">E</span>
            </div>
            <span className={`font-semibold tracking-tighter text-xl ${isDark ? 'text-white' : 'text-black'}`}>Erick C.</span>
          </div>
          
          {/* Enlaces SOLO para Escritorio */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <div className={`flex gap-8 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              <button onClick={() => document.getElementById('work').scrollIntoView({ behavior: 'smooth' })} className="hover:text-green-500 transition-colors">Enfoque</button>
              <button onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })} className="hover:text-green-500 transition-colors">Perfil</button>
              <button onClick={() => document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' })} className="hover:text-green-500 transition-colors">Catálogo</button>
            </div>
            <button 
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-full transition-all ${isDark ? 'bg-zinc-800 text-yellow-400' : 'bg-zinc-100 text-zinc-600'}`}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* NAVBAR INFERIOR (Solo Mobile - Estilo App) */}
      <nav className={`fixed bottom-0 w-full z-50 md:hidden border-t backdrop-blur-lg pb-safe transition-all duration-300 ${isDark ? 'bg-zinc-950/90 border-zinc-800' : 'bg-white/90 border-zinc-200'}`}>
        <div className="grid grid-cols-4 h-16 items-center justify-items-center">
            <button onClick={() => document.getElementById('work').scrollIntoView({ behavior: 'smooth' })} className={`flex flex-col items-center gap-1 p-2 ${isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-black'}`}>
               <Zap size={20} strokeWidth={1.5} />
               <span className="text-[10px] font-medium">Enfoque</span>
            </button>
            <button onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })} className={`flex flex-col items-center gap-1 p-2 ${isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-black'}`}>
               <Bot size={20} strokeWidth={1.5} />
               <span className="text-[10px] font-medium">Perfil</span>
            </button>
            <button onClick={() => document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' })} className={`flex flex-col items-center gap-1 p-2 ${isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-black'}`}>
               <Layers size={20} strokeWidth={1.5} />
               <span className="text-[10px] font-medium">Catálogo</span>
            </button>
            <button 
              onClick={() => setIsDark(!isDark)}
              className={`flex flex-col items-center gap-1 p-2 ${isDark ? 'text-yellow-400' : 'text-zinc-600'}`}
            >
               {isDark ? <Sun size={20} strokeWidth={1.5} /> : <Moon size={20} strokeWidth={1.5} />}
               <span className="text-[10px] font-medium">{isDark ? 'Light' : 'Dark'}</span>
            </button>
        </div>
      </nav>

      {/* HERO SECTION - ENTRADAS STAGGERED */}
      <header className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        <div className={`absolute inset-0 parallax-hero filter transition-opacity duration-1000 ${isDark ? 'opacity-40 grayscale-[20%]' : 'opacity-30'}`} />
        <div className={`absolute inset-0 ${isDark ? 'bg-zinc-950/80' : 'bg-white/80'}`} />

        <div className="relative z-10 container mx-auto px-6 text-center max-w-5xl">
          
          {/* TÍTULO - ENTRADA 1 */}
          <div className={`transition-all duration-1000 transform ${heroActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h1 className={`text-6xl md:text-9xl font-serif font-medium leading-none mb-4 tracking-tighter ${isDark ? 'text-white' : 'text-black'}`}>
              Soluciones Digitales
            </h1>
          </div>

          {/* SLOGAN - ENTRADA 2 CON MOVIMIENTO MOUSE */}
          <div 
            className={`transition-all duration-1000 delay-300 transform ${heroActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
             <DynamicTagline 
               isDark={isDark} 
               text="Arquitectura de sistemas autónomos para escalar sin fronteras." 
             />
          </div>

          {/* BOTONES - ENTRADA 3 */}
          <div className={`flex flex-col sm:flex-row gap-6 justify-center transition-all duration-1000 delay-500 transform ${heroActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <OpenButton isDark={isDark} onClick={() => document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' })}>
              Ver Soluciones
            </OpenButton>
            <OpenButton isDark={isDark} variant="outline" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
              Hablemos
            </OpenButton>
          </div>
        </div>

        <div className={`absolute bottom-24 md:bottom-10 animate-bounce ${isDark ? 'text-zinc-700' : 'text-zinc-400'}`}>
          <ChevronDown size={32} />
        </div>
      </header>

      {/* SECCIÓN ÁREAS DE ENFOQUE */}
      <Reveal className={`py-32 border-t transition-colors ${isDark ? 'border-zinc-900 bg-zinc-900/40' : 'border-zinc-100 bg-zinc-50/50'}`}>
        <div className="container mx-auto px-6">
          <div className="mb-20 max-w-2xl">
              <h2 className={`text-3xl md:text-5xl font-serif font-medium mb-6 ${isDark ? 'text-white' : 'text-black'}`}>Estrategia Digital</h2>
              <p className={`text-xl font-light ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>Diseño de ecosistemas inteligentes que automatizan el crecimiento de su rentabilidad.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {categories.map((cat, idx) => (
              <div key={idx} className={`p-10 border rounded-2xl transition-all hover:border-green-500/30 ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200 shadow-xl shadow-zinc-200/50'}`}>
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-8 border-2 transition-colors ${isDark ? 'bg-zinc-800 text-white border-zinc-700' : 'bg-zinc-50 text-black border-zinc-100'}`}>
                  {cat.icon}
                </div>
                <h3 className={`text-2xl font-medium mb-4 ${isDark ? 'text-white' : 'text-black'}`}>{cat.name}</h3>
                <p className={`leading-relaxed text-lg ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>{cat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* SECCIÓN SOBRE MÍ - PERFIL TECH */}
      <Reveal id="about" className={`py-32 border-t transition-colors ${isDark ? 'bg-zinc-950 border-zinc-900' : 'bg-white border-zinc-100'}`}>
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            <div className="flex flex-col justify-center order-2 md:order-1">
               <h2 className={`text-4xl md:text-6xl font-serif font-medium mb-10 ${isDark ? 'text-white' : 'text-black'}`}>Erick Contreras</h2>
               <div className={`text-xl leading-relaxed space-y-8 text-justify font-light ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                 <p>
                   Ubicado en <strong className={isDark ? 'text-white' : 'text-black font-medium'}>Buenos Aires</strong>, opero como puente tecnológico para empresas globales que buscan soluciones de vanguardia.
                 </p>
                 <p>
                   Mi especialidad es la convergencia entre el desarrollo <span className="text-green-500">Full-Stack</span> y la <span className="italic">Inteligencia Artificial Generativa</span>. Diseño sistemas que permiten a las empresas operar de forma autónoma y escalar sin fricción geográfica.
                 </p>
                 <p>
                   Enfocado en la eficiencia operativa, despliego infraestructura digital robusta bajo estándares de calidad internacional para optimizar cada proceso de negocio.
                 </p>
               </div>
            </div>
            
            {/* AVATAR CYBORG PERSONALIZADO */}
            <div className="relative order-1 md:order-2 flex justify-center">
               <div className="relative w-full max-w-sm aspect-[4/5] clip-cyborg group shadow-2xl">
                  {/* Overlay Filtro Tech Soft */}
                  <div className={`absolute inset-0 z-10 mix-blend-overlay transition-opacity duration-700 ${isDark ? 'bg-gradient-to-tr from-green-900/40 to-blue-900/40 opacity-60 group-hover:opacity-40' : 'bg-gradient-to-tr from-green-100/30 to-blue-100/30 opacity-40'}`}></div>
                  
                  {/* FOTO DE ROSTRO CON FILTRO HUMANO-TECH */}
                  <img 
                    src={MI_FOTO_URL} 
                    alt="Erick Tech Portrait" 
                    className="w-full h-full object-cover human-tech-filter transition-all duration-1000 ease-out group-hover:scale-105" 
                  />
                  
                  {/* Bordes y Luces LED */}
                  <div className={`absolute inset-0 border-2 opacity-30 pointer-events-none z-20 clip-cyborg ${isDark ? 'border-white shadow-[inset_0_0_80px_rgba(34,197,94,0.3)]' : 'border-black'}`}></div>
                  <div className="absolute top-[28%] right-[12%] w-2 h-2 bg-red-500 rounded-full animate-ping z-30 shadow-[0_0_15px_red]"></div>
                  <div className="absolute bottom-[22%] left-[10%] w-20 h-1 bg-green-500/80 blur-[2px] z-30 shadow-[0_0_20px_#4ade80]"></div>
               </div>
               {/* Sombra de fondo asimétrica */}
               <div className={`absolute -z-10 top-8 -right-8 w-full h-full border-2 border-dashed rounded-[3rem] opacity-10 transition-colors duration-1000 ${isDark ? 'border-green-500' : 'border-zinc-400'}`}></div>
            </div>

          </div>
        </div>
      </Reveal>

      {/* NUEVA SECCIÓN: TECH STACK CON PARALLAX Y LOGOS REALES */}
      <section className="relative py-32 overflow-hidden border-t border-zinc-800">
        {/* FONDO PARALLAX TECH */}
        <div className={`absolute inset-0 parallax-tech transition-all duration-1000 ${isDark ? 'opacity-30' : 'opacity-20'}`} />
        {/* CAPA DE OSCURECIMIENTO */}
        <div className={`absolute inset-0 ${isDark ? 'bg-zinc-950/80' : 'bg-white/80'}`} />

        <div className="relative z-10 container mx-auto px-6 text-center">
           <h3 className={`text-sm font-bold uppercase tracking-[0.3em] mb-12 opacity-80 ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
             Tecnologías Clave & Motores IA
           </h3>
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center justify-items-center">
             {trustedTech.map((tech, idx) => (
               <div key={idx} className="group flex flex-col items-center gap-3 transition-transform duration-300 hover:scale-110 cursor-pointer">
                 <img
                   src={tech.logo}
                   alt={`${tech.name} logo`}
                   className={`h-12 w-auto object-contain transition-all duration-500 filter grayscale group-hover:grayscale-0 ${isDark ? 'brightness-200 contrast-50 group-hover:brightness-100 group-hover:contrast-100' : 'brightness-50 contrast-50 group-hover:brightness-100 group-hover:contrast-100'}`}
                   title={tech.name}
                 />
                 <span className={`text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {tech.name}
                 </span>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* CATÁLOGO DE SOLUCIONES - GRID 3D FLIP */}
      <section id="catalog" className={`py-32 border-t transition-colors ${isDark ? 'bg-zinc-950 border-zinc-900' : 'bg-zinc-50 border-zinc-100'}`}>
         <div className="container mx-auto px-6">
            <Reveal className="mb-24 flex flex-col md:flex-row justify-between items-end gap-10">
              <div className="max-w-2xl">
                <h2 className={`text-4xl md:text-7xl font-serif font-medium ${isDark ? 'text-white' : 'text-black'}`}>Mis Proyectos</h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
               {projects.map((proj, idx) => (
                 <Reveal key={proj.id} delay={idx * 150}>
                    <ProjectFlipCard 
                      project={proj} 
                      isDark={isDark} 
                      onClick={setSelectedProject} 
                    />
                 </Reveal>
               ))}
            </div>
         </div>
      </section>

      {/* CONTACTO - GLASSMORPHISM & PARALLAX */}
      <section id="contact" className="relative py-40 overflow-hidden pb-32">
         {/* FONDO IMAGEN CON EFECTO */}
         <div className={`absolute inset-0 parallax-contact transition-all duration-1000 ${isDark ? 'opacity-50' : 'opacity-40'}`} />
         {/* CAPA DE OSCURECIMIENTO SUAVE */}
         <div className={`absolute inset-0 ${isDark ? 'bg-zinc-950/80' : 'bg-white/80'}`} />

        <div className="relative z-10 container mx-auto px-6 max-w-4xl">
          <Reveal className="text-center mb-20">
            <h2 className={`text-5xl md:text-8xl font-serif font-medium mb-6 ${isDark ? 'text-white' : 'text-black'}`}>Conectemos</h2>
            <p className={`text-xl font-light ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>Analicemos cómo integrar tecnología de vanguardia en su estructura hoy mismo.</p>
          </Reveal>

          {/* CAJA GLASSMORPHISM REAL */}
          <Reveal className={`p-10 md:p-20 rounded-[3rem] backdrop-blur-3xl border shadow-2xl transition-all duration-700 transform hover:scale-[1.002] ${isDark ? 'bg-zinc-900/40 border-white/10 shadow-black/60' : 'bg-white/40 border-black/10 shadow-zinc-200/50'}`}>
            {formStep === 2 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in-95">
                <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(34,197,94,0.4)]">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className={`text-3xl font-serif font-medium mb-4 ${isDark ? 'text-white' : 'text-black'}`}>Solicitud Procesada</h3>
                <p className={`text-lg font-light ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>Analizaré su infraestructura y le contactaré en las próximas 24 horas.</p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-12">
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <label className={`text-[10px] font-bold uppercase tracking-[0.2em] ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>Nombre Completo</label>
                    <input 
                      required 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`w-full px-0 py-2 bg-transparent border-b-2 outline-none transition-all duration-300 ${isDark ? 'border-zinc-800 focus:border-green-500 text-white' : 'border-zinc-200 focus:border-black text-black'}`}
                      placeholder="Ej. Juan Pérez"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className={`text-[10px] font-bold uppercase tracking-[0.2em] ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>Email Corporativo</label>
                    <input 
                      required 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full px-0 py-2 bg-transparent border-b-2 outline-none transition-all duration-300 ${isDark ? 'border-zinc-800 focus:border-green-500 text-white' : 'border-zinc-200 focus:border-black text-black'}`}
                      placeholder="email@empresa.com"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className={`text-[10px] font-bold uppercase tracking-[0.2em] ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>Objetivo del Sistema</label>
                  <textarea 
                    required 
                    rows="3" 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`w-full px-0 py-2 bg-transparent border-b-2 outline-none transition-all duration-300 resize-none ${isDark ? 'border-zinc-800 focus:border-green-500 text-white' : 'border-zinc-200 focus:border-black text-black'}`}
                    placeholder="Describa el sistema o automatización que requiere su negocio..."
                  />
                </div>

                <div className="pt-8 flex justify-center md:justify-start">
                  <button type="submit" className={`w-full md:w-auto px-10 py-5 rounded-xl font-bold text-[10px] tracking-[0.3em] uppercase transition-all shadow-2xl group ${isDark ? 'bg-white text-black hover:bg-zinc-100' : 'bg-black text-white hover:bg-zinc-800'}`}>
                    {formStep === 1 ? 'Procesando...' : 'Enviar Mensaje'} 
                    <ArrowRight size={20} className="inline-block ml-4 group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`border-t py-16 transition-colors mb-16 md:mb-0 ${isDark ? 'border-zinc-900 bg-zinc-950 text-zinc-600' : 'border-zinc-200 bg-white text-zinc-400'}`}>
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
           <div className="flex items-center gap-4 group">
              <div className={`w-10 h-10 border-2 flex items-center justify-center font-serif font-bold italic transition-all duration-500 ${isDark ? 'border-zinc-800 text-zinc-500 group-hover:border-white group-hover:text-white' : 'border-zinc-300 text-zinc-400 group-hover:border-black group-hover:text-black'}`}>E</div>
              <span className="text-xs uppercase tracking-[0.3em] font-medium">Erick Contreras &mdash; 2024</span>
           </div>
           <div className="flex flex-wrap justify-center gap-12 text-[10px] font-bold uppercase tracking-[0.2em]">
              <a href="mailto:contrerasc479@gmail.com" className="hover:text-green-500 transition-colors">Direct Email</a>
              <a href="https://wa.me/541136013353" target="_blank" rel="noreferrer" className="hover:text-green-500 transition-colors">Secure Chat</a>
              <a href="#" className="hover:text-green-500 transition-colors">LinkedIn</a>
           </div>
        </div>
      </footer>

      {/* MODAL DETALLES PROYECTO */}
      <Modal isDark={isDark} isOpen={!!selectedProject} onClose={() => setSelectedProject(null)} title={selectedProject?.title}>
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
           <div className="flex items-center gap-4">
             <span className={`px-5 py-2 text-[10px] font-bold rounded-full uppercase tracking-widest ${isDark ? 'bg-white text-black' : 'bg-black text-white'}`}>{selectedProject?.category}</span>
             <span className={`px-5 py-2 text-[10px] font-bold rounded-full border uppercase tracking-widest ${isDark ? 'bg-zinc-800 text-zinc-400 border-zinc-700' : 'bg-zinc-100 text-zinc-600 border-zinc-200'}`}>{selectedProject?.status}</span>
           </div>

           <div>
             <h4 className={`font-serif text-3xl italic mb-6 leading-relaxed ${isDark ? 'text-zinc-200' : 'text-zinc-800'}`}>{selectedProject?.desc}</h4>
             <div className={`p-10 rounded-3xl border-l-8 border-green-500 shadow-2xl ${isDark ? 'bg-zinc-800/40 border-zinc-700' : 'bg-zinc-50 border-zinc-100'}`}>
               <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-green-500 mb-6 flex items-center gap-3"> <Cpu size={16}/> Solución Aplicada</h5>
               <p className={`text-xl leading-relaxed font-light ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>{selectedProject?.details}</p>
             </div>
           </div>

           <div>
             <h4 className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-6 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>Arquitectura</h4>
             <div className="flex flex-wrap gap-4">
               {selectedProject?.tags.map((tag, i) => (
                 <span key={i} className={`px-5 py-2 border rounded-xl text-sm font-medium ${isDark ? 'bg-zinc-950 border-zinc-800 text-zinc-400' : 'bg-white border-zinc-200 text-zinc-600'}`}>
                   {tag}
                 </span>
               ))}
             </div>
           </div>

           <div className={`pt-12 border-t flex flex-col sm:flex-row gap-6 ${isDark ? 'border-zinc-800' : 'border-zinc-100'}`}>
              {selectedProject?.demoUrl && (
                <a href={selectedProject.demoUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                  <button className={`w-full py-5 rounded-xl text-xs font-bold tracking-[0.2em] uppercase transition-all ${isDark ? 'bg-white text-black hover:bg-green-50' : 'bg-black text-white hover:bg-zinc-800'}`}>
                    Visitar Proyecto <ExternalLink size={16} className="ml-3 inline-block" />
                  </button>
                </a>
              )}
              <button 
                onClick={() => setSelectedProject(null)} 
                className={`flex-1 py-5 rounded-xl text-xs font-bold tracking-[0.2em] uppercase border transition-all ${isDark ? 'border-zinc-700 text-white hover:bg-zinc-800' : 'border-zinc-200 text-black hover:bg-zinc-50'}`}
              >
                Cerrar Detalle
              </button>
           </div>
        </div>
      </Modal>

    </div>
  );
}