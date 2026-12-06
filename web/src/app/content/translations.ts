/**
 * French and German for every English text in ui.ts and profile.ts, keyed by the English text.
 * A unit test fails if a text has no translation here, or if an entry no longer matches any text.
 */
const T: Readonly<Record<string, readonly [fr: string, de: string]>> = {
  // Shell and navigation
  'Skip to content': ['Aller au contenu', 'Zum Inhalt springen'],
  Home: ['Accueil', 'Start'],
  About: ['À propos', 'Über mich'],
  Services: ['Services', 'Leistungen'],
  Skills: ['Compétences', 'Kenntnisse'],
  Projects: ['Projets', 'Projekte'],
  Contact: ['Contact', 'Kontakt'],
  'Main navigation': ['Navigation principale', 'Hauptnavigation'],
  'Dark mode': ['Mode sombre', 'Dunkler Modus'],
  'Light mode': ['Mode clair', 'Heller Modus'],
  Language: ['Langue', 'Sprache'],

  // Hero
  'Hi! I am': ['Bonjour ! Je suis', 'Hallo! Ich bin'],
  'And I am a': ['Et je suis', 'Und ich bin'],
  'Download CV': ['Télécharger le CV', 'Lebenslauf herunterladen'],
  'View projects': ['Voir les projets', 'Projekte ansehen'],
  Email: ['E-mail', 'E-Mail'],
  Phone: ['Téléphone', 'Telefon'],
  'Based in': ['Basé à', 'Wohnort'],
  Numbers: ['Chiffres', 'Zahlen'],
  'Find me on': ['Retrouvez-moi sur', 'Finden Sie mich auf'],

  // Section titles
  'Let me introduce myself': ['Permettez-moi de me présenter', 'Darf ich mich vorstellen'],
  'About me': ['À propos de moi', 'Über mich'],
  "Let's talk": ['Discutons', 'Lassen Sie uns sprechen'],
  Education: ['Formation', 'Ausbildung'],
  'What I can do for you': ['Ce que je peux faire pour vous', 'Was ich für Sie tun kann'],
  'Technical skills': ['Compétences techniques', 'Technische Kenntnisse'],
  'My skills': ['Mes compétences', 'Meine Kenntnisse'],
  'Selected work': ['Travaux choisis', 'Ausgewählte Arbeiten'],
  'Featured projects': ['Projets phares', 'Ausgewählte Projekte'],
  All: ['Tous', 'Alle'],
  'Professional work': ['Travail professionnel', 'Berufliche Arbeit'],
  'Open projects': ['Projets open source', 'Open-Source-Projekte'],
  'Descriptions only. The code belongs to my employer.': [
    'Descriptions uniquement. Le code appartient à mon employeur.',
    'Nur Beschreibungen. Der Code gehört meinem Arbeitgeber.',
  ],
  'The code is on GitHub.': ['Le code est sur GitHub.', 'Der Code liegt auf GitHub.'],
  'Filter projects': ['Filtrer les projets', 'Projekte filtern'],
  'Where I have worked': ["Où j'ai travaillé", 'Wo ich gearbeitet habe'],
  Experience: ['Expérience', 'Berufserfahrung'],
  'What I worked on, month by month': ["Ce sur quoi j'ai travaillé, mois par mois", 'Woran ich gearbeitet habe, Monat für Monat'],

  // Project pages
  'What it does': ["Ce qu'il fait", 'Was es macht'],
  'Built with': ['Réalisé avec', 'Erstellt mit'],
  'View the code on GitHub': ['Voir le code sur GitHub', 'Code auf GitHub ansehen'],
  'Back to projects': ['Retour aux projets', 'Zurück zu den Projekten'],
  'This project does not exist.': ["Ce projet n'existe pas.", 'Dieses Projekt existiert nicht.'],
  'Read more': ['En savoir plus', 'Mehr lesen'],
  'The source code of this project belongs to my employer and is not public. My open projects, with code, are on GitHub.': [
    "Le code source de ce projet appartient à mon employeur et n'est pas public. Mes projets open source, avec leur code, sont sur GitHub.",
    'Der Quellcode dieses Projekts gehört meinem Arbeitgeber und ist nicht öffentlich. Meine Open-Source-Projekte mit Code finden Sie auf GitHub.',
  ],
  Screenshots: ["Captures d'écran", 'Screenshots'],

  // Contact
  "Let's work together": ['Travaillons ensemble', 'Lassen Sie uns zusammenarbeiten'],
  'Contact me': ['Me contacter', 'Kontakt aufnehmen'],
  'Send me a message and I will reply by email. The form checks your input on the server too.': [
    'Envoyez-moi un message et je vous répondrai par e-mail. Le formulaire vérifie aussi vos données sur le serveur.',
    'Schreiben Sie mir eine Nachricht, ich antworte per E-Mail. Das Formular prüft Ihre Eingaben auch auf dem Server.',
  ],
  'Your name': ['Votre nom', 'Ihr Name'],
  'Your email': ['Votre e-mail', 'Ihre E-Mail-Adresse'],
  Message: ['Message', 'Nachricht'],
  'Send message': ['Envoyer le message', 'Nachricht senden'],
  'Sending…': ['Envoi…', 'Wird gesendet…'],
  'Thank you, your message was sent.': ['Merci, votre message a été envoyé.', 'Danke, Ihre Nachricht wurde gesendet.'],
  'Please enter your name (2 to 100 characters).': [
    'Veuillez saisir votre nom (2 à 100 caractères).',
    'Bitte geben Sie Ihren Namen ein (2 bis 100 Zeichen).',
  ],
  'Please enter a valid email address.': ['Veuillez saisir une adresse e-mail valide.', 'Bitte geben Sie eine gültige E-Mail-Adresse ein.'],
  'Please write between 10 and 2000 characters.': [
    'Veuillez écrire entre 10 et 2000 caractères.',
    'Bitte schreiben Sie zwischen 10 und 2000 Zeichen.',
  ],
  'Too many messages. Please try again in a minute.': [
    'Trop de messages. Veuillez réessayer dans une minute.',
    'Zu viele Nachrichten. Bitte versuchen Sie es in einer Minute erneut.',
  ],
  'The message could not be sent. Please try again later.': [
    "Le message n'a pas pu être envoyé. Veuillez réessayer plus tard.",
    'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.',
  ],
  'Or reach me directly': ['Ou contactez-moi directement', 'Oder kontaktieren Sie mich direkt'],
  'Privacy Policy': ['Politique de confidentialité', 'Datenschutzerklärung'],
  'on Facebook': ['sur Facebook', 'auf Facebook'],
  'Back to top': ['Retour en haut', 'Nach oben'],

  // Profile
  'Mohamed Abdulnabi': ['Mohamed Abdulnabi', 'Mohamed Abdulnabi'],
  'Full-Stack .NET & Angular Developer': ['Développeur Full-Stack .NET et Angular', 'Full-Stack-Entwickler für .NET und Angular'],
  'Cairo, Egypt': ['Le Caire, Égypte', 'Kairo, Ägypten'],
  'I build web applications for companies: ASP.NET MVC, Web API and SQL Server on the back end, Angular on the front end. I care about clean code that is easy to maintain.': [
    "Je développe des applications web pour les entreprises : ASP.NET MVC, Web API et SQL Server côté serveur, Angular côté client. Je tiens à un code propre et facile à maintenir.",
    'Ich entwickle Webanwendungen für Unternehmen: ASP.NET MVC, Web API und SQL Server im Backend, Angular im Frontend. Mir ist sauberer, leicht wartbarer Code wichtig.',
  ],
  'Software Engineer': ['Ingénieur logiciel', 'Softwareingenieur'],
  'Full-Stack Developer': ['Développeur Full-Stack', 'Full-Stack-Entwickler'],
  '.NET Developer': ['Développeur .NET', '.NET-Entwickler'],
  'Angular Developer': ['Développeur Angular', 'Angular-Entwickler'],
  'Portrait of Mohamed Abdulnabi': ['Portrait de Mohamed Abdulnabi', 'Porträt von Mohamed Abdulnabi'],
  'Mohamed Abdulnabi in a burgundy sweater, wearing a watch': [
    'Mohamed Abdulnabi en pull bordeaux, portant une montre',
    'Mohamed Abdulnabi in einem weinroten Pullover mit Armbanduhr',
  ],
  'I am a software engineer in Cairo. I build complete web applications, from the database to the screen the user sees.': [
    "Je suis ingénieur logiciel au Caire. Je développe des applications web complètes, de la base de données jusqu'à l'écran que voit l'utilisateur.",
    'Ich bin Softwareingenieur in Kairo. Ich entwickle komplette Webanwendungen, von der Datenbank bis zur Oberfläche, die der Nutzer sieht.',
  ],
  'At work I build and improve the screens and services of a large operations platform as part of a team. On my own time I keep learning and build small open-source projects.': [
    "Au travail, je développe et j'améliore en équipe les écrans et les services d'une grande plateforme opérationnelle. Sur mon temps libre, je continue d'apprendre et je crée de petits projets open source.",
    'Beruflich entwickle und verbessere ich im Team die Oberflächen und Dienste einer großen Betriebsplattform. In meiner Freizeit lerne ich ständig dazu und baue kleine Open-Source-Projekte.',
  ],
  'Zagazig University': ['Université de Zagazig', 'Universität Zagazig'],
  'Faculty of Computer & Information Sciences': [
    "Faculté d'informatique et des sciences de l'information",
    'Fakultät für Informatik und Informationswissenschaften',
  ],

  // Services
  'Back end and APIs': ['Back-end et API', 'Backend und APIs'],
  'Reliable web applications and APIs built with .NET and SQL Server.': [
    'Des applications web et des API fiables, construites avec .NET et SQL Server.',
    'Zuverlässige Webanwendungen und APIs mit .NET und SQL Server.',
  ],
  'Web applications and APIs': ['Applications web et API', 'Webanwendungen und APIs'],
  'Clean, maintainable code': ['Un code propre et facile à maintenir', 'Sauberer, wartbarer Code'],
  'Fixing and improving existing systems': ['Correction et amélioration de systèmes existants', 'Bestehende Systeme reparieren und verbessern'],
  'Front end': ['Front-end', 'Frontend'],
  'Modern, responsive interfaces built with Angular.': [
    'Des interfaces modernes et responsives, construites avec Angular.',
    'Moderne, responsive Oberflächen mit Angular.',
  ],
  'Responsive design for every screen': ['Un design adapté à tous les écrans', 'Responsives Design für jeden Bildschirm'],
  'Arabic and English support': ["Prise en charge de l'arabe et de l'anglais", 'Unterstützung für Arabisch und Englisch'],
  'Tested, easy-to-use screens': ['Des écrans testés et faciles à utiliser', 'Getestete, einfach zu bedienende Oberflächen'],
  'Complete web applications': ['Applications web complètes', 'Komplette Webanwendungen'],
  'From the first idea to a working application online.': [
    "De la première idée à une application en ligne qui fonctionne.",
    'Von der ersten Idee bis zur fertigen Anwendung online.',
  ],
  'Planning and building the whole application': ["Conception et réalisation de toute l'application", 'Planung und Umsetzung der gesamten Anwendung'],
  'Connecting the front end with the back end': ['Connexion du front-end et du back-end', 'Verbindung von Frontend und Backend'],
  'Ongoing support and new features': ['Suivi continu et nouvelles fonctionnalités', 'Laufende Betreuung und neue Funktionen'],

  // Stats and skills
  'Years of experience': ["Années d'expérience", 'Jahre Erfahrung'],
  Companies: ['Entreprises', 'Unternehmen'],
  'Main technologies: .NET, Angular and SQL Server': ['Technologies principales : .NET, Angular et SQL Server', 'Haupttechnologien: .NET, Angular und SQL Server'],
  'Back end': ['Back-end', 'Backend'],
  Data: ['Données', 'Daten'],
  Engineering: ['Ingénierie', 'Softwaretechnik'],

  // Roles
  'Dec 2025 – Present': ["déc. 2025 – aujourd'hui", 'Dez. 2025 – heute'],
  'Building and improving enterprise web applications': [
    "Création et amélioration d'applications web d'entreprise",
    'Entwicklung und Verbesserung von Webanwendungen für Unternehmen',
  ],
  'Oct 2025 – Dec 2025': ['oct. 2025 – déc. 2025', 'Okt. 2025 – Dez. 2025'],
  'Full-Stack Developer Intern': ['Stagiaire développeur Full-Stack', 'Praktikant Full-Stack-Entwicklung'],
  'Remote internship': ['Stage à distance', 'Remote-Praktikum'],

  // Timeline
  'Feb 2026': ['févr. 2026', 'Feb. 2026'],
  'ASP.NET MVC: my first screens on the web portal': [
    'ASP.NET MVC : mes premiers écrans sur le portail web',
    'ASP.NET MVC: meine ersten Masken im Webportal',
  ],
  'Apr – Jun 2026': ['avr. – juin 2026', 'Apr. – Juni 2026'],
  'ASP.NET MVC: new screens and updates to existing modules': [
    'ASP.NET MVC : nouveaux écrans et évolutions de modules existants',
    'ASP.NET MVC: neue Masken und Weiterentwicklung bestehender Module',
  ],
  'Web API: endpoints for the mobile app and a new rating module': [
    "Web API : points d'accès pour l'application mobile et un nouveau module d'évaluation",
    'Web API: Endpunkte für die mobile App und ein neues Bewertungsmodul',
  ],
  'May – Aug 2026': ['mai – août 2026', 'Mai – Aug. 2026'],
  'ASP.NET MVC: reports for several modules': ['ASP.NET MVC : rapports pour plusieurs modules', 'ASP.NET MVC: Berichte für mehrere Module'],
  'Sep 2026': ['sept. 2026', 'Sept. 2026'],
  'ASP.NET MVC: contract generation': ['ASP.NET MVC : génération de contrats', 'ASP.NET MVC: Vertragserstellung'],
  'Oct – Nov 2026': ['oct. – nov. 2026', 'Okt. – Nov. 2026'],
  'Web API: dynamic report export and page permission checks': [
    'Web API : export de rapports dynamiques et contrôle des droits par page',
    'Web API: Export dynamischer Berichte und Prüfung der Seitenberechtigungen',
  ],
  'Angular 21: the reports center front end': ['Angular 21 : le front-end du centre de rapports', 'Angular 21: das Frontend des Report-Centers'],
  'Nov – Dec 2026': ['nov. – déc. 2026', 'Nov. – Dez. 2026'],
  'Improvements and production fixes in MVC, Angular and the API': [
    "Améliorations et corrections en production dans MVC, Angular et l'API",
    'Verbesserungen und Fehlerbehebungen in der Produktion in MVC, Angular und der API',
  ],

  // Work projects
  'Fixes and improvements in production': ['Corrections et améliorations en production', 'Fehlerbehebungen und Verbesserungen in der Produktion'],
  'Creating staff contracts from ready-made templates.': [
    'La création des contrats du personnel à partir de modèles prêts à l’emploi.',
    'Erstellung von Mitarbeiterverträgen aus fertigen Vorlagen.',
  ],
  "Each company keeps its own contract template, and the system fills it with the employee's data.": [
    "Chaque entreprise a son propre modèle de contrat, que le système remplit avec les données de l'employé.",
    'Jedes Unternehmen hat seine eigene Vertragsvorlage, die das System mit den Daten des Mitarbeiters füllt.',
  ],
  'Uploading and managing contract templates': ['Envoi et gestion des modèles de contrat', 'Hochladen und Verwalten von Vertragsvorlagen'],
  'Generating contracts automatically': ['Génération automatique des contrats', 'Automatische Vertragserstellung'],
  'Printing contracts': ['Impression des contrats', 'Druck der Verträge'],
  'Arabic and English, with dark mode': ['Arabe et anglais, avec mode sombre', 'Arabisch und Englisch, mit dunklem Modus'],

  // Work projects
  'Feb – Dec 2026': ['févr. – déc. 2026', 'Feb. – Dez. 2026'],
  'Enterprise web portal (ASP.NET MVC)': ["Portail web d'entreprise (ASP.NET MVC)", 'Webportal für Unternehmen (ASP.NET MVC)'],
  'New screens and features across many modules of a large platform.': [
    "De nouveaux écrans et fonctionnalités dans de nombreux modules d'une grande plateforme.",
    'Neue Masken und Funktionen in vielen Modulen einer großen Plattform.',
  ],
  'As part of a team, I build and improve a large ASP.NET MVC application used by many departments.': [
    "Au sein d'une équipe, je développe et j'améliore une grande application ASP.NET MVC utilisée par de nombreux services.",
    'Im Team entwickle und verbessere ich eine große ASP.NET-MVC-Anwendung, die von vielen Abteilungen genutzt wird.',
  ],
  'New management and inquiry screens': ['Nouveaux écrans de gestion et de consultation', 'Neue Verwaltungs- und Abfragemasken'],
  'Updates to existing modules': ['Mises à jour de modules existants', 'Aktualisierungen bestehender Module'],
  'Printable documents and reports': ['Documents et rapports imprimables', 'Druckbare Dokumente und Berichte'],
  'Apr – Nov 2026': ['avr. – nov. 2026', 'Apr. – Nov. 2026'],
  'Mobile app services (ASP.NET Core Web API)': ["Services pour l'application mobile (ASP.NET Core Web API)", 'Dienste für die mobile App (ASP.NET Core Web API)'],
  'New services for the mobile app and a new rating module.': [
    "De nouveaux services pour l'application mobile et un nouveau module d'évaluation.",
    'Neue Dienste für die mobile App und ein neues Bewertungsmodul.',
  ],
  "I added new services to the company's existing Web API, used by its mobile app.": [
    "J'ai ajouté de nouveaux services à la Web API existante de l'entreprise, utilisée par son application mobile.",
    'Ich habe der bestehenden Web API des Unternehmens, die von seiner mobilen App genutzt wird, neue Dienste hinzugefügt.',
  ],
  'Services for the mobile app': ["Services pour l'application mobile", 'Dienste für die mobile App'],
  'A new rating module': ["Un nouveau module d'évaluation", 'Ein neues Bewertungsmodul'],
  'Page permission checks': ["Contrôle des droits d'accès aux pages", 'Prüfung der Seitenberechtigungen'],
  'Contract generation (ASP.NET MVC)': ['Génération de contrats (ASP.NET MVC)', 'Vertragserstellung (ASP.NET MVC)'],
  'Angular front end (Angular 21)': ['Front-end Angular (Angular 21)', 'Angular-Frontend (Angular 21)'],
  "Modern, responsive screens in the company's Angular application.": [
    "Des écrans modernes et adaptatifs dans l'application Angular de l'entreprise.",
    'Moderne, responsive Masken in der Angular-Anwendung des Unternehmens.',
  ],
  "I built the front end of new pages in an existing Angular application, working with the company's API.": [
    "J'ai réalisé le front-end de nouvelles pages dans une application Angular existante, en lien avec l'API de l'entreprise.",
    'Ich habe das Frontend neuer Seiten in einer bestehenden Angular-Anwendung gebaut, angebunden an die API des Unternehmens.',
  ],
  'Pages with search and filters': ['Pages avec recherche et filtres', 'Seiten mit Suche und Filtern'],
  'Viewing and exporting data': ['Consultation et export des données', 'Anzeigen und Exportieren von Daten'],

  // Project: Universal Report Engine (product names stay in English)
  'Universal Report Engine': ['Universal Report Engine', 'Universal Report Engine'],
  'A .NET library that creates reports from data the application already has.': [
    "Une bibliothèque .NET qui crée des rapports à partir des données que l'application possède déjà.",
    'Eine .NET-Bibliothek, die Berichte aus den Daten erstellt, die die Anwendung bereits hat.',
  ],
  'Adding a new report takes very little code, and the reports can be exported to common formats.': [
    'Ajouter un nouveau rapport demande très peu de code, et les rapports peuvent être exportés dans des formats courants.',
    'Ein neuer Bericht braucht sehr wenig Code, und die Berichte lassen sich in gängige Formate exportieren.',
  ],
  'Reports built automatically from existing data': ['Des rapports construits automatiquement à partir des données existantes', 'Berichte, die automatisch aus vorhandenen Daten entstehen'],
  'Export to CSV and HTML': ['Export en CSV et HTML', 'Export als CSV und HTML'],
  'Secure, tested code': ['Code sûr et testé', 'Sicherer, getesteter Code'],

  // Project: Universal Report Console
  'Universal Report Console': ['Universal Report Console', 'Universal Report Console'],
  'An Angular interface that shows any report the server offers.': [
    "Une interface Angular qui affiche n'importe quel rapport proposé par le serveur.",
    'Eine Angular-Oberfläche, die jeden Bericht anzeigt, den der Server anbietet.',
  ],
  'New reports appear in the interface without any change to its code.': [
    "Les nouveaux rapports apparaissent dans l'interface sans aucune modification de son code.",
    'Neue Berichte erscheinen in der Oberfläche ohne jede Änderung an ihrem Code.',
  ],
  'Filters and columns built automatically': ['Filtres et colonnes construits automatiquement', 'Automatisch erstellte Filter und Spalten'],
  'Export to common formats': ['Export dans des formats courants', 'Export in gängige Formate'],

  // Privacy policy
  'Last updated: December 2026': ['Dernière mise à jour : décembre 2026', 'Zuletzt aktualisiert: Dezember 2026'],
  'Back to home': ["Retour à l'accueil", 'Zurück zur Startseite'],
  'This site is my personal portfolio. This page explains what information it collects and what I do with it. In short: only what you send me through the contact form.': [
    "Ce site est mon portfolio personnel. Cette page explique quelles informations il recueille et ce que j'en fais. En bref : uniquement ce que vous m'envoyez par le formulaire de contact.",
    'Diese Website ist mein persönliches Portfolio. Diese Seite erklärt, welche Daten sie erhebt und was ich damit mache. Kurz gesagt: nur das, was Sie mir über das Kontaktformular senden.',
  ],
  'What the contact form collects': ['Ce que recueille le formulaire de contact', 'Was das Kontaktformular erhebt'],
  'When you send a message, the form sends your name, your email address and your message to FormSubmit (formsubmit.co), a form service that forwards them to my email inbox. I use them only to read your message and to reply to you.': [
    "Quand vous envoyez un message, le formulaire transmet votre nom, votre adresse e-mail et votre message à FormSubmit (formsubmit.co), un service de formulaires qui les fait suivre vers ma boîte e-mail. Je les utilise uniquement pour lire votre message et vous répondre.",
    'Wenn Sie eine Nachricht senden, schickt das Formular Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht an FormSubmit (formsubmit.co), einen Formulardienst, der sie an mein E-Mail-Postfach weiterleitet. Ich nutze diese Angaben nur, um Ihre Nachricht zu lesen und Ihnen zu antworten.',
  ],
  'What I do not collect': ['Ce que je ne recueille pas', 'Was ich nicht erhebe'],
  'The site sets no cookies and uses no analytics, advertising or tracking scripts. It does not load fonts or scripts from other services.': [
    "Le site ne dépose aucun cookie et n'utilise aucun script d'analyse, de publicité ou de suivi. Il ne charge ni polices ni scripts depuis d'autres services.",
    'Die Website setzt keine Cookies und verwendet keine Analyse-, Werbe- oder Tracking-Skripte. Sie lädt keine Schriftarten oder Skripte von anderen Diensten.',
  ],
  'Preferences saved in your browser': ['Préférences enregistrées dans votre navigateur', 'Im Browser gespeicherte Einstellungen'],
  "Your choice of language and of light or dark mode is saved in your browser's local storage, so the site remembers it on your next visit. It never leaves your device, and you can clear it in your browser settings.": [
    "Votre choix de langue et de mode clair ou sombre est enregistré dans le stockage local de votre navigateur, pour que le site s'en souvienne lors de votre prochaine visite. Il ne quitte jamais votre appareil, et vous pouvez l'effacer dans les réglages de votre navigateur.",
    'Ihre Wahl der Sprache und des hellen oder dunklen Modus wird im lokalen Speicher Ihres Browsers abgelegt, damit die Website sie bei Ihrem nächsten Besuch kennt. Sie verlässt Ihr Gerät nie, und Sie können sie in den Einstellungen Ihres Browsers löschen.',
  ],
  'Protection against spam': ['Protection contre le spam', 'Schutz vor Spam'],
  'The form has a hidden field that people never see. When an automated program fills it in, the message is dropped and never sent.': [
    "Le formulaire contient un champ caché que les personnes ne voient jamais. Quand un programme automatique le remplit, le message est ignoré et n'est jamais envoyé.",
    'Das Formular enthält ein verstecktes Feld, das Menschen nie sehen. Füllt ein automatisches Programm es aus, wird die Nachricht verworfen und nie gesendet.',
  ],
  'Sharing and storage': ['Partage et conservation', 'Weitergabe und Speicherung'],
  'I do not sell, rent or share your information with anyone. Messages reach me by email through FormSubmit, whose own privacy policy covers that delivery, and I keep them only as long as I need to reply and follow up. The site is hosted on GitHub Pages, which may keep standard technical logs, such as IP addresses and request times.': [
    "Je ne vends, ne loue ni ne partage vos informations avec qui que ce soit. Les messages me parviennent par e-mail via FormSubmit, dont la propre politique de confidentialité couvre cet acheminement, et je ne les garde que le temps nécessaire pour répondre et assurer le suivi. Le site est hébergé sur GitHub Pages, qui peut conserver des journaux techniques habituels, comme les adresses IP et l'heure des requêtes.",
    'Ich verkaufe, vermiete oder teile Ihre Daten mit niemandem. Nachrichten erreichen mich per E-Mail über FormSubmit, dessen eigene Datenschutzerklärung diese Zustellung abdeckt, und ich bewahre sie nur so lange auf, wie ich sie für Antwort und Nachverfolgung brauche. Die Website wird auf GitHub Pages gehostet, das übliche technische Protokolle führen kann, etwa IP-Adressen und Zeitpunkte von Anfragen.',
  ],
  'Links to other sites': ["Liens vers d'autres sites", 'Links zu anderen Websites'],
  'The links to GitHub, LinkedIn, Facebook, WhatsApp, LeetCode and Codeforces take you to those services, and their own privacy policies apply there.': [
    "Les liens vers GitHub, LinkedIn, Facebook, WhatsApp, LeetCode et Codeforces vous mènent vers ces services, où s'appliquent leurs propres politiques de confidentialité.",
    'Die Links zu GitHub, LinkedIn, Facebook, WhatsApp, LeetCode und Codeforces führen zu diesen Diensten, und dort gelten deren eigene Datenschutzerklärungen.',
  ],
  'Your rights and how to reach me': ['Vos droits et comment me joindre', 'Ihre Rechte und wie Sie mich erreichen'],
  'To ask a question about this policy, or to see, correct or delete a message you sent, write to me at:': [
    'Pour toute question sur cette politique, ou pour consulter, corriger ou supprimer un message que vous avez envoyé, écrivez-moi à :',
    'Bei Fragen zu dieser Erklärung oder um eine von Ihnen gesendete Nachricht einzusehen, zu berichtigen oder löschen zu lassen, schreiben Sie mir an:',
  ],
  'Changes to this policy': ['Modifications de cette politique', 'Änderungen dieser Erklärung'],
  'If this policy changes, I will update this page and the date at the top.': [
    'Si cette politique change, je mettrai à jour cette page et la date indiquée en haut.',
    'Wenn sich diese Erklärung ändert, aktualisiere ich diese Seite und das Datum oben.',
  ],
};

const pick = (index: 0 | 1): Readonly<Record<string, string>> =>
  Object.fromEntries(Object.entries(T).map(([en, pair]) => [en, pair[index]]));

export const TRANSLATIONS: Readonly<Record<'fr' | 'de', Readonly<Record<string, string>>>> = {
  fr: pick(0),
  de: pick(1),
};

/** Every English text that has a translation. Used by the completeness test. */
export const TRANSLATED_KEYS: readonly string[] = Object.keys(T);
