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
      role: 'Estudiante de 4.º curso del Grado en Ingeniería Informática (ESI Ciudad Real, UCLM) · Personal I+D en Grupo Alarcos',
      institution: 'Escuela Superior de Informática (ESI) · UCLM',
      avatar: './assets/profile-rafa.png',
      avatarWebp: './assets/profile-rafa.webp',
      availability: 'Disponible · Prácticas / Junior · Ciudad Real y remoto',
      widgetSummary:
        'Ingeniería y calidad del software en Ciudad Real: proyectos con Java, Python, SQL, TypeScript e IBM Qiskit.',
      about:
        'Estudiante de 4.º curso del Grado en Ingeniería Informática en la Escuela Superior de Informática de Ciudad Real (UCLM) y Personal de I+D en el Grupo de Investigación Alarcos desde marzo de 2026. Centro mi trabajo en la ingeniería y calidad del software —incluyendo análisis estático y mantenibilidad en software cuántico—, manteniendo curiosidad por explorar otras áreas del desarrollo mediante proyectos variados. Mis puntos fuertes son Java, Python, SQL, Maven, TypeScript/JavaScript, Git e IBM Qiskit, además de trabajar en proyectos con C# (.NET 9), Flask, Docker, Linux y redes TCP/IP.',
      contact: SHARED_CONTACT,
      experience: [
        {
          title: 'Personal I+D',
          organization: 'Grupo de Investigación Alarcos · Universidad de Castilla-La Mancha (UCLM)',
          period: 'Marzo 2026 - Actual',
          badge: 'Actual',
          summary:
            'Actividades de investigación y desarrollo tecnológico en ingeniería y calidad del software, incluyendo evaluación y análisis estático de mantenibilidad en proyectos de software cuántico con IBM Qiskit.',
          highlight: true
        }
      ],
      featuredProjects: [
        {
          id: 'lab-multimedia-aerosynth',
          title: 'AeroSynth RaceLab Pro — Simulador 3D y Laboratorio Multimedia',
          meta: 'Proyecto Multimedia · Nov 2026 · En equipo',
          image: './assets/projects/lab-multimedia.png',
          imageWebp: './assets/projects/lab-multimedia.webp',
          imageWidth: 1200,
          imageHeight: 675,
          imageAlt:
            'Interfaz de AeroSynth RaceLab Pro con simulador 3D en WebGL 2.0 y laboratorio de compresión multimedia',
          problem:
            'Unificar en una aplicación de escritorio autocontenida un simulador de conducción 3D conectado a un laboratorio de compresión digital de vídeo, audio y telemetría.',
          solution:
            'Aplicación híbrida (.NET 9 + WebView2 y TypeScript) con motor gráfico WebGL 2.0, síntesis Web Audio API, códecs de vídeo/audio (DCT, Huffman, DPCM), actualizaciones OTA con SHA-256 y batería de pruebas automáticas.',
          impact:
            'Aplicación ejecutable de escritorio autocontenida con telemetría en tiempo real, validación de integridad OTA y tests automáticos integrados.',
          stack: [
            'TypeScript',
            'WebGL 2.0',
            'Web Audio API',
            'C# (.NET 9)'
          ],
          repoUrl: 'https://github.com/Rafags04/LabMultimedia'
        },
        {
          id: 'simulador-pda-permiso-b',
          title: 'VialPDA — Simulador PDA para Examen Práctico DGT (Permiso B)',
          meta: 'Proyecto Personal · Jun – Nov 2026 · Individual',
          image: './assets/projects/simulador-pda.png',
          imageWebp: './assets/projects/simulador-pda.webp',
          imageWidth: 1200,
          imageHeight: 675,
          imageAlt:
            'Captura real en ejecución de VialPDA para evaluación práctica del permiso B',
          problem:
            'Facilitar a profesores de autoescuela el registro ágil de faltas y tiempos desde el móvil durante las clases prácticas según la normativa DGT.',
          solution:
            'Aplicación web móvil offline (IndexedDB) con catálogo buscable de faltas, cálculo automático APTO / NO APTO, cronómetros integrados, exportación a PDF y despliegue en Flask y Docker.',
          impact:
            'Uso 100 % offline desde móvil o tablet con informes PDF exportables, acceso privado 2FA y despliegue reproducible en Docker.',
          stack: [
            'JavaScript',
            'PWA / IndexedDB',
            'Python (Flask)',
            'Docker'
          ],
          repoUrl: 'https://github.com/Rafags04/VialPDA'
        },
        {
          id: 'qiskit-maintainability-case-study',
          title: 'Análisis Estático de Mantenibilidad en Software Cuántico (IBM Qiskit)',
          meta: 'Investigación · Calidad Cuántica · Oct 2026 · Individual',
          image: './assets/projects/qiskit-case-study.png',
          imageWebp: './assets/projects/qiskit-case-study.webp',
          imageWidth: 1200,
          imageHeight: 675,
          imageAlt:
            'Vista del caso de estudio de análisis estático y circuito cuántico Qiskit con los 8 algoritmos de referencia',
          problem:
            'Disponer de un conjunto reproducible de algoritmos cuánticos reales para evaluar métricas estáticas de calidad y mantenibilidad sin depender de hardware cuántico.',
          solution:
            'Corpus de 8 algoritmos cuánticos de referencia de QCRAFT-Scheduler (Grover, Shor, Teleportation, TSP, entre otros) preparado para inspección estática en herramientas de calidad cuántica.',
          impact:
            '8 circuitos cuánticos reproducibles listos para métricas estáticas de mantenibilidad sin depender de hardware cuántico real.',
          stack: [
            'Python',
            'IBM Qiskit',
            'Análisis Estático',
            'Calidad del Software'
          ],
          repoUrl: 'https://github.com/Rafags04/qiskit-maintainability-case-study'
        },
        {
          id: 'red-corporativa-ies-calero',
          title: 'Diseño de Red Corporativa de Alta Disponibilidad (IES Antonio María Calero)',
          meta: 'Académico · Diseño y Gestión de Redes (UCLM) · Nov 2026 · Individual',
          image: './assets/projects/red-corporativa-pt.png',
          imageWebp: './assets/projects/red-corporativa-pt.webp',
          imageWidth: 1200,
          imageHeight: 675,
          imageAlt:
            'Topología lógica jerárquica en Cisco Packet Tracer de la red corporativa del IES Antonio María Calero',
          problem:
            'Diseñar una infraestructura de red corporativa segmentada, segura y tolerante a fallos para un centro educativo con múltiples perfiles de usuario y servicios.',
          solution:
            'Arquitectura jerárquica Top-Down de tres niveles con 8 VLANs, redundancia HSRP, DHCP Relay, NAT y supervisión SNMPv2/NetFlow validada íntegramente en Cisco Packet Tracer.',
          impact:
            'Segmentación en 8 VLANs con salida WAN dual, gateway tolerante a fallos (HSRP) y monitorización SNMPv2/NetFlow validada en simulación.',
          stack: [
            'Cisco Packet Tracer',
            'TCP/IP & VLANs',
            'HSRP',
            'DHCP / NAT'
          ],
          repoUrl: 'https://github.com/Rafags04/DisenioRedCorporativa-IESAntonioMariaCalero'
        }
      ],
      academicEducation: [
        {
          title: 'Grado en Ingeniería Informática (4.º curso)',
          institution: 'Escuela Superior de Informática de Ciudad Real · Universidad de Castilla-La Mancha (UCLM)',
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
        'Java',
        'Python',
        'SQL',
        'Maven',
        'TypeScript / JavaScript',
        'Git & GitHub',
        'IBM Qiskit',
        'HTML5 & CSS3',
        'C# (.NET 9)',
        'Flask & Docker',
        'Linux',
        'Redes TCP/IP & Cisco PT'
      ],
      techCategories: [
        {
          id: 'strengths',
          group: 'strengths',
          title: 'Puntos fuertes principales',
          items: [
            { name: 'Java', context: 'POO · Desarrollo de Aplicaciones · Ingeniería del Software (UCLM)', level: 'Punto fuerte' },
            { name: 'Python', context: 'IBM Qiskit · Flask · Scripting y Análisis Estático', level: 'Punto fuerte', projectId: 'qiskit-maintainability-case-study' },
            { name: 'SQL', context: 'Diseño Relacional · Consultas · Bases de Datos', level: 'Punto fuerte' },
            { name: 'Maven', context: 'Automatización de Builds · Gestión de Dependencias y Proyectos', level: 'Punto fuerte' },
            { name: 'TypeScript & JavaScript (ES6+)', context: 'WebGL 2.0 · Web Audio · PWA · IndexedDB', level: 'Punto fuerte', projectId: 'lab-multimedia-aerosynth' },
            { name: 'Git & GitHub', context: 'Control de Versiones · Flujos de Ramas · GitHub Pages', level: 'Punto fuerte' },
            { name: 'IBM Qiskit', context: 'Circuitos Cuánticos · Mantenibilidad y Métricas Estáticas', level: 'Punto fuerte', projectId: 'qiskit-maintainability-case-study' }
          ]
        },
        {
          id: 'explored',
          group: 'explored',
          title: 'Otras tecnologías utilizadas en proyectos',
          items: [
            { name: 'HTML5 & CSS3', context: 'Maquetación Semántica · CSS Grid / Flexbox · Responsive', level: 'Uso en proyectos' },
            { name: 'C# (.NET 9)', context: 'Contenedor Nativo de Escritorio · WinForms · WebView2', level: 'Uso en proyectos', projectId: 'lab-multimedia-aerosynth' },
            { name: 'Flask & Vite (PWA)', context: 'Apps Web Ligeras · Service Workers · Exportación PDF', level: 'Uso en proyectos', projectId: 'simulador-pda-permiso-b' },
            { name: 'Redes TCP/IP & Cisco Packet Tracer', context: 'VLANs · HSRP · DHCP · NAT · SNMPv2 · NetFlow', level: 'Uso en proyectos', projectId: 'red-corporativa-ies-calero' },
            { name: 'Docker', context: 'Contenedores · Despliegue Reproducible', level: 'Uso en proyectos', projectId: 'simulador-pda-permiso-b' },
            { name: 'Linux', context: 'Entornos de Desarrollo · Terminal · Administración Básica', level: 'Uso en proyectos' }
          ]
        }
      ],
      cvStrengths: ['Java', 'Python', 'SQL', 'Maven', 'TypeScript / JavaScript', 'Git / GitHub', 'IBM Qiskit'],
      cvOtherTech: [
        'HTML5 / CSS3',
        'C# (.NET 9)',
        'WebGL 2.0 / Web Audio API',
        'Flask / Vite (PWA)',
        'Docker',
        'Linux',
        'Redes TCP/IP (Cisco Packet Tracer)'
      ],
      softSkills: ['Trabajo en equipo', 'Resolución de problemas'],
      languages: [
        { name: 'Inglés', level: 'Nivel Avanzado (B2)', percent: 75 },
        { name: 'Castellano', level: 'Nativo', percent: 100 }
      ],
      additionalInfo: ['Disponibilidad total', 'Carné de conducir Tipo B'],
      faq: [
        {
          q: '¿Quién es Rafael García Sánchez?',
          a: 'Rafael García Sánchez es estudiante de 4.º curso del Grado en Ingeniería Informática en la Escuela Superior de Informática (ESI) de Ciudad Real (UCLM) y Personal de I+D en el Grupo de Investigación Alarcos desde marzo de 2026, especializado en ingeniería y calidad del software.'
        },
        {
          q: '¿Qué proyectos ha desarrollado Rafael García Sánchez?',
          a: 'Ha creado AeroSynth RaceLab Pro (simulador 3D WebGL 2.0 y códecs en C# .NET 9 y TypeScript), VialPDA (PWA móvil offline de evaluación DGT con Flask y Docker), un estudio de mantenibilidad cuántica con IBM Qiskit y una red corporativa de alta disponibilidad en Cisco Packet Tracer.'
        },
        {
          q: '¿Qué tecnologías y lenguajes domina Rafael García Sánchez?',
          a: 'Sus puntos fuertes son Java, Python, SQL, Maven, TypeScript, JavaScript, Git/GitHub e IBM Qiskit. Además, ha trabajado en proyectos reales con HTML5/CSS3, C# (.NET 9), WebGL 2.0, Flask, Docker, Linux y redes TCP/IP.'
        },
        {
          q: '¿Cómo contactar con Rafael García Sánchez o descargar su CV?',
          a: 'Se puede contactar por correo en rafags0407@gmail.com, teléfono (+34) 644 41 06 02, LinkedIn (in/rafael-garcia-sanchez-software) y GitHub (@Rafags04), o descargar directamente su currículum en PDF desde este portfolio en Ciudad Real.'
        }
      ]
    },

    en: {
      name: 'Rafael García Sánchez',
      role: '4th-Year Computer Engineering Student (ESI Ciudad Real, UCLM) · R&D Staff at Alarcos Group',
      institution: 'School of Computer Science (ESI) · UCLM',
      avatar: './assets/profile-rafa.png',
      avatarWebp: './assets/profile-rafa.webp',
      availability: 'Available · Internships / Junior · Ciudad Real & remote',
      widgetSummary:
        'Software engineering & quality in Ciudad Real: projects built with Java, Python, SQL, TypeScript, and IBM Qiskit.',
      about:
        '4th-year Computer Engineering student at the School of Computer Science (ESI) in Ciudad Real (UCLM) and R&D Staff member at the Alarcos Research Group since March 2026. My focus is software engineering and software quality—including static maintainability analysis in quantum software—while staying curious to explore broader areas of software development through hands-on projects. Core strengths: Java, Python, SQL, Maven, TypeScript/JavaScript, Git, and IBM Qiskit, plus project experience with C# (.NET 9), Flask, Docker, Linux, and TCP/IP networking.',
      contact: SHARED_CONTACT,
      experience: [
        {
          title: 'R&D Staff (Personal I+D)',
          organization: 'Alarcos Research Group · University of Castilla-La Mancha (UCLM)',
          period: 'March 2026 - Present',
          badge: 'Current',
          summary:
            'Research and technology development activities in software engineering and software quality, including static maintainability evaluation of quantum software projects using IBM Qiskit.',
          highlight: true
        }
      ],
      featuredProjects: [
        {
          id: 'lab-multimedia-aerosynth',
          title: 'AeroSynth RaceLab Pro — 3D Driving Simulator & Multimedia Lab',
          meta: 'Multimedia Project · Nov 2026 · Team',
          image: './assets/projects/lab-multimedia.png',
          imageWebp: './assets/projects/lab-multimedia.webp',
          imageWidth: 1200,
          imageHeight: 675,
          imageAlt:
            'Running interface of AeroSynth RaceLab Pro featuring the custom WebGL 2.0 3D engine and multimedia compression lab',
          problem:
            'Combine a real-time 3D driving simulator and a digital video, audio, and telemetry compression workbench inside a single self-contained desktop app.',
          solution:
            'Hybrid desktop application (.NET 9 + WebView2 and TypeScript) featuring a custom WebGL 2.0 engine, Web Audio API synthesis, video/audio codecs (DCT, Huffman, DPCM), SHA-256 OTA updates, and automated tests.',
          impact:
            'Self-contained executable desktop app with real-time telemetry, SHA-256 OTA integrity checks, and automated test suites.',
          stack: [
            'TypeScript',
            'WebGL 2.0',
            'Web Audio API',
            'C# (.NET 9)'
          ],
          repoUrl: 'https://github.com/Rafags04/LabMultimedia'
        },
        {
          id: 'simulador-pda-permiso-b',
          title: 'VialPDA — DGT Category B Driving Exam PDA Simulator',
          meta: 'Personal Project · Jun – Nov 2026 · Solo',
          image: './assets/projects/simulador-pda.png',
          imageWebp: './assets/projects/simulador-pda.webp',
          imageWidth: 1200,
          imageHeight: 675,
          imageAlt:
            'Live running screenshot of VialPDA for Category B driving exam evaluation',
          problem:
            'Help driving instructors quickly log driving faults and timers on mobile during lessons following official DGT exam criteria.',
          solution:
            'Offline-capable mobile web app (IndexedDB) with a searchable fault catalog, automatic PASS / FAIL calculation, built-in timers, PDF report export, and Flask + Docker deployment.',
          impact:
            '100% offline mobile/tablet operation with exportable PDF reports, private 2FA access, and reproducible Docker deployment.',
          stack: [
            'JavaScript',
            'PWA / IndexedDB',
            'Python (Flask)',
            'Docker'
          ],
          repoUrl: 'https://github.com/Rafags04/VialPDA'
        },
        {
          id: 'qiskit-maintainability-case-study',
          title: 'Quantum Software Maintainability Static Analysis (IBM Qiskit)',
          meta: 'Research · Quantum Software Quality · Oct 2026 · Solo',
          image: './assets/projects/qiskit-case-study.png',
          imageWebp: './assets/projects/qiskit-case-study.webp',
          imageWidth: 1200,
          imageHeight: 675,
          imageAlt:
            'Static analysis workspace and Qiskit quantum circuit across the 8 benchmark quantum algorithms',
          problem:
            'Provide an unmodified, reproducible corpus of real quantum algorithms to evaluate static quality and maintainability metrics without quantum hardware.',
          solution:
            'Benchmark suite of 8 reference quantum algorithms from QCRAFT-Scheduler (Grover, Shor, Teleportation, TSP, and more) structured for static quantum software quality inspection.',
          impact:
            '8 reproducible quantum circuits ready for static maintainability metrics without requiring real quantum hardware.',
          stack: [
            'Python',
            'IBM Qiskit',
            'Static Analysis',
            'Software Quality'
          ],
          repoUrl: 'https://github.com/Rafags04/qiskit-maintainability-case-study'
        },
        {
          id: 'red-corporativa-ies-calero',
          title: 'High-Availability Corporate Network Design (IES Antonio María Calero)',
          meta: 'Academic · Network Design & Management (UCLM) · Nov 2026 · Solo',
          image: './assets/projects/red-corporativa-pt.png',
          imageWebp: './assets/projects/red-corporativa-pt.webp',
          imageWidth: 1200,
          imageHeight: 675,
          imageAlt:
            'Hierarchical logical topology in Cisco Packet Tracer for the IES Antonio María Calero corporate network',
          problem:
            'Design a segmented, secure, and fault-tolerant corporate network infrastructure for an educational center with multiple user profiles and services.',
          solution:
            'Three-tier Top-Down hierarchical architecture with 8 VLANs, HSRP redundancy, DHCP Relay, NAT, and SNMPv2/NetFlow monitoring fully validated in Cisco Packet Tracer.',
          impact:
            '8-VLAN segmentation with dual-ISP WAN, HSRP fault-tolerant gateways, and SNMPv2/NetFlow monitoring validated in simulation.',
          stack: [
            'Cisco Packet Tracer',
            'TCP/IP & VLANs',
            'HSRP',
            'DHCP / NAT'
          ],
          repoUrl: 'https://github.com/Rafags04/DisenioRedCorporativa-IESAntonioMariaCalero'
        }
      ],
      academicEducation: [
        {
          title: "Bachelor's Degree in Computer Engineering (4th Year)",
          institution: 'School of Computer Science (ESI), Ciudad Real · University of Castilla-La Mancha (UCLM)',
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
        'Java',
        'Python',
        'SQL',
        'Maven',
        'TypeScript / JavaScript',
        'Git & GitHub',
        'IBM Qiskit',
        'HTML5 & CSS3',
        'C# (.NET 9)',
        'Flask & Docker',
        'Linux',
        'TCP/IP Networks & Cisco PT'
      ],
      techCategories: [
        {
          id: 'strengths',
          group: 'strengths',
          title: 'Core Strengths',
          items: [
            { name: 'Java', context: 'OOP · Application Development · Software Engineering (UCLM)', level: 'Core strength' },
            { name: 'Python', context: 'IBM Qiskit · Flask · Scripting & Static Analysis', level: 'Core strength', projectId: 'qiskit-maintainability-case-study' },
            { name: 'SQL', context: 'Relational Design · Queries · Databases', level: 'Core strength' },
            { name: 'Maven', context: 'Build Automation · Dependency & Project Management', level: 'Core strength' },
            { name: 'TypeScript & JavaScript (ES6+)', context: 'WebGL 2.0 · Web Audio · PWA · IndexedDB', level: 'Core strength', projectId: 'lab-multimedia-aerosynth' },
            { name: 'Git & GitHub', context: 'Version Control · Branch Workflows · GitHub Pages', level: 'Core strength' },
            { name: 'IBM Qiskit', context: 'Quantum Circuits · Maintainability & Static Metrics', level: 'Core strength', projectId: 'qiskit-maintainability-case-study' }
          ]
        },
        {
          id: 'explored',
          group: 'explored',
          title: 'Other Technologies Explored in Projects',
          items: [
            { name: 'HTML5 & CSS3', context: 'Semantic Markup · CSS Grid / Flexbox · Responsive UI', level: 'Project use' },
            { name: 'C# (.NET 9)', context: 'Native Desktop Containers · WinForms · WebView2', level: 'Project use', projectId: 'lab-multimedia-aerosynth' },
            { name: 'Flask & Vite (PWA)', context: 'Lightweight Web Apps · Service Workers · PDF Export', level: 'Project use', projectId: 'simulador-pda-permiso-b' },
            { name: 'TCP/IP Networks & Cisco Packet Tracer', context: 'VLANs · HSRP · DHCP · NAT · SNMPv2 · NetFlow', level: 'Project use', projectId: 'red-corporativa-ies-calero' },
            { name: 'Docker', context: 'Containers · Reproducible Deployment', level: 'Project use', projectId: 'simulador-pda-permiso-b' },
            { name: 'Linux', context: 'Development Environments · CLI · Basic Administration', level: 'Project use' }
          ]
        }
      ],
      cvStrengths: ['Java', 'Python', 'SQL', 'Maven', 'TypeScript / JavaScript', 'Git / GitHub', 'IBM Qiskit'],
      cvOtherTech: [
        'HTML5 / CSS3',
        'C# (.NET 9)',
        'WebGL 2.0 / Web Audio API',
        'Flask / Vite (PWA)',
        'Docker',
        'Linux',
        'TCP/IP Networks (Cisco Packet Tracer)'
      ],
      softSkills: ['Teamwork', 'Problem solving'],
      languages: [
        { name: 'English', level: 'Upper-Intermediate (B2)', percent: 75 },
        { name: 'Spanish', level: 'Native', percent: 100 }
      ],
      additionalInfo: ['Full availability', 'Class B Driving License'],
      faq: [
        {
          q: 'Who is Rafael García Sánchez?',
          a: 'Rafael García Sánchez is a 4th-year Computer Engineering student at the School of Computer Science (ESI) in Ciudad Real (UCLM) and R&D Staff member at the Alarcos Research Group since March 2026, focusing on software engineering and software quality.'
        },
        {
          q: 'What projects has Rafael García Sánchez built?',
          a: 'He built AeroSynth RaceLab Pro (3D WebGL 2.0 simulator and codecs in C# .NET 9 and TypeScript), VialPDA (offline mobile DGT exam evaluation PWA with Flask and Docker), an IBM Qiskit quantum maintainability benchmark, and a high-availability Cisco Packet Tracer network.'
        },
        {
          q: 'What technologies does Rafael García Sánchez specialize in?',
          a: 'His core strengths are Java, Python, SQL, Maven, TypeScript, JavaScript, Git/GitHub, and IBM Qiskit. He also has project experience with HTML5/CSS3, C# (.NET 9), WebGL 2.0, Flask, Docker, Linux, and TCP/IP networking.'
        },
        {
          q: 'How can I contact Rafael García Sánchez or download his CV?',
          a: 'You can reach him at rafags0407@gmail.com, (+34) 644 41 06 02, LinkedIn (in/rafael-garcia-sanchez-software), and GitHub (@Rafags04), or view and download his PDF resume directly from this Ciudad Real portfolio.'
        }
      ]
    }
  };

  const UI_STRINGS = {
    es: {
      pageTitle: 'Rafael García Sánchez | Portfolio Ingeniería Informática',
      metaDescription:
        'Rafael García Sánchez: 4.º de Ingeniería Informática (ESI UCLM) y Personal I+D en el Grupo de Investigación Alarcos. Explora proyectos, stack y CV.',
      ogLocale: 'es_ES',
      skipLink: 'Saltar al escritorio',
      menuFinder: 'Finder',
      menuWindow: 'Ventana',
      menuTile: 'Ordenar en mosaico',
      menuShowAll: 'Mostrar todas las ventanas',
      menuMinimizeAll: 'Minimizar todas (Escritorio)',
      menuCvPdf: 'Descargar CV.pdf',
      menuWallpaper: 'Fondo',
      wpAlpine: 'macOS Alpine (Picos)',
      wpStudio: 'Apple Studio (Minimalista)',
      wpBigSur: 'macOS Big Sur (Montañas)',
      wpMonterey: 'macOS Monterey (Cañón)',
      wpMojave: 'macOS Mojave (Dunas)',
      widgetHint: 'Haz clic en cualquier aplicación del Dock para abrirla · ⌘K Spotlight',
      widgetBtnProjects: 'Ver Proyectos',
      widgetBtnCv: 'Vista Previa CV',
      widgetBtnDownloadCv: 'Descargar CV',
      widgetBtnRecruiter: 'Abrir todo',
      widgetBtnTerminal: 'Terminal >_',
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
      winContactTitle: 'Contacto — Rafael García',
      winTerminalTitle: 'Terminal — rafa@RafaOS',
      appAboutName: 'Sobre mí',
      appProjectsName: 'Proyectos',
      appExpName: 'Experiencia',
      appEduName: 'Formación',
      appTechName: 'Tecnologías',
      appContactName: 'Contacto',
      appTerminalName: 'Terminal',
      winClose: 'Cerrar ventana',
      winMinimize: 'Minimizar al Dock',
      winZoom: 'Ampliar / Restaurar ventana',
      heroDownloadCv: 'Descargar CV (PDF)',
      heroOpenCv: 'Vista Previa CV…',
      problemLabel: 'Problema',
      solutionLabel: 'Solución',
      impactLabel: 'Resultado',
      repoGithubBtn: 'Ver proyecto en GitHub ↗',
      techEvidenceBtn: 'Ver proyecto →',
      techFilterAll: 'Todas',
      techFilterStrengths: 'Puntos fuertes',
      techFilterExplored: 'Otras usadas',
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
      dockContact: 'Contacto',
      dockTerminal: 'Terminal (>R_)',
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
      spActTerminal: 'Abrir Terminal interactiva (RafaOS)',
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
      cvSecProfile: 'Perfil Profesional',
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
      toastWallpaper: 'Fondo cambiado a {name}',
      termPlaceholder: 'Escribe un comando (ej. neofetch, help, projects)…',
      termWelcome: 'RafaOS Terminal · Escribe "help" o pulsa un comando rápido.',
      quickLookHint: 'Ampliar captura',
      quickLookTitle: 'Vista Rápida',
      quickLookClose: 'Cerrar',
      faqHeading: 'Preguntas frecuentes sobre mi perfil'
    },

    en: {
      pageTitle: 'Rafael García Sánchez | Computer Engineering Portfolio',
      metaDescription:
        'Rafael García Sánchez: 4th-year Computer Engineering student (ESI UCLM) and R&D Staff at the Alarcos Research Group. Explore projects, stack & CV.',
      ogLocale: 'en_GB',
      skipLink: 'Skip to desktop',
      menuFinder: 'Finder',
      menuWindow: 'Window',
      menuTile: 'Tile Windows',
      menuShowAll: 'Show All Windows',
      menuMinimizeAll: 'Minimize All (Desktop)',
      menuCvPdf: 'Download CV.pdf',
      menuWallpaper: 'Wallpaper',
      wpAlpine: 'macOS Alpine (Peaks)',
      wpStudio: 'Apple Studio (Minimalist)',
      wpBigSur: 'macOS Big Sur (Mountains)',
      wpMonterey: 'macOS Monterey (Canyon)',
      wpMojave: 'macOS Mojave (Dunes)',
      widgetHint: 'Click any app in the Dock to open it · ⌘K Spotlight',
      widgetBtnProjects: 'View Projects',
      widgetBtnCv: 'CV Preview',
      widgetBtnDownloadCv: 'Download CV',
      widgetBtnRecruiter: 'Open All',
      widgetBtnTerminal: 'Terminal >_',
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
      winContactTitle: 'Contact — Rafael García',
      winTerminalTitle: 'Terminal — rafa@RafaOS',
      appAboutName: 'About Me',
      appProjectsName: 'Projects',
      appExpName: 'Experience',
      appEduName: 'Education',
      appTechName: 'Technologies',
      appContactName: 'Contact',
      appTerminalName: 'Terminal',
      winClose: 'Close window',
      winMinimize: 'Minimize to Dock',
      winZoom: 'Zoom / Restore window',
      heroDownloadCv: 'Download CV (PDF)',
      heroOpenCv: 'Quick Look CV…',
      problemLabel: 'Problem',
      solutionLabel: 'Solution',
      impactLabel: 'Outcome',
      repoGithubBtn: 'View project on GitHub ↗',
      techEvidenceBtn: 'View project →',
      techFilterAll: 'All',
      techFilterStrengths: 'Core Strengths',
      techFilterExplored: 'Explored',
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
      dockContact: 'Contact',
      dockTerminal: 'Terminal (>R_)',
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
      spActTerminal: 'Open Interactive Terminal (RafaOS)',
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
      cvSecProfile: 'Professional Profile',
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
      toastWallpaper: 'Wallpaper set to {name}',
      termPlaceholder: 'Type a command (e.g. neofetch, help, projects)…',
      termWelcome: 'RafaOS Terminal · Type "help" or click a quick command.',
      quickLookHint: 'Inspect screenshot',
      quickLookTitle: 'Quick Look',
      quickLookClose: 'Close',
      faqHeading: 'Frequently Asked Questions'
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
