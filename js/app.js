/* Watermelon — CharOS. Localisation (ru/en/de/es/fr), language menu, countdown. */
(function () {
  'use strict';

  var SUPPORTED = ['ru', 'en', 'de', 'es', 'fr'];
  var FLAGS = { ru: 'ru', en: 'gb', de: 'de', es: 'es', fr: 'fr' };
  var STORAGE_KEY = 'watermelon-charos-lang';
  var TARGET = new Date(2027, 0, 29, 0, 0, 0);
  var LOGO_ALT = 'Watermelon — Minimalism - real confused style';

  var I18N = {
    ru: {
      metaTitle: 'CharOS — первый релиз 29.01.2027 | Watermelon',
      metaDesc: 'CharOS — первый релиз Watermelon 29 января 2027 года. Спокойный Aqua-интерфейс, честные требования и галерея настоящей Mac OS X 10.3 Panther.',
      metaGalleryTitle: 'Галерея — CharOS | Watermelon',
      metaGalleryDesc: 'Настоящие снимки Mac OS X 10.3 Panther: рабочий стол, «О системе» и iChat AV — дух Aqua, вдохновивший CharOS, а не эмуляция.',
      metaSpecsTitle: 'Характеристики — CharOS | Watermelon',
      metaSpecsDesc: 'Системные требования CharOS: минимум 900 МГц, 512 МБ памяти и 3 ГБ на диске; рекомендуется 2,5 ГГц, 6 ГБ памяти и 64 ГБ на диске.',
      metaSupportTitle: 'Поддержка — CharOS | Watermelon',
      metaSupportDesc: 'Связаться с Watermelon по вопросам CharOS: Reddit — @larrybackend, GitHub — @lrrbcknd.',
      supportRedditNote: 'Новости, обновления и вопросы о CharOS.',
      supportGithubNote: 'Проекты Watermelon, код и сообщения об ошибках.',
      skip: 'Перейти к содержанию', navLabel: 'Основная навигация', brandLabel: 'Watermelon — CharOS',
      tabAbout: 'CharOS', tabGallery: 'Галерея', tabSpecs: 'Характеристики', tabSupport: 'Поддержка',
      langLabel: 'Язык сайта', langMenuLabel: 'Выберите язык',
      pinRelease: 'Первый релиз — 29 января 2027', pinLicense: 'Лицензия BSD-2 Clause',
      tickerLabel: 'Горячие новости', tickerNews: 'CharOS выходит 29 января 2027 года.',
      tickerDone: 'CharOS уже здесь — первый релиз состоялся 29 января 2027 года.',
      c1k: 'Интерфейс', c2k: 'Релиз', c3k: 'Минимум', c4k: 'Рекомендуется',
      c3t: '900 МГц · 512 МБ', c4t: '2,5 ГГц · 6 ГБ',
      heroEyebrow: 'Первый релиз · 29.01.2027', heroTitle: 'Новая CharOS.',
      heroLede: 'CharOS — первый шаг Watermelon: операционная система без лишнего. Спокойный Aqua-интерфейс, честные требования и только то, что помогает работать.',
      ctaGallery: 'Смотреть галерею', ctaSpecs: 'Характеристики',
      promosLabel: 'Коротко о CharOS',
      card1t: 'Первый релиз', card1b: 'CharOS выходит 29 января 2027 года. Дата уже в календаре.',
      card1sr: ' — о первом релизе',
      card2t: 'Aqua-интерфейс', card2b: 'Стеклянные кнопки, мягкие тени и ничего лишнего. Вдохновлено Mac OS X 10.3 Panther.',
      card2sr: ' — об Aqua-интерфейсе',
      card3t: 'Минимальные', card3b: '900 МГц, 512 МБ памяти и 3 ГБ на диске. Скромно — и этого достаточно для старта.',
      card3sr: ' — о минимальных требованиях',
      card4t: 'Рекомендуемые', card4b: '2,5 ГГц, 6 ГБ памяти и 64 ГБ на диске — чтобы CharOS работала в полную силу.',
      card4sr: ' — о рекомендуемых требованиях',
      more: 'Подробнее ›',
      galKicker: 'Галерея', galTitle: 'Дух Aqua',
      galIntro: 'CharOS наследует спокойствие и стеклянную ясность Mac OS X 10.3 Panther. Вот настоящие снимки той системы — не эмуляция.',
      shotOpen: 'Открыть полноразмерный снимок',
      shot1alt: 'Рабочий стол Mac OS X 10.3 Panther: синие обои, строка меню и Dock', shot1t: 'Рабочий стол',
      shot1d: 'Обои, строка меню и Dock — таким был рабочий стол Panther.',
      shot2alt: 'Окно «About This Mac» в Mac OS X 10.3 Panther', shot2t: 'О системе',
      shot2d: 'Небольшое окно с версией системы, процессором и объёмом памяти.',
      shot3alt: 'Окна iChat AV в Mac OS X 10.3 Panther: список контактов и настройки видео',
      shot3d: 'Видеозвонки и список контактов — стеклянные окна и живые иконки.',
      galNote: 'На снимках — настоящая Mac OS X 10.3 Panther (Apple Computer, Inc., 2003), а не эмуляция CharOS. Источник: 512 Pixels.',
      specsKicker: 'Характеристики', specsTitle: 'Скромно и честно',
      specsIntro: 'Требования CharOS к компьютеру. Никаких загадок: всё, что нужно знать до установки.',
      specMin: 'Минимальные', specMinNote: 'Чтобы просто запуститься', specRec: 'Рекомендованные', specRecNote: 'Чтобы работать с комфортом',
      minCpu: '900 МГц', gpu: 'Нет данных', minRam: '512 МБ', minDisk: '3 ГБ',
      recCpu: '2,5 ГГц', recRam: '6 ГБ', recDisk: '64 ГБ',
      specFoot: '* Графа GPU в требованиях CharOS указана как «нет данных».',
      footNavLabel: 'Навигация в подвале', footLogoAlt: LOGO_ALT, charLogoAlt: 'CharOS — операционная система Watermelon',
      footSupportK: 'Поддержка', footSupportT: 'Есть вопрос?',
      footSupportB: 'Следите за новостями Watermelon в Reddit и GitHub — там же можно задать вопрос о CharOS.',
      footLegal: '© 2026 Watermelon. CharOS — первый проект Watermelon. Все права защищены.',
      footLicense: 'Все проекты Watermelon распространяются по лицензии BSD-2 Clause.',
      footCredit: 'Снимки Mac OS X 10.3 Panther: Apple Computer, Inc. (2003), источник — 512 Pixels.'
    },

    en: {
      metaTitle: 'CharOS — first release 29.01.2027 | Watermelon',
      metaDesc: 'CharOS is the first release from Watermelon, arriving January 29, 2027. A calm Aqua interface, honest requirements and a gallery of the real Mac OS X 10.3 Panther.',
      metaGalleryTitle: 'Gallery — CharOS | Watermelon',
      metaGalleryDesc: 'Real Mac OS X 10.3 Panther screenshots: desktop, About This Mac and iChat AV — the Aqua spirit that inspired CharOS, not a simulation.',
      metaSpecsTitle: 'Specifications — CharOS | Watermelon',
      metaSpecsDesc: 'CharOS system requirements: minimum 900 MHz, 512 MB RAM and 3 GB disk; recommended 2.5 GHz, 6 GB RAM and 64 GB disk.',
      metaSupportTitle: 'Support — CharOS | Watermelon',
      metaSupportDesc: 'Contact Watermelon about CharOS on Reddit at @larrybackend or GitHub at @lrrbcknd.',
      supportRedditNote: 'News, updates and questions about CharOS.',
      supportGithubNote: 'Watermelon projects, code and bug reports.',
      skip: 'Skip to content', navLabel: 'Main navigation', brandLabel: 'Watermelon — CharOS',
      tabAbout: 'CharOS', tabGallery: 'Gallery', tabSpecs: 'Specs', tabSupport: 'Support',
      langLabel: 'Site language', langMenuLabel: 'Choose a language',
      pinRelease: 'First release — January 29, 2027', pinLicense: 'BSD-2 Clause License',
      tickerLabel: 'Hot News', tickerNews: 'CharOS arrives on January 29, 2027.',
      tickerDone: 'CharOS is here — first release on January 29, 2027.',
      c1k: 'Interface', c2k: 'Release', c3k: 'Minimum', c4k: 'Recommended',
      c3t: '900 MHz · 512 MB', c4t: '2.5 GHz · 6 GB',
      heroEyebrow: 'First release · 29.01.2027', heroTitle: 'The new CharOS.',
      heroLede: 'CharOS is Watermelon’s first step: an operating system without the clutter. A calm Aqua interface, honest requirements and only what helps you work.',
      ctaGallery: 'View gallery', ctaSpecs: 'Specifications',
      promosLabel: 'CharOS at a glance',
      card1t: 'First release', card1b: 'CharOS ships on January 29, 2027. The date is already in the calendar.',
      card1sr: ' — about the first release',
      card2t: 'Aqua interface', card2b: 'Glass buttons, soft shadows and nothing extra. Inspired by Mac OS X 10.3 Panther.',
      card2sr: ' — about the Aqua interface',
      card3t: 'Minimum', card3b: '900 MHz, 512 MB of memory and 3 GB of disk. Modest — and enough to get started.',
      card3sr: ' — about minimum requirements',
      card4t: 'Recommended', card4b: '2.5 GHz, 6 GB of memory and 64 GB of disk — so CharOS can run at full tilt.',
      card4sr: ' — about recommended requirements',
      more: 'Learn more ›',
      galKicker: 'Gallery', galTitle: 'The Aqua spirit',
      galIntro: 'CharOS inherits the calm and glassy clarity of Mac OS X 10.3 Panther. These are real screenshots of that system — not a simulation.',
      shotOpen: 'Open full-size screenshot',
      shot1alt: 'Mac OS X 10.3 Panther desktop: blue wallpaper, menu bar and Dock', shot1t: 'Desktop',
      shot1d: 'Wallpaper, menu bar and Dock — that was the Panther desktop.',
      shot2alt: 'The About This Mac window in Mac OS X 10.3 Panther', shot2t: 'About This Mac',
      shot2d: 'A small window with the system version, processor and memory.',
      shot3alt: 'iChat AV windows in Mac OS X 10.3 Panther: buddy list and video settings',
      shot3d: 'Video calls and a buddy list — glassy windows and lively icons.',
      galNote: 'The screenshots show the real Mac OS X 10.3 Panther (Apple Computer, Inc., 2003), not a CharOS simulation. Source: 512 Pixels.',
      specsKicker: 'Specifications', specsTitle: 'Modest and honest',
      specsIntro: 'What CharOS asks of your computer. No mystery: everything you need to know before installing.',
      specMin: 'Minimum', specMinNote: 'Just to get running', specRec: 'Recommended', specRecNote: 'To work comfortably',
      minCpu: '900 MHz', gpu: 'No info', minRam: '512 MB', minDisk: '3 GB',
      recCpu: '2.5 GHz', recRam: '6 GB', recDisk: '64 GB',
      specFoot: '* The GPU row is listed as no info in CharOS’s requirements.',
      footNavLabel: 'Footer navigation', footLogoAlt: LOGO_ALT, charLogoAlt: 'CharOS — an operating system by Watermelon',
      footSupportK: 'Support', footSupportT: 'Have a question?',
      footSupportB: 'Follow Watermelon on Reddit and GitHub — that’s also where to ask about CharOS.',
      footLegal: '© 2026 Watermelon. CharOS is Watermelon’s first project. All rights reserved.',
      footLicense: 'All Watermelon projects are released under the BSD-2 Clause License.',
      footCredit: 'Mac OS X 10.3 Panther screenshots: Apple Computer, Inc. (2003), via 512 Pixels.'
    },

    de: {
      metaTitle: 'CharOS — erste Version am 29.01.2027 | Watermelon',
      metaDesc: 'CharOS ist die erste Version von Watermelon und erscheint am 29. Januar 2027. Ruhige Aqua-Oberfläche, ehrliche Anforderungen und eine Galerie des echten Mac OS X 10.3 Panther.',
      metaGalleryTitle: 'Galerie — CharOS | Watermelon',
      metaGalleryDesc: 'Echte Screenshots von Mac OS X 10.3 Panther: Schreibtisch, „Über diesen Mac“ und iChat AV — der Aqua-Geist, der CharOS inspirierte, keine Simulation.',
      metaSpecsTitle: 'Technische Daten — CharOS | Watermelon',
      metaSpecsDesc: 'Systemanforderungen von CharOS: mindestens 900 MHz, 512 MB RAM und 3 GB Speicher; empfohlen 2,5 GHz, 6 GB RAM und 64 GB Speicher.',
      metaSupportTitle: 'Support — CharOS | Watermelon',
      metaSupportDesc: 'Kontakt zu Watermelon rund um CharOS: Reddit @larrybackend, GitHub @lrrbcknd.',
      supportRedditNote: 'Neuigkeiten, Updates und Fragen zu CharOS.',
      supportGithubNote: 'Watermelon-Projekte, Code und Fehlerberichte.',
      skip: 'Zum Inhalt springen', navLabel: 'Hauptnavigation', brandLabel: 'Watermelon — CharOS',
      tabAbout: 'CharOS', tabGallery: 'Galerie', tabSpecs: 'Technik', tabSupport: 'Support',
      langLabel: 'Sprache der Website', langMenuLabel: 'Sprache wählen',
      pinRelease: 'Erste Version — 29. Januar 2027', pinLicense: 'BSD-2-Clause-Lizenz',
      tickerLabel: 'Aktuell', tickerNews: 'CharOS erscheint am 29. Januar 2027.',
      tickerDone: 'CharOS ist da — erste Version vom 29. Januar 2027.',
      c1k: 'Oberfläche', c2k: 'Release', c3k: 'Minimum', c4k: 'Empfohlen',
      c3t: '900 MHz · 512 MB', c4t: '2,5 GHz · 6 GB',
      heroEyebrow: 'Erste Version · 29.01.2027', heroTitle: 'Das neue CharOS.',
      heroLede: 'CharOS ist Watermelons erster Schritt: ein Betriebssystem ohne Ballast. Ruhige Aqua-Oberfläche, ehrliche Anforderungen und nur das, was bei der Arbeit hilft.',
      ctaGallery: 'Zur Galerie', ctaSpecs: 'Technische Daten',
      promosLabel: 'CharOS auf einen Blick',
      card1t: 'Erste Version', card1b: 'CharOS erscheint am 29. Januar 2027. Der Termin steht schon im Kalender.',
      card1sr: ' — über die erste Version',
      card2t: 'Aqua-Oberfläche', card2b: 'Glasklare Buttons, weiche Schatten und nichts Überflüssiges. Inspiriert von Mac OS X 10.3 Panther.',
      card2sr: ' — über die Aqua-Oberfläche',
      card3t: 'Minimum', card3b: '900 MHz, 512 MB Arbeitsspeicher und 3 GB Speicherplatz. Bescheiden — und genug für den Anfang.',
      card3sr: ' — über die Mindestanforderungen',
      card4t: 'Empfohlen', card4b: '2,5 GHz, 6 GB Arbeitsspeicher und 64 GB Speicherplatz — damit CharOS sein volles Potenzial entfaltet.',
      card4sr: ' — über die empfohlenen Anforderungen',
      more: 'Mehr dazu ›',
      galKicker: 'Galerie', galTitle: 'Der Geist von Aqua',
      galIntro: 'CharOS erbt die Ruhe und die gläserne Klarheit von Mac OS X 10.3 Panther. Die folgenden Aufnahmen zeigen das echte System — keine Simulation.',
      shotOpen: 'Aufnahme in voller Größe öffnen',
      shot1alt: 'Schreibtisch von Mac OS X 10.3 Panther: blaues Hintergrundbild, Menüleiste und Dock', shot1t: 'Schreibtisch',
      shot1d: 'Hintergrundbild, Menüleiste und Dock — so sah der Panther-Schreibtisch aus.',
      shot2alt: 'Das Fenster „Über diesen Mac“ in Mac OS X 10.3 Panther', shot2t: 'Über diesen Mac',
      shot2d: 'Ein kleines Fenster mit Systemversion, Prozessor und Arbeitsspeicher.',
      shot3alt: 'iChat-AV-Fenster in Mac OS X 10.3 Panther: Kontaktliste und Videoeinstellungen',
      shot3d: 'Videoanrufe und Kontaktliste — gläserne Fenster und lebendige Symbole.',
      galNote: 'Die Aufnahmen zeigen das echte Mac OS X 10.3 Panther (Apple Computer, Inc., 2003), keine CharOS-Simulation. Quelle: 512 Pixels.',
      specsKicker: 'Technische Daten', specsTitle: 'Bescheiden und ehrlich',
      specsIntro: 'Was CharOS von Ihrem Computer verlangt. Keine Rätsel: alles, was Sie vor der Installation wissen müssen.',
      specMin: 'Minimum', specMinNote: 'Nur zum Loslegen', specRec: 'Empfohlen', specRecNote: 'Für entspanntes Arbeiten',
      minCpu: '900 MHz', gpu: 'Keine Angabe', minRam: '512 MB', minDisk: '3 GB',
      recCpu: '2,5 GHz', recRam: '6 GB', recDisk: '64 GB',
      specFoot: '* Die GPU-Zeile ist in den Anforderungen von CharOS mit „keine Angabe“ aufgeführt.',
      footNavLabel: 'Fußzeilen-Navigation', footLogoAlt: LOGO_ALT, charLogoAlt: 'CharOS — ein Betriebssystem von Watermelon',
      footSupportK: 'Support', footSupportT: 'Haben Sie eine Frage?',
      footSupportB: 'Folgen Sie Watermelon auf Reddit und GitHub — dort können Sie auch Fragen zu CharOS stellen.',
      footLegal: '© 2026 Watermelon. CharOS ist Watermelons erstes Projekt. Alle Rechte vorbehalten.',
      footLicense: 'Alle Projekte von Watermelon stehen unter der BSD-2-Clause-Lizenz.',
      footCredit: 'Mac-OS-X-10.3-Panther-Aufnahmen: Apple Computer, Inc. (2003), via 512 Pixels.'
    },

    es: {
      metaTitle: 'CharOS — primer lanzamiento 29.01.2027 | Watermelon',
      metaDesc: 'CharOS es el primer lanzamiento de Watermelon, el 29 de enero de 2027. Una serena interfaz Aqua, requisitos honestos y una galería del auténtico Mac OS X 10.3 Panther.',
      metaGalleryTitle: 'Galería — CharOS | Watermelon',
      metaGalleryDesc: 'Capturas reales de Mac OS X 10.3 Panther: escritorio, «About This Mac» e iChat AV — el espíritu Aqua que inspiró CharOS, no una simulación.',
      metaSpecsTitle: 'Especificaciones — CharOS | Watermelon',
      metaSpecsDesc: 'Requisitos de CharOS: mínimo 900 MHz, 512 MB de RAM y 3 GB de disco; recomendado 2,5 GHz, 6 GB de RAM y 64 GB de disco.',
      metaSupportTitle: 'Soporte — CharOS | Watermelon',
      metaSupportDesc: 'Contacta con Watermelon sobre CharOS: Reddit @larrybackend, GitHub @lrrbcknd.',
      supportRedditNote: 'Noticias, novedades y preguntas sobre CharOS.',
      supportGithubNote: 'Proyectos de Watermelon, código e incidencias.',
      skip: 'Saltar al contenido', navLabel: 'Navegación principal', brandLabel: 'Watermelon — CharOS',
      tabAbout: 'CharOS', tabGallery: 'Galería', tabSpecs: 'Especificaciones', tabSupport: 'Soporte',
      langLabel: 'Idioma del sitio', langMenuLabel: 'Elige un idioma',
      pinRelease: 'Primer lanzamiento — 29 de enero de 2027', pinLicense: 'Licencia BSD-2 Clause',
      tickerLabel: 'Última hora', tickerNews: 'CharOS llega el 29 de enero de 2027.',
      tickerDone: 'CharOS ya está aquí — primer lanzamiento el 29 de enero de 2027.',
      c1k: 'Interfaz', c2k: 'Lanzamiento', c3k: 'Mínimo', c4k: 'Recomendado',
      c3t: '900 MHz · 512 MB', c4t: '2,5 GHz · 6 GB',
      heroEyebrow: 'Primer lanzamiento · 29.01.2027', heroTitle: 'El nuevo CharOS.',
      heroLede: 'CharOS es el primer paso de Watermelon: un sistema operativo sin excesos. Una interfaz Aqua serena, requisitos honestos y solo lo que ayuda a trabajar.',
      ctaGallery: 'Ver galería', ctaSpecs: 'Especificaciones',
      promosLabel: 'CharOS de un vistazo',
      card1t: 'Primer lanzamiento', card1b: 'CharOS llega el 29 de enero de 2027. La fecha ya está en el calendario.',
      card1sr: ' — sobre el primer lanzamiento',
      card2t: 'Interfaz Aqua', card2b: 'Botones de cristal, sombras suaves y nada de más. Inspirado en Mac OS X 10.3 Panther.',
      card2sr: ' — sobre la interfaz Aqua',
      card3t: 'Mínimo', card3b: '900 MHz, 512 MB de memoria y 3 GB de disco. Modesto — y suficiente para empezar.',
      card3sr: ' — sobre los requisitos mínimos',
      card4t: 'Recomendado', card4b: '2,5 GHz, 6 GB de memoria y 64 GB de disco — para que CharOS funcione a pleno rendimiento.',
      card4sr: ' — sobre los requisitos recomendados',
      more: 'Más información ›',
      galKicker: 'Galería', galTitle: 'El espíritu de Aqua',
      galIntro: 'CharOS hereda la calma y la claridad de cristal de Mac OS X 10.3 Panther. Estas son capturas reales de aquel sistema, no una simulación.',
      shotOpen: 'Abrir captura a tamaño completo',
      shot1alt: 'Escritorio de Mac OS X 10.3 Panther: fondo azul, barra de menús y Dock', shot1t: 'Escritorio',
      shot1d: 'Fondo, barra de menús y Dock: así era el escritorio de Panther.',
      shot2alt: 'La ventana «Acerca de este Mac» en Mac OS X 10.3 Panther', shot2t: 'Acerca de este Mac',
      shot2d: 'Una pequeña ventana con la versión del sistema, el procesador y la memoria.',
      shot3alt: 'Ventanas de iChat AV en Mac OS X 10.3 Panther: lista de contactos y ajustes de vídeo',
      shot3d: 'Videollamadas y lista de contactos: ventanas de cristal e iconos vivos.',
      galNote: 'Las imágenes muestran el auténtico Mac OS X 10.3 Panther (Apple Computer, Inc., 2003), no una simulación de CharOS. Fuente: 512 Pixels.',
      specsKicker: 'Especificaciones', specsTitle: 'Modesto y honesto',
      specsIntro: 'Lo que CharOS pide a tu ordenador. Sin misterios: todo lo que necesitas saber antes de instalar.',
      specMin: 'Mínimo', specMinNote: 'Solo para empezar', specRec: 'Recomendado', specRecNote: 'Para trabajar con comodidad',
      minCpu: '900 MHz', gpu: 'Sin información', minRam: '512 MB', minDisk: '3 GB',
      recCpu: '2,5 GHz', recRam: '6 GB', recDisk: '64 GB',
      specFoot: '* La fila GPU figura como «sin información» en los requisitos de CharOS.',
      footNavLabel: 'Navegación del pie', footLogoAlt: LOGO_ALT, charLogoAlt: 'CharOS — un sistema operativo de Watermelon',
      footSupportK: 'Soporte', footSupportT: '¿Tienes una pregunta?',
      footSupportB: 'Sigue a Watermelon en Reddit y GitHub: allí también puedes preguntar sobre CharOS.',
      footLegal: '© 2026 Watermelon. CharOS es el primer proyecto de Watermelon. Todos los derechos reservados.',
      footLicense: 'Todos los proyectos de Watermelon se publican bajo la licencia BSD-2 Clause.',
      footCredit: 'Capturas de Mac OS X 10.3 Panther: Apple Computer, Inc. (2003), vía 512 Pixels.'
    },

    fr: {
      metaTitle: 'CharOS — première version le 29.01.2027 | Watermelon',
      metaDesc: 'CharOS est la première version de Watermelon, attendue le 29 janvier 2027. Une interface Aqua sereine, des prérequis honnêtes et une galerie du véritable Mac OS X 10.3 Panther.',
      metaGalleryTitle: 'Galerie — CharOS | Watermelon',
      metaGalleryDesc: 'De véritables captures de Mac OS X 10.3 Panther : bureau, « About This Mac » et iChat AV — l’esprit Aqua qui a inspiré CharOS, pas une simulation.',
      metaSpecsTitle: 'Caractéristiques — CharOS | Watermelon',
      metaSpecsDesc: 'Configuration requise pour CharOS : minimum 900 MHz, 512 Mo de RAM et 3 Go de disque ; recommandé 2,5 GHz, 6 Go de RAM et 64 Go de disque.',
      metaSupportTitle: 'Support — CharOS | Watermelon',
      metaSupportDesc: 'Contacter Watermelon au sujet de CharOS : Reddit @larrybackend, GitHub @lrrbcknd.',
      supportRedditNote: 'Actualités, mises à jour et questions sur CharOS.',
      supportGithubNote: 'Projets Watermelon, code et signalements de bugs.',
      skip: 'Aller au contenu', navLabel: 'Navigation principale', brandLabel: 'Watermelon — CharOS',
      tabAbout: 'CharOS', tabGallery: 'Galerie', tabSpecs: 'Caractéristiques', tabSupport: 'Assistance',
      langLabel: 'Langue du site', langMenuLabel: 'Choisissez une langue',
      pinRelease: 'Première version — 29 janvier 2027', pinLicense: 'Licence BSD-2 Clause',
      tickerLabel: 'À la une', tickerNews: 'CharOS arrive le 29 janvier 2027.',
      tickerDone: 'CharOS est là — première version sortie le 29 janvier 2027.',
      c1k: 'Interface', c2k: 'Sortie', c3k: 'Minimum', c4k: 'Recommandé',
      c3t: '900 MHz · 512 Mo', c4t: '2,5 GHz · 6 Go',
      heroEyebrow: 'Première version · 29.01.2027', heroTitle: 'Le nouveau CharOS.',
      heroLede: 'CharOS est le premier pas de Watermelon : un système d’exploitation sans superflu. Une interface Aqua sereine, des prérequis honnêtes et seulement ce qui aide à travailler.',
      ctaGallery: 'Voir la galerie', ctaSpecs: 'Caractéristiques',
      promosLabel: 'CharOS en bref',
      card1t: 'Première version', card1b: 'CharOS sort le 29 janvier 2027. La date est déjà au calendrier.',
      card1sr: ' — sur la première version',
      card2t: 'Interface Aqua', card2b: 'Des boutons de verre, des ombres douces et rien de plus. Inspiré de Mac OS X 10.3 Panther.',
      card2sr: ' — sur l’interface Aqua',
      card3t: 'Minimum', card3b: '900 MHz, 512 Mo de mémoire et 3 Go de disque. Modeste — et suffisant pour commencer.',
      card3sr: ' — sur la configuration minimale',
      card4t: 'Recommandées', card4b: '2,5 GHz, 6 Go de mémoire et 64 Go de disque — pour que CharOS tourne à plein régime.',
      card4sr: ' — sur la configuration recommandée',
      more: 'En savoir plus ›',
      galKicker: 'Galerie', galTitle: 'L’esprit Aqua',
      galIntro: 'CharOS hérite du calme et de la clarté de verre de Mac OS X 10.3 Panther. Voici de véritables captures de ce système — pas une simulation.',
      shotOpen: 'Ouvrir la capture en pleine taille',
      shot1alt: 'Bureau de Mac OS X 10.3 Panther : fond d’écran bleu, barre des menus et Dock', shot1t: 'Bureau',
      shot1d: 'Fond d’écran, barre des menus et Dock : voilà le bureau de Panther.',
      shot2alt: 'La fenêtre « À propos de ce Mac » dans Mac OS X 10.3 Panther', shot2t: 'À propos de ce Mac',
      shot2d: 'Une petite fenêtre avec la version du système, le processeur et la mémoire.',
      shot3alt: 'Fenêtres d’iChat AV dans Mac OS X 10.3 Panther : liste de contacts et réglages vidéo',
      shot3d: 'Appels vidéo et liste de contacts : fenêtres de verre et icônes vivantes.',
      galNote: 'Les captures montrent le véritable Mac OS X 10.3 Panther (Apple Computer, Inc., 2003), et non une simulation de CharOS. Source : 512 Pixels.',
      specsKicker: 'Caractéristiques', specsTitle: 'Modeste et honnête',
      specsIntro: 'Ce que CharOS demande à votre ordinateur. Sans mystère : tout ce qu’il faut savoir avant l’installation.',
      specMin: 'Minimum', specMinNote: 'Juste pour démarrer', specRec: 'Recommandées', specRecNote: 'Pour travailler confortablement',
      minCpu: '900 MHz', gpu: 'Aucune information', minRam: '512 Mo', minDisk: '3 Go',
      recCpu: '2,5 GHz', recRam: '6 Go', recDisk: '64 Go',
      specFoot: '* La ligne GPU est indiquée comme « aucune information » dans les prérequis de CharOS.',
      footNavLabel: 'Navigation de pied de page', footLogoAlt: LOGO_ALT, charLogoAlt: 'CharOS — un système d’exploitation de Watermelon',
      footSupportK: 'Assistance', footSupportT: 'Une question ?',
      footSupportB: 'Suivez Watermelon sur Reddit et GitHub — c’est aussi là que vous pouvez poser vos questions sur CharOS.',
      footLegal: '© 2026 Watermelon. CharOS est le premier projet de Watermelon. Tous droits réservés.',
      footLicense: 'Tous les projets Watermelon sont publiés sous licence BSD-2 Clause.',
      footCredit: 'Captures de Mac OS X 10.3 Panther : Apple Computer, Inc. (2003), via 512 Pixels.'
    }
  };

  /* Countdown grammar per language: [singular, plural] or three Russian forms. */
  var UNITS = {
    ru: { day: ['день', 'дня', 'дней'], hour: ['час', 'часа', 'часов'], minute: ['минута', 'минуты', 'минут'], three: true,
          fmt: function (v, u) { return 'до релиза ' + v + ' ' + u; } },
    en: { day: ['day', 'days'], hour: ['hour', 'hours'], minute: ['minute', 'minutes'],
          fmt: function (v, u) { return v + ' ' + u + ' to go'; } },
    de: { day: ['Tag', 'Tage'], hour: ['Stunde', 'Stunden'], minute: ['Minute', 'Minuten'],
          fmt: function (v, u) { return 'noch ' + v + ' ' + u + ' bis zum Release'; } },
    es: { day: ['día', 'días'], hour: ['hora', 'horas'], minute: ['minuto', 'minutos'],
          fmt: function (v, u) { return (v === 1 ? 'falta ' : 'faltan ') + v + ' ' + u + ' para el lanzamiento'; } },
    fr: { day: ['jour', 'jours'], hour: ['heure', 'heures'], minute: ['minute', 'minutes'],
          fmt: function (v, u) { return 'plus que ' + v + ' ' + u + ' avant la sortie'; } }
  };

  function pluralForm(n, forms, three, fr) {
    if (three) {
      var n10 = n % 10, n100 = n % 100;
      if (n10 === 1 && n100 !== 11) return forms[0];
      if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return forms[1];
      return forms[2];
    }
    return n === 1 || (fr && n === 0) ? forms[0] : forms[1];
  }

  var currentLang = 'en';
  var els = {};

  function readStorage() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function writeStorage(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }
  function detectLang() {
    var candidates = [];
    try {
      var q = new URLSearchParams(window.location.search).get('lang');
      if (q) candidates.push(q.toLowerCase());
    } catch (e) { /* ignore */ }
    candidates.push(readStorage());
    for (var i = 0; i < candidates.length; i++) {
      var c = candidates[i];
      if (!c) continue;
      c = String(c).toLowerCase().slice(0, 2);
      if (SUPPORTED.indexOf(c) !== -1) return c;
    }
    return 'en';
  }

  function updateCountdown(lang) {
    if (!els.countdown || !els.tickerNews || !els.tickerCount) return;
    var dict = I18N[lang];
    var diff = TARGET.getTime() - Date.now();
    if (diff <= 0) {
      els.tickerNews.textContent = dict.tickerDone;
      els.tickerCount.hidden = true;
      return;
    }
    els.tickerNews.textContent = dict.tickerNews;
    els.tickerCount.hidden = false;
    var units = UNITS[lang];
    var value, forms;
    var day = Math.floor(diff / 86400000);
    if (day >= 1) {
      value = day; forms = units.day;
    } else {
      var hour = Math.floor(diff / 3600000);
      if (hour >= 1) { value = hour; forms = units.hour; }
      else { value = Math.max(1, Math.ceil(diff / 60000)); forms = units.minute; }
    }
    els.countdown.textContent = units.fmt(value, pluralForm(value, forms, !!units.three, lang === 'fr'));
  }

  function setMeta(selector, attr, value) {
    var node = document.querySelector(selector);
    if (node) node.setAttribute(attr, value);
  }

  function applyLanguage(lang, persist, updateUrl) {
    if (SUPPORTED.indexOf(lang) === -1) lang = 'en';
    currentLang = lang;
    var dict = I18N[lang];

    var page = (document.body && document.body.getAttribute('data-page')) || 'about';
    var pageKey = page.charAt(0).toUpperCase() + page.slice(1);
    var metaTitle = page === 'about' ? dict.metaTitle : (dict['meta' + pageKey + 'Title'] || dict.metaTitle);
    var metaDesc = page === 'about' ? dict.metaDesc : (dict['meta' + pageKey + 'Desc'] || dict.metaDesc);

    document.documentElement.lang = lang;
    document.title = metaTitle;
    setMeta('meta[name="description"]', 'content', metaDesc);
    setMeta('meta[property="og:title"]', 'content', metaTitle);
    setMeta('meta[property="og:description"]', 'content', metaDesc);

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key] != null) nodes[i].textContent = dict[key];
    }
    var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    for (var j = 0; j < ariaNodes.length; j++) {
      var akey = ariaNodes[j].getAttribute('data-i18n-aria');
      if (dict[akey] != null) ariaNodes[j].setAttribute('aria-label', dict[akey]);
    }
    var altNodes = document.querySelectorAll('[data-i18n-alt]');
    for (var k = 0; k < altNodes.length; k++) {
      var lkey = altNodes[k].getAttribute('data-i18n-alt');
      if (dict[lkey] != null) altNodes[k].setAttribute('alt', dict[lkey]);
    }

    if (els.langCode) els.langCode.textContent = lang.toUpperCase();
    if (els.langBtn) els.langBtn.setAttribute('aria-label', dict.langLabel + ': ' + lang.toUpperCase());
    if (els.langFlag) els.langFlag.src = 'assets/flags/' + FLAGS[lang] + '.svg';

    var options = document.querySelectorAll('.lang-option');
    for (var m = 0; m < options.length; m++) {
      var selected = options[m].getAttribute('data-lang') === lang;
      options[m].setAttribute('aria-checked', selected ? 'true' : 'false');
      options[m].setAttribute('tabindex', selected ? '0' : '-1');
    }

    updateCountdown(lang);
    if (persist) writeStorage(lang);
    if (updateUrl) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url.toString());
      } catch (e) { /* ignore */ }
    }
  }

  /* ---------- Language menu ---------- */

  function initMenu() {
    var wrap = document.getElementById('lang');
    var btn = document.getElementById('lang-btn');
    var menu = document.getElementById('lang-menu');
    if (!wrap || !btn || !menu) return;

    var options = Array.prototype.slice.call(menu.querySelectorAll('.lang-option'));

    function isOpen() { return !menu.hidden; }

    function openMenu(focusTarget) {
      menu.hidden = false;
      wrap.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      if (focusTarget) {
        var target = options.filter(function (o) { return o.getAttribute('aria-checked') === 'true'; })[0] || options[0];
        if (focusTarget === 'last') target = options[options.length - 1];
        if (focusTarget === 'first') target = options[0];
        if (target) target.focus();
      }
    }
    function closeMenu(returnFocus) {
      if (!isOpen()) return;
      menu.hidden = true;
      wrap.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      if (returnFocus) btn.focus();
    }

    btn.addEventListener('click', function () {
      if (isOpen()) closeMenu(false); else openMenu(true);
    });

    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        openMenu(e.key === 'ArrowUp' ? 'last' : 'first');
      }
    });

    options.forEach(function (option) {
      option.addEventListener('click', function () {
        var lang = option.getAttribute('data-lang');
        applyLanguage(lang, true, true);
        closeMenu(true);
      });
    });

    menu.addEventListener('keydown', function (e) {
      var index = options.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        options[(index + 1 + options.length) % options.length].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        options[(index - 1 + options.length) % options.length].focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        options[0].focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        options[options.length - 1].focus();
      } else if (e.key === 'Tab') {
        closeMenu(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) {
        e.preventDefault();
        closeMenu(true);
      }
    });

    document.addEventListener('pointerdown', function (e) {
      if (isOpen() && !wrap.contains(e.target)) closeMenu(false);
    });

    wrap.addEventListener('focusout', function (e) {
      if (isOpen() && e.relatedTarget && !wrap.contains(e.relatedTarget)) closeMenu(false);
    });
  }

  function init() {
    els.langBtn = document.getElementById('lang-btn');
    els.langCode = document.getElementById('lang-code');
    els.langFlag = document.getElementById('lang-flag');
    els.tickerNews = document.getElementById('ticker-news');
    els.tickerCount = document.getElementById('ticker-count');
    els.countdown = document.getElementById('countdown');

    applyLanguage(detectLang(), false, false);
    initMenu();
    window.setInterval(function () { updateCountdown(currentLang); }, 30000);

    /* Keep the active tab visible when the tab strip overflows on small screens. */
    var keepActiveTabVisible = function () {
      var tabsEl = document.querySelector('.tabs');
      var activeTab = tabsEl && tabsEl.querySelector('.tab.is-active');
      if (!tabsEl || !activeTab) return;
      var tabsRect = tabsEl.getBoundingClientRect();
      var tabRect = activeTab.getBoundingClientRect();
      var tabLeft = tabRect.left - tabsRect.left + tabsEl.scrollLeft;
      tabsEl.scrollLeft = Math.max(0, tabLeft - (tabsEl.clientWidth - activeTab.offsetWidth) / 2);
    };
    keepActiveTabVisible();
    window.addEventListener('load', keepActiveTabVisible);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(keepActiveTabVisible);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { I18N: I18N, UNITS: UNITS, pluralForm: pluralForm };
  }
})();
