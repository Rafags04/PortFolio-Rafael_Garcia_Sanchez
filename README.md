# RafaOS — Portfolio estilo macOS de Rafael García Sánchez (@Rafags04)

Portfolio interactivo estilo **macOS Sequoia / Sonoma** construido con **HTML5 + CSS3 + JavaScript (ES6+)** sin dependencias externas a partir del currículum oficial de **Rafael García Sánchez** y sus repositorios públicos en GitHub. Funciona tanto al abrir [index.html](index.html) directamente en local (`file://`) como publicado en **GitHub Pages**.

## Características principales
- **Arranque limpio de escritorio macOS:** todas las aplicaciones inician minimizadas como al encender el Mac, mostrando únicamente el widget de bienvenida estilo macOS Sonoma y el Dock flotante inferior (sin iconos en el escritorio).
- **Barra de menú superior fija:** muestra la app activa (`Finder`, `Sobre mí`, etc.), menús **Ventana** (`Ordenar en mosaico`, `Mostrar todas`, `Minimizar todas`, `Descargar CV.pdf`) y **Fondo** para elegir entre **5 fondos de estilo macOS** (`Sonoma` por defecto, `Big Sur`, `Sequoia`, `Monterey` y `Mojave`), además de **Spotlight (`⌘K`)**, selector `EN / ES`, aspecto **Oscuro / Claro** y reloj en vivo.
- **Dock interactivo con etiquetas flotantes y contactos ampliados:** al pasar el ratón sobre cualquier icono aparece su etiqueta flotante (`Sobre mí`, `Proyectos`, `Experiencia Laboral`, `Formación`, `Tecnologías`, `Contactos`, etc.) y junto a **LinkedIn** incluye accesos directos a **GitHub**, **Teléfono** y **Email**. Las 6 ventanas se pueden **arrastrar libremente**, **redimensionar** desde la esquina inferior derecha, minimizar al Dock (`–`), cerrar (`×`) o ampliar (`+` / doble clic en barra).
- **Catálogo informativo de proyectos:** tarjetas técnicas claras orientadas a empresas para cada repositorio público (`LabMultimedia`, `SimuladorPDA-PermisoConduccionB`, `qiskit-maintainability-case-study` y `DisenioRedCorporativa-IESAntonioMariaCalero`), con descripción del problema resuelto, arquitectura implementada, stack tecnológico y enlace directo a GitHub.

## Estructura de carpetas

```text
PortFolio-Rafael_Garcia_Sanchez/
├── .gitignore                           # Exclusión de secretos, claves, cachés y archivos locales
├── index.html                           # Escritorio macOS semántico, SEO, JSON-LD y scripts defer
├── DESIGN.md                            # Especificación de tokens Apple aplicada a RafaOS
├── 404.html                             # Página de error 404 (noindex, follow) para GitHub Pages
├── robots.txt                           # Directivas de rastreo para buscadores y bots de IA
├── sitemap.xml                          # Mapa XML bilingüe con imágenes y hreflang
├── llms.txt                             # Ficha técnica optimizada para buscadores generativos (GEO)
├── manifest.webmanifest                 # Metadatos Web App
├── style.css                            # Escritorio libre, Vibrancy cristal, semáforos y Dock
├── favicon.svg                          # Favicon vectorial
├── README.md                            # Documentación
├── assets/
│   ├── CV-Rafael-Garcia-Sanchez.pdf     # CV oficial descargable
│   ├── og-preview.png                   # Tarjeta social Open Graph / Twitter (1200×630)
│   ├── profile-rafa.png                 # Retrato de perfil (356×357)
│   ├── projects/
│   │   ├── lab-multimedia.png           # Captura de AeroSynth RaceLab Pro (LabMultimedia)
│   │   ├── simulador-pda.png            # Captura del simulador PDA DGT
│   │   ├── qiskit-case-study.png        # Vista del caso de estudio y circuito Qiskit
│   │   └── red-corporativa-pt.png       # Topología lógica real en Cisco Packet Tracer
│   └── wallpapers/                      # 5 fondos integrados estilo macOS
│       ├── sonoma.svg
│       ├── big-sur.svg
│       ├── sequoia.svg
│       ├── monterey.svg
│       └── mojave.svg
└── src/
    ├── main.js                          # Gestor de ventanas, Dock, Spotlight, Tecnologías y CV modal
    ├── data/
    │   └── profile.js                   # Fuente única bilingüe (ES/EN) del CV, tecnologías y proyectos
    └── modules/
        ├── marketing.js                 # Atribución SEM/SEA (UTM/gclid/msclkid), sitelinks y dataLayer
        └── modal.js                     # Diálogos accesibles (trampa y retorno de foco)
```

## SEO, SEM y SEA

- **SEO técnico y semántico:** [index.html](index.html) incorpora `canonical`, etiquetas `hreflang` (`es`, `en`, `x-default`), Open Graph (`og:image` `1200×630`), Twitter Cards, datos estructurados **JSON-LD Schema.org** (`ProfilePage`, `Person`, `WebSite`, `ItemList`) y bloque `<noscript>`. Se acompaña de [robots.txt](robots.txt), [sitemap.xml](sitemap.xml), [llms.txt](llms.txt) y [manifest.webmanifest](manifest.webmanifest).
- **Campañas SEM / SEA y enlaces de sitio:** el módulo [marketing.js](src/modules/marketing.js) captura parámetros `utm_*` y click IDs (`gclid`, `msclkid`, `li_fat_id`), los limpia de la barra de direcciones conservando `?lang=`, enruta sitelinks como `?section=projects`, `?section=experience` o `?section=cv&lang=en`, y emite eventos de conversión en `window.dataLayer` (`sea_page_landing`, `conversion_cv_download`, `conversion_cv_preview`, `conversion_project_outbound`, `conversion_contact_intent`).
- **Privacidad en Git:** [.gitignore](.gitignore) bloquea archivos locales de configuración privada (`*.local.js`, `marketing.config.js`, `google-ads.yaml`, `service-account*.json`, `indexnow*.txt`), exportaciones CSV/XLSX de campañas y reportes de auditoría (`.har`, Lighthouse, etc.). Para activar GTM, GA4 o Google Ads en local sin subir IDs al repositorio, basta con definir `window.Portfolio.MARKETING_CONFIG` en un script local ignorado por Git.

## Despliegue en GitHub Pages

URL pública: `https://rafags04.github.io/PortFolio-Rafael_Garcia_Sanchez/`

1. Sube los cambios a la rama `main` de `Rafags04/PortFolio-Rafael_Garcia_Sanchez`:
   ```bash
   git add .
   git commit -m "feat: portfolio estilo macOS (RafaOS)"
   git push origin main
   ```
2. En GitHub, entra en **Settings → Pages**, selecciona **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
