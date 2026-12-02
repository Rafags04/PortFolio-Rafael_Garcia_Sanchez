/**
 * Diccionario bilingüe completo (Español / Inglés) para RafaOS (portfolio estilo macOS).
 * Todos los datos proceden del CV oficial de Rafael García Sánchez y GitHub (@Rafags04).
 */
(function () {
  window.Portfolio = window.Portfolio || {};

  const SHARED_CONTACT = {
    phone: '(+34) 644 41 06 02',
    phoneHref: 'tel:+34644410602',
    email: 'rafags0407@gmail.com',
    location: 'Ciudad Real, 13003',
    linkedinUrl: 'https://www.linkedin.com/in/rafael-garcia-sanchez-software/',
    linkedinHandle: 'in/rafael-garcia-sanchez-software',
    githubUser: 'Rafags04',
    githubUrl: 'https://github.com/Rafags04',
    portfolioUrl: 'https://rafags04.github.io/PortFolio-Rafael_Garcia_Sanchez/',
    cvPdfUrl: './assets/CV-Rafael-Garcia-Sanchez.pdf'
  };

  const PROFILES = {
    es: {
      name: 'Rafael García Sánchez',
      role: 'Personal I+D en Grupo Alarcos · Estudiante de Ingeniería Informática',
      institution: 'Universidad de Castilla-La Mancha (UCLM)',
      avatar: './assets/profile-rafa.png',
      about:
        'Personal de I+D en el Grupo de Investigación Alarcos (desde marzo de 2026) y estudiante del Grado en Ingeniería Informática en la UCLM. Motivado por aplicar sus conocimientos en entornos profesionales y de investigación tecnológica, con interés en seguir aprendiendo y desarrollándose, aportando compromiso, responsabilidad y capacidad de trabajo en equipo.',
      contact: SHARED_CONTACT,
      experience: [
        {
          title: 'Personal I+D',
          organization: 'Grupo de Investigación Alarcos · Universidad de Castilla-La Mancha (UCLM)',
          period: 'Marzo 2026 - Actual',
          badge: 'Actual',
          summary:
            'Participación en actividades de investigación y desarrollo tecnológico vinculadas a ingeniería y calidad del software en la Escuela Superior de Informática de Ciudad Real.',
          highlight: true
        }
      ],
      featuredProjects: [
        {
          id: 'lab-multimedia-aerosynth',
          title: 'LabMultimedia — AeroSynth RaceLab Pro (Simulador 3D y Laboratorio Multimedia)',
          image: './assets/projects/lab-multimedia.png',
          imageAlt:
            'Interfaz de AeroSynth RaceLab Pro con simulador 3D en WebGL 2.0 y laboratorio de compresión multimedia',
          problem:
            'Integrar en una única aplicación nativa de escritorio sin motores gráficos externos un simulador de conducción 3D en tiempo real conectado a un banco de pruebas de procesamiento y compresión digital de vídeo, audio y telemetría.',
          solution:
            'Aplicación híbrida autocontenida (.NET 9 + WebView2 y TypeScript) con motor gráfico 3D propio en WebGL 2.0, síntesis acústica multicapa en Web Audio API (19 grabaciones fundidas por RPM), códec de vídeo JPEG baseline completo (YCbCr, DCT 8×8, RLE y Huffman), cuantización de audio (PCM, DPCM y no uniforme), perfiles OTA firmados con SHA-256 y batería de 28 pruebas automáticas.',
          stack: [
            'TypeScript',
            'WebGL 2.0 & Web Audio API',
            'C# (.NET 9 / WebView2)',
            'Códecs DCT · DPCM · Huffman',
            'Web Crypto SHA-256 (OTA)',
            'Vite & Testing'
          ],
          repoUrl: 'https://github.com/Rafags04/LabMultimedia'
        },
        {
          id: 'simulador-pda-permiso-b',
          title: 'SimuladorPDA-PermisoConduccionB — Simulador PDA DGT (Permiso B)',
          image: './assets/projects/simulador-pda.png',
          imageAlt:
            'Captura real en ejecución del Simulador PDA de examen práctico del permiso B',
          problem:
            'Facilitar a los profesores de autoescuela el registro ágil de faltas (leves, deficientes y eliminatorias), tiempos y maniobras desde el móvil durante las clases prácticas, emulando el criterio de evaluación oficial de los examinadores de la DGT.',
          solution:
            'Aplicación web progresiva (PWA) mobile-first con catálogo buscable de faltas, cálculo automático de APTO / NO APTO según criterios DGT, cronómetros de examen y maniobra, historial local con IndexedDB, exportación de informe PDF y despliegue con Flask y Docker.',
          stack: [
            'JavaScript (ES6+)',
            'Vite / PWA',
            'IndexedDB',
            'Python (Flask)',
            'Docker',
            'HTML5 / CSS3'
          ],
          repoUrl: 'https://github.com/Rafags04/SimuladorPDA-PermisoConduccionB'
        },
        {
          id: 'qiskit-maintainability-case-study',
          title: 'qiskit-maintainability-case-study — Análisis Estático de Mantenibilidad en Qiskit',
          image: './assets/projects/qiskit-case-study.png',
          imageAlt:
            'Vista del caso de estudio de análisis estático y circuito cuántico Qiskit con los 8 algoritmos de referencia',
          problem:
            'Disponer de un conjunto reproducible e inalterado de algoritmos cuánticos reales en Qiskit para evaluar métricas estáticas de calidad y mantenibilidad del software cuántico sin depender de simuladores ni ejecución en hardware.',
          solution:
            'Repositorio de estudio con 8 algoritmos cuánticos de referencia procedentes de QCRAFT-Scheduler (Bernstein-Vazirani, Deutsch-Jozsa, Grover, Phase Estimation, Shor, Simon, Teleportation y TSP) preparados para herramientas de análisis estático de métricas cuánticas.',
          stack: [
            'Python',
            'Qiskit',
            'Circuitos Cuánticos',
            'Análisis Estático',
            'Calidad del Software'
          ],
          repoUrl: 'https://github.com/Rafags04/qiskit-maintainability-case-study'
        },
        {
          id: 'red-corporativa-ies-calero',
          title: 'DisenioRedCorporativa-IESAntonioMariaCalero — Diseño de Red Corporativa',
          image: './assets/projects/red-corporativa-pt.png',
          imageAlt:
            'Topología lógica jerárquica en Cisco Packet Tracer de la red corporativa del IES Antonio María Calero',
          problem:
            'Diseñar desde cero una infraestructura de red corporativa segura, escalable y de alta disponibilidad para el IES Antonio María Calero (Pozoblanco), segmentando profesorado, alumnado, secretaría, jefatura, cámaras IP, WiFi, gestión y servidores.',
          solution:
            'Arquitectura jerárquica Top-Down de tres niveles (acceso Cisco 2960, distribución multicapa Cisco 3560 con redundancia HSRP y borde dual Cisco 2911 con NAT y rutas flotantes), 8 VLANs, DHCP Relay, supervisión SNMPv2/NetFlow, presupuesto técnico real y validación completa en Cisco Packet Tracer.',
          stack: [
            'Cisco Packet Tracer',
            'Redes TCP/IP & VLANs',
            'HSRP / Alta Disponibilidad',
            'DHCP & NAT',
            'SNMPv2 & NetFlow',
            'Diseño Top-Down'
          ],
          repoUrl: 'https://github.com/Rafags04/DisenioRedCorporativa-IESAntonioMariaCalero'
        }
      ],
      academicEducation: [
        {
          title: 'Grado en Ingeniería Informática',
          institution: 'Universidad de Castilla-La Mancha',
          period: 'Septiembre 2022 - Actual',
          highlight: true
        },
        {
          title: 'Bachillerato en la modalidad de Ciencias',
          institution: 'Educación Secundaria Postobligatoria',
          period: 'Septiembre 2020 - Mayo 2022',
          highlight: false
        }
      ],
      complementaryCourses: [
        {
          title: 'Capacitación sobre Calidad del software cuántico',
          provider: 'AQC Lab',
          date: 'Febrero 2026',
          featured: true
        },
        {
          title: 'Programa de Competencias Transversales Universitarias',
          provider: 'Aula de Competencias Transversales (UCLM)',
          date: 'Febrero 2025',
          featured: false
        }
      ],
      technicalSkills: [
        'TypeScript & JavaScript (ES6+)',
        'Python (Flask & Qiskit)',
        'Java',
        'C# (.NET 9 / WebView2)',
        'HTML5, CSS3 & WebGL 2.0',
        'Redes TCP/IP & Cisco PT',
        'Bases de datos & IndexedDB',
        'Docker',
        'Git & GitHub',
        'PWA / Vite'
      ],
      techCategories: [
        {
          id: 'languages',
          group: 'languages',
          title: 'Lenguajes de Programación',
          items: [
            { name: 'Java', context: 'POO · JUnit · Ingeniería del Software (UCLM)', level: 'Avanzado', percent: 85 },
            { name: 'TypeScript & JavaScript (ES6+)', context: 'DOM · WebGL 2.0 · Web Audio · PWA · IndexedDB', level: 'Avanzado', percent: 87 },
            { name: 'HTML5 & CSS3', context: 'Maquetación Semántica · CSS Grid / Flexbox · Responsive', level: 'Avanzado', percent: 88 },
            { name: 'Python', context: 'Flask · IBM Qiskit · Automatización y Análisis', level: 'Intermedio-Alto', percent: 80 },
            { name: 'SQL & Bases de Datos', context: 'Diseño Relacional · Consultas · Persistencia Local', level: 'Intermedio-Alto', percent: 76 },
            { name: 'C# (.NET 9)', context: 'Contenedores Nativos de Escritorio · WinForms · WebView2', level: 'Intermedio', percent: 72 }
          ]
        },
        {
          id: 'frameworks',
          group: 'tools',
          title: 'Frameworks, Calidad de Software e I+D',
          items: [
            { name: 'IBM Qiskit', context: 'Circuitos Cuánticos · Mantenibilidad y Métricas Estáticas', level: 'Intermedio', percent: 74 },
            { name: 'JUnit, Maven & JaCoCo', context: 'Testing Unitario · Cobertura de Código · Calidad', level: 'Intermedio-Alto', percent: 78 },
            { name: 'Flask & Vite (PWA)', context: 'Servidores Web · Service Workers · Apps Offline-First', level: 'Intermedio-Alto', percent: 78 }
          ]
        },
        {
          id: 'systems',
          group: 'tools',
          title: 'Redes, Sistemas y Herramientas',
          items: [
            { name: 'Git & GitHub', context: 'Control de Versiones · Flujos de Ramas · GitHub Pages', level: 'Avanzado', percent: 88 },
            { name: 'Redes TCP/IP & Cisco Packet Tracer', context: 'VLANs · HSRP · DHCP · NAT · SNMPv2 · NetFlow', level: 'Intermedio-Alto', percent: 82 },
            { name: 'Docker & Entornos Linux', context: 'Contenedores · Despliegue Reproducible', level: 'Intermedio', percent: 70 }
          ]
        }
      ],
      cvStrengths: ['Java', 'Python', 'SQL', 'Git / GitHub', 'IBM Qiskit'],
      cvOtherTech: [
        'TypeScript / JavaScript',
        'HTML5 / CSS3',
        'C# (.NET 9)',
        'Flask',
        'Docker',
        'Linux',
        'Redes TCP/IP (Cisco Packet Tracer)',
        'JUnit / Maven'
      ],
      softSkills: ['Trabajo en equipo', 'Resolución de problemas'],
      languages: [
        { name: 'Inglés', level: 'Nivel Avanzado (B2)', percent: 75 },
        { name: 'Castellano', level: 'Nativo', percent: 100 }
      ],
      additionalInfo: ['Disponibilidad total', 'Carné de conducir Tipo B']
    },

    en: {
      name: 'Rafael García Sánchez',
      role: 'R&D Staff at Alarcos Group · Computer Engineering Student',
      institution: 'University of Castilla-La Mancha (UCLM)',
      avatar: './assets/profile-rafa.png',
      about:
        'R&D Staff member at the Alarcos Research Group (since March 2026) and Computer Engineering student at UCLM. Motivated to apply engineering knowledge across professional and technology research environments, eager to keep learning and growing while contributing commitment, responsibility, and strong teamwork.',
      contact: SHARED_CONTACT,
      experience: [
        {
          title: 'R&D Staff (Personal I+D)',
          organization: 'Alarcos Research Group · University of Castilla-La Mancha (UCLM)',
          period: 'March 2026 - Present',
          badge: 'Current',
          summary:
            'Contributing to research and technology development in software engineering and software quality at the School of Computer Science in Ciudad Real.',
          highlight: true
        }
      ],
      featuredProjects: [
        {
          id: 'lab-multimedia-aerosynth',
          title: 'LabMultimedia — AeroSynth RaceLab Pro (3D Simulator & Multimedia Lab)',
          image: './assets/projects/lab-multimedia.png',
          imageAlt:
            'Running interface of AeroSynth RaceLab Pro featuring the custom WebGL 2.0 3D engine and multimedia compression lab',
          problem:
            'Unify in a single self-contained native desktop application—without third-party game engines—a real-time 3D driving simulator connected to an engineering workbench for digital video, audio, and telemetry compression.',
          solution:
            'Self-contained hybrid desktop app (.NET 9 + WebView2 and TypeScript) featuring a custom WebGL 2.0 3D engine, 19-layer Web Audio API RPM synthesizer, full baseline JPEG video codec (YCbCr, 8×8 DCT, RLE, Huffman), PCM/DPCM/non-uniform audio quantization, SHA-256 verified OTA profiles, and a 28-test automated suite.',
          stack: [
            'TypeScript',
            'WebGL 2.0 & Web Audio API',
            'C# (.NET 9 / WebView2)',
            'DCT · DPCM · Huffman Codecs',
            'Web Crypto SHA-256 (OTA)',
            'Vite & Testing'
          ],
          repoUrl: 'https://github.com/Rafags04/LabMultimedia'
        },
        {
          id: 'simulador-pda-permiso-b',
          title: 'SimuladorPDA-PermisoConduccionB — DGT Driving Exam PDA Simulator (Category B)',
          image: './assets/projects/simulador-pda.png',
          imageAlt:
            'Live running screenshot of the DGT Category B driving exam PDA simulator',
          problem:
            'Help driving school instructors quickly log driving faults (minor, major, and disqualifying), maneuver timers, and exam progress from a smartphone during practice lessons, following official DGT assessment rules.',
          solution:
            'Mobile-first Progressive Web App (PWA) featuring a searchable fault catalog, automatic PASS / FAIL calculation based on official DGT rules, exam & maneuver timers, offline persistence in IndexedDB, PDF report export, and Flask + Docker deployment.',
          stack: [
            'JavaScript (ES6+)',
            'Vite / PWA',
            'IndexedDB',
            'Python (Flask)',
            'Docker',
            'HTML5 / CSS3'
          ],
          repoUrl: 'https://github.com/Rafags04/SimuladorPDA-PermisoConduccionB'
        },
        {
          id: 'qiskit-maintainability-case-study',
          title: 'qiskit-maintainability-case-study — Quantum Maintainability Static Analysis',
          image: './assets/projects/qiskit-case-study.png',
          imageAlt:
            'Static analysis workspace and Qiskit quantum circuit across the 8 benchmark quantum algorithms',
          problem:
            'Provide an unmodified, reproducible corpus of real Qiskit quantum algorithms to evaluate static quantum software quality and maintainability metrics without relying on simulators or quantum hardware execution.',
          solution:
            'Case study repository featuring 8 reference quantum algorithms sourced from QCRAFT-Scheduler (Bernstein-Vazirani, Deutsch-Jozsa, Grover, Phase Estimation, Shor, Simon, Teleportation, and TSP) prepared for static quantum metrics tools.',
          stack: [
            'Python',
            'Qiskit',
            'Quantum Circuits',
            'Static Analysis',
            'Software Quality'
          ],
          repoUrl: 'https://github.com/Rafags04/qiskit-maintainability-case-study'
        },
        {
          id: 'red-corporativa-ies-calero',
          title: 'DisenioRedCorporativa-IESAntonioMariaCalero — Corporate Network Design',
          image: './assets/projects/red-corporativa-pt.png',
          imageAlt:
            'Hierarchical logical topology in Cisco Packet Tracer for the IES Antonio María Calero corporate network',
          problem:
            'Design from scratch a secure, scalable, high-availability corporate network infrastructure for IES Antonio María Calero (Pozoblanco), logically segmenting faculty, students, administration, management, IP CCTV, WiFi, network management, and internal servers.',
          solution:
            'Three-tier Top-Down hierarchical architecture (Cisco 2960 access switches, redundant Cisco 3560 multilayer distribution switches with HSRP load sharing, and dual Cisco 2911 edge routers with NAT and floating static routes), 8 VLANs, DHCP Relay, SNMPv2/NetFlow monitoring, real hardware budget, and full validation in Cisco Packet Tracer.',
          stack: [
            'Cisco Packet Tracer',
            'TCP/IP & VLANs',
            'HSRP / High Availability',
            'DHCP & NAT',
            'SNMPv2 & NetFlow',
            'Top-Down Design'
          ],
          repoUrl: 'https://github.com/Rafags04/DisenioRedCorporativa-IESAntonioMariaCalero'
        }
      ],
      academicEducation: [
        {
          title: "Bachelor's Degree in Computer Engineering",
          institution: 'University of Castilla-La Mancha (UCLM)',
          period: 'September 2022 - Present',
          highlight: true
        },
        {
          title: 'Science Track High School Diploma (Bachillerato de Ciencias)',
          institution: 'Upper Secondary Education',
          period: 'September 2020 - May 2022',
          highlight: false
        }
      ],
      complementaryCourses: [
        {
          title: 'Quantum Software Quality Training',
          provider: 'AQC Lab',
          date: 'February 2026',
          featured: true
        },
        {
          title: 'University Cross-Functional Skills Program',
          provider: 'Cross-Functional Skills Classroom (UCLM)',
          date: 'February 2025',
          featured: false
        }
      ],
      technicalSkills: [
        'TypeScript & JavaScript (ES6+)',
        'Python (Flask & Qiskit)',
        'Java',
        'C# (.NET 9 / WebView2)',
        'HTML5, CSS3 & WebGL 2.0',
        'TCP/IP Networks & Cisco PT',
        'Databases & IndexedDB',
        'Docker',
        'Git & GitHub',
        'PWA / Vite'
      ],
      techCategories: [
        {
          id: 'languages',
          group: 'languages',
          title: 'Programming Languages',
          items: [
            { name: 'Java', context: 'OOP · JUnit · Software Engineering (UCLM)', level: 'Advanced', percent: 85 },
            { name: 'TypeScript & JavaScript (ES6+)', context: 'DOM · WebGL 2.0 · Web Audio · PWA · IndexedDB', level: 'Advanced', percent: 87 },
            { name: 'HTML5 & CSS3', context: 'Semantic Markup · CSS Grid / Flexbox · Responsive UI', level: 'Advanced', percent: 88 },
            { name: 'Python', context: 'Flask · IBM Qiskit · Scripting & Analysis', level: 'Upper-Intermediate', percent: 80 },
            { name: 'SQL & Databases', context: 'Relational Modeling · Queries · Local Persistence', level: 'Upper-Intermediate', percent: 76 },
            { name: 'C# (.NET 9)', context: 'Native Desktop Containers · WinForms · WebView2', level: 'Intermediate', percent: 72 }
          ]
        },
        {
          id: 'frameworks',
          group: 'tools',
          title: 'Frameworks, Software Quality & R&D',
          items: [
            { name: 'IBM Qiskit', context: 'Quantum Circuits · Maintainability & Static Metrics', level: 'Intermediate', percent: 74 },
            { name: 'JUnit, Maven & JaCoCo', context: 'Unit Testing · Code Coverage · Software Quality', level: 'Upper-Intermediate', percent: 78 },
            { name: 'Flask & Vite (PWA)', context: 'Web Servers · Service Workers · Offline-First Apps', level: 'Upper-Intermediate', percent: 78 }
          ]
        },
        {
          id: 'systems',
          group: 'tools',
          title: 'Networks, Systems & Tooling',
          items: [
            { name: 'Git & GitHub', context: 'Version Control · Branch Workflows · GitHub Pages', level: 'Advanced', percent: 88 },
            { name: 'TCP/IP Networks & Cisco Packet Tracer', context: 'VLANs · HSRP · DHCP · NAT · SNMPv2 · NetFlow', level: 'Upper-Intermediate', percent: 82 },
            { name: 'Docker & Linux Environments', context: 'Containers · Reproducible Deployment', level: 'Intermediate', percent: 70 }
          ]
        }
      ],
      cvStrengths: ['Java', 'Python', 'SQL', 'Git / GitHub', 'IBM Qiskit'],
      cvOtherTech: [
        'TypeScript / JavaScript',
        'HTML5 / CSS3',
        'C# (.NET 9)',
        'Flask',
        'Docker',
        'Linux',
        'TCP/IP Networks (Cisco Packet Tracer)',
        'JUnit / Maven'
      ],
      softSkills: ['Teamwork', 'Problem solving'],
      languages: [
        { name: 'English', level: 'Upper-Intermediate (B2)', percent: 75 },
        { name: 'Spanish', level: 'Native', percent: 100 }
      ],
      additionalInfo: ['Full availability', 'Class B Driving License']
    }
  };

  const UI_STRINGS = {
    es: {
      pageTitle: 'Rafael García Sánchez | RafaOS — Portfolio macOS',
      metaDescription:
        'Portfolio de Rafael García Sánchez: Personal I+D en el Grupo de Investigación Alarcos (UCLM) e Ingeniero Informático en formación. Proyectos en TypeScript, Java, Python, Qiskit, C# (.NET 9) y redes.',
      ogLocale: 'es_ES',
      skipLink: 'Saltar al escritorio',
      menuFinder: 'Finder',
      menuWindow: 'Ventana',
      menuTile: 'Ordenar en mosaico',
      menuShowAll: 'Mostrar todas las ventanas',
      menuMinimizeAll: 'Minimizar todas (Escritorio)',
      menuCvPdf: 'Descargar CV.pdf',
      menuWallpaper: 'Fondo',
      wpBigSur: 'macOS Big Sur (Montañas)',
      wpSequoia: 'macOS Sequoia (Ondas)',
      wpMonterey: 'macOS Monterey (Cañón)',
      wpMojave: 'macOS Mojave (Dunas)',
      wpSonoma: 'macOS Sonoma (Viñedos)',
      widgetHint: 'Haz clic en cualquier aplicación del Dock para abrirla · ⌘K Spotlight',
      spotlightBtnAria: 'Buscar con Spotlight (⌘K)',
      langBtnText: 'EN',
      langBtnAria: 'Switch language to English',
      themeToLight: 'Modo Claro',
      themeToDark: 'Modo Oscuro',
      winAboutTitle: 'Sobre mí — Rafael García',
      winProjectsTitle: 'Proyectos — Rafael García',
      winExpTitle: 'Experiencia Laboral — Rafael García',
      winEduTitle: 'Formación Académica y Certificaciones',
      winTechTitle: 'Tecnologías y Dominio',
      winContactTitle: 'Contactos — Rafael García',
      appAboutName: 'Sobre mí',
      appProjectsName: 'Proyectos',
      appExpName: 'Experiencia',
      appEduName: 'Formación',
      appTechName: 'Tecnologías',
      appContactName: 'Contactos',
      winClose: 'Cerrar ventana',
      winMinimize: 'Minimizar al Dock',
      winZoom: 'Ampliar / Restaurar ventana',
      heroDownloadCv: 'Descargar CV (PDF)',
      heroOpenCv: 'Vista Previa CV…',
      problemLabel: 'Problema',
      solutionLabel: 'Solución',
      repoGithubBtn: 'Ver proyecto en GitHub ↗',
      techFilterAll: 'Todas',
      techFilterLangs: 'Lenguajes',
      techFilterTools: 'Frameworks y Redes',
      eduExperienceTitle: 'Experiencia Profesional',
      eduAcademicTitle: 'Formación Académica',
      eduCoursesTitle: 'Certificaciones',
      languagesHeading: 'Idiomas',
      profileExtraHeading: 'Perfil y Disponibilidad',
      contactPhoneLabel: 'Teléfono',
      contactEmailLabel: 'Email',
      contactLocationLabel: 'Ubicación',
      contactLinkedInLabel: 'LinkedIn',
      contactGitHubLabel: 'GitHub',
      copyBtn: 'Copiar',
      dockAbout: 'Sobre mí',
      dockProjects: 'Proyectos',
      dockExp: 'Experiencia Laboral',
      dockEdu: 'Formación',
      dockTech: 'Tecnologías',
      dockContact: 'Contactos',
      dockCv: 'Vista Previa CV',
      dockLinkedin: 'LinkedIn',
      dockGithubProfile: 'GitHub (@Rafags04)',
      dockPhone: 'Teléfono · 644 41 06 02',
      dockEmail: 'Email · rafags0407@gmail.com',
      spotlightPlaceholder: 'Buscar en RafaOS (proyectos, experiencia, tecnologías, CV…)',
      spotlightEmpty: 'Sin resultados para tu búsqueda.',
      spActProjects: 'Ver Proyectos realizados',
      spActExp: 'Ver Experiencia Laboral (Grupo Alarcos)',
      spActTech: 'Ver Tecnologías y niveles de dominio',
      spActCvPreview: 'Abrir Vista Previa del CV',
      spActCvDownload: 'Descargar CV Original (PDF)',
      spActCopyEmail: 'Copiar email (rafags0407@gmail.com)',
      spActCopyPhone: 'Copiar teléfono ((+34) 644 41 06 02)',
      spActLinkedin: 'Abrir perfil de LinkedIn',
      spActGithub: 'Abrir perfil de GitHub (@Rafags04)',
      spActTile: 'Ordenar y mostrar todas las ventanas',
      spActLang: 'Cambiar idioma (Español / English)',
      spActTheme: 'Cambiar aspecto (Oscuro / Claro)',
      cvModalTitle: 'Vista Previa — Currículum Vitae',
      cvModalCloseTop: 'Cerrar (Esc)',
      cvModalOpenPdf: 'Abrir PDF original',
      cvModalPrint: 'Imprimir / Guardar PDF',
      cvModalClose: 'Cerrar',
      cvSecExp: 'Experiencia Profesional',
      cvSecEdu: 'Formación Académica',
      cvSecProj: 'Proyectos Destacados',
      cvSecCourses: 'Certificaciones',
      cvSecComp: 'Competencias e Idiomas',
      cvLabelStrengths: 'Puntos fuertes',
      cvLabelOtherTech: 'Otras tecnologías utilizadas',
      cvLabelSoft: 'Habilidades',
      cvLabelLang: 'Idiomas',
      cvLabelAdd: 'Disponibilidad',
      toastCopied: '{label} copiado: {val}',
      toastThemeLight: 'Aspecto macOS Claro activado',
      toastThemeDark: 'Aspecto macOS Oscuro activado',
      toastLangChanged: 'Idioma cambiado a Español',
      toastTiled: 'Ventanas ordenadas en mosaico',
      toastWallpaper: 'Fondo cambiado a {name}'
    },

    en: {
      pageTitle: 'Rafael García Sánchez | RafaOS — macOS Portfolio',
      metaDescription:
        'Portfolio of Rafael García Sánchez: R&D Staff at the Alarcos Research Group (UCLM) and Computer Engineering student. Projects in TypeScript, Java, Python, Qiskit, C# (.NET 9), and networking.',
      ogLocale: 'en_GB',
      skipLink: 'Skip to desktop',
      menuFinder: 'Finder',
      menuWindow: 'Window',
      menuTile: 'Tile Windows',
      menuShowAll: 'Show All Windows',
      menuMinimizeAll: 'Minimize All (Desktop)',
      menuCvPdf: 'Download CV.pdf',
      menuWallpaper: 'Wallpaper',
      wpBigSur: 'macOS Big Sur (Mountains)',
      wpSequoia: 'macOS Sequoia (Ribbons)',
      wpMonterey: 'macOS Monterey (Canyon)',
      wpMojave: 'macOS Mojave (Dunes)',
      wpSonoma: 'macOS Sonoma (Vineyards)',
      widgetHint: 'Click any app in the Dock to open it · ⌘K Spotlight',
      spotlightBtnAria: 'Spotlight Search (⌘K)',
      langBtnText: 'ES',
      langBtnAria: 'Cambiar idioma a Español',
      themeToLight: 'Light Mode',
      themeToDark: 'Dark Mode',
      winAboutTitle: 'About This Dev — Rafael García',
      winProjectsTitle: 'Projects — Rafael García',
      winExpTitle: 'Work Experience — Rafael García',
      winEduTitle: 'Academic Education & Certifications',
      winTechTitle: 'Technologies & Proficiency',
      winContactTitle: 'Contacts — Rafael García',
      appAboutName: 'About Me',
      appProjectsName: 'Projects',
      appExpName: 'Experience',
      appEduName: 'Education',
      appTechName: 'Technologies',
      appContactName: 'Contacts',
      winClose: 'Close window',
      winMinimize: 'Minimize to Dock',
      winZoom: 'Zoom / Restore window',
      heroDownloadCv: 'Download CV (PDF)',
      heroOpenCv: 'Quick Look CV…',
      problemLabel: 'Problem',
      solutionLabel: 'Solution',
      repoGithubBtn: 'View project on GitHub ↗',
      techFilterAll: 'All',
      techFilterLangs: 'Languages',
      techFilterTools: 'Frameworks & Networks',
      eduExperienceTitle: 'Professional Experience',
      eduAcademicTitle: 'Academic Background',
      eduCoursesTitle: 'Certifications',
      languagesHeading: 'Languages',
      profileExtraHeading: 'Profile & Availability',
      contactPhoneLabel: 'Phone',
      contactEmailLabel: 'Email',
      contactLocationLabel: 'Location',
      contactLinkedInLabel: 'LinkedIn',
      contactGitHubLabel: 'GitHub',
      copyBtn: 'Copy',
      dockAbout: 'About Me',
      dockProjects: 'Projects',
      dockExp: 'Work Experience',
      dockEdu: 'Education',
      dockTech: 'Technologies',
      dockContact: 'Contacts',
      dockCv: 'CV Preview',
      dockLinkedin: 'LinkedIn',
      dockGithubProfile: 'GitHub (@Rafags04)',
      dockPhone: 'Phone · 644 41 06 02',
      dockEmail: 'Email · rafags0407@gmail.com',
      spotlightPlaceholder: 'Search RafaOS (projects, experience, technologies, CV…)',
      spotlightEmpty: 'No matching actions.',
      spActProjects: 'View Featured Projects',
      spActExp: 'View Work Experience (Alarcos Group)',
      spActTech: 'View Technologies & proficiency levels',
      spActCvPreview: 'Open CV Quick Preview',
      spActCvDownload: 'Download Original CV (PDF)',
      spActCopyEmail: 'Copy email (rafags0407@gmail.com)',
      spActCopyPhone: 'Copy phone ((+34) 644 41 06 02)',
      spActLinkedin: 'Open LinkedIn profile',
      spActGithub: 'Open GitHub profile (@Rafags04)',
      spActTile: 'Tile & show all windows',
      spActLang: 'Switch language (Español / English)',
      spActTheme: 'Toggle appearance (Dark / Light)',
      cvModalTitle: 'Preview — Curriculum Vitae',
      cvModalCloseTop: 'Close (Esc)',
      cvModalOpenPdf: 'Open original PDF',
      cvModalPrint: 'Print / Save as PDF',
      cvModalClose: 'Close',
      cvSecExp: 'Professional Experience',
      cvSecEdu: 'Academic Background',
      cvSecProj: 'Featured Projects',
      cvSecCourses: 'Certifications',
      cvSecComp: 'Skills & Languages',
      cvLabelStrengths: 'Core strengths',
      cvLabelOtherTech: 'Other technologies explored',
      cvLabelSoft: 'Skills',
      cvLabelLang: 'Languages',
      cvLabelAdd: 'Availability',
      toastCopied: '{label} copied: {val}',
      toastThemeLight: 'macOS Light appearance enabled',
      toastThemeDark: 'macOS Dark appearance enabled',
      toastLangChanged: 'Language switched to English',
      toastTiled: 'Windows tiled neatly',
      toastWallpaper: 'Wallpaper set to {name}'
    }
  };

  let currentLang = 'es';
  try {
    const params = new URLSearchParams(window.location.search || '');
    const queryLang = (params.get('lang') || '').toLowerCase();
    if (queryLang === 'en' || queryLang === 'es') {
      currentLang = queryLang;
    } else {
      const savedLang = localStorage.getItem('portfolio_lang');
      if (savedLang === 'en' || savedLang === 'es') {
        currentLang = savedLang;
      }
    }
  } catch {
    // Ignorar si almacenamiento o URLSearchParams no disponible
  }

  window.Portfolio.UI_STRINGS = UI_STRINGS;
  window.Portfolio.getLang = () => currentLang;
  window.Portfolio.getProfile = () => PROFILES[currentLang];
  window.Portfolio.getStrings = () => UI_STRINGS[currentLang];
  window.Portfolio.setLang = (lang) => {
    currentLang = lang === 'en' ? 'en' : 'es';
    try {
      localStorage.setItem('portfolio_lang', currentLang);
    } catch {
      // Ignorar
    }
    return currentLang;
  };
})();
