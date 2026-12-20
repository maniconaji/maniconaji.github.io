const TRANSLATIONS = {
    en: {
        "nav.home": "Home",
        "nav.experience": "Experience",
        "nav.projects": "Projects",
        "nav.gallery": "Map Gallery",
        "nav.skills": "Tech Stack",
        "nav.contact": "Contact",

        "hero.role": "Environmental Data Analyst",
        "hero.headline": "Python, SQL, Power BI, Automated ETL &amp; Machine Learning · ESG Reporting (CSRD/ESRS) &amp; Energy Systems",
        "hero.subtitle": "Environmental Data Analyst based in Vienna with an engineering background and a part-time M.Sc. in Energy and Environmental Management at Hochschule Burgenland. Full work authorization in Austria, working at the intersection of Python data analytics, BI reporting, and European sustainability and energy systems—with geospatial analytics as a technical differentiator.",
        "hero.ctaProjects": "View projects",
        "hero.ctaExperience": "Experience & education",
        "hero.ctaGallery": "Map gallery",

        "about.heading": "About",
        "about.p1Title": "Automated ETL & Data Engineering",
        "about.p1Text": "Built automated ETL pipelines for an image-based industrial measurement system at CCTVAL, cutting processing time by 70% and tripling data volume capacity (+200%). Co-led four interdisciplinary digitalization projects with IT teams and external stakeholders.",
        "about.p2Title": "Analytics, BI & Machine Learning",
        "about.p2Text": "Built interactive Python dashboards for mining waste reporting, applied neural networks and Design of Experiments (DoE) to reduce spectral interference in sensor data, and hold Microsoft Power BI Data Analyst and ECMWF Machine Learning for Earth Systems Modelling certifications.",
        "about.p3Title": "ESG Reporting & Energy Systems",
        "about.p3Text": "Focus in my M.Sc. and continuing education on EU sustainability reporting standards (CSRD, ESRS E1–E5/S1, EU Taxonomy, CSDDD, double materiality, KPIs), environmental economics, and renewable energy systems.",
        "about.p4Title": "Geospatial & Environmental Modeling",
        "about.p4Text": "Processed 10 years of NOAA/GEBCO oceanographic datasets (GRIB2) in Python to model coastal wave energy potential (SWAN; thesis grade 100/100), modeled air quality dispersion (WRF, CALPUFF), and build open-source spatial analyses of Austria and the EU.",
        "about.meta": "Languages: Spanish (native), English (C1, EF SET), German (ÖSD B2 certified; C1 intensive course completed), Portuguese (limited working proficiency) · Full work authorization in Austria.",

        "expPage.title": "Experience & education",
        "exp.heading": "Experience",
        "exp.e1Period": "Feb 2025 – Present",
        "exp.e1Title": "Environmental Data Analyst – Independent Projects & ESG Analytics",
        "exp.e1Org": "Independent Projects & Professional Development · Vienna, Austria",
        "exp.e1b1": "Built reproducible Python (GeoPandas, Xarray, Scikit-learn) and QGIS workflows analyzing Austrian and European climate, energy, and spatial datasets (EU ETS emissions, summer heat clusters, rail networks, OSM infrastructure).",
        "exp.e1b2": "Completed structured training in EU sustainability reporting standards (CSRD, ESRS, EU Taxonomy, value chain reporting, CSDDD) aligned with M.Sc. coursework in KPI development and risk assessment.",
        "exp.e1b3": "Strengthened SQL/PostgreSQL, Power BI (Microsoft Power BI Data Analyst certified), MLOps, and Machine Learning for Earth Systems Modelling (ECMWF); earned ÖSD B2 German (plus C1 intensive course) and EF SET C1 English.",

        "exp.e2Period": "Sep 2022 – Dec 2024",
        "exp.e2Title": "Relocation & Intercultural Integration",
        "exp.e2Org": "Vienna, Austria",
        "exp.e2Desc": "Relocation to Vienna, Austria, combining intensive German language acquisition (A1 to B2.1) with intercultural customer service in a dynamic international environment.",

        "exp.e3Period": "Dec 2021 – Jun 2022",
        "exp.e3Title": "Project Engineer – Data Analytics & Digitalization",
        "exp.e3Org": "Centro Científico Tecnológico de Valparaíso (CCTVAL) · Valparaíso, Chile",
        "exp.e3b1": "Co-led four interdisciplinary industrial digitalization projects using agile practices, aligning technical requirements with IT teams and external stakeholders under strict budget control.",
        "exp.e3b2": "Built automated ETL pipelines for an image-based measurement system, cutting processing time by 70% and tripling data volume capacity (+200%).",
        "exp.e3b3": "Developed an interactive Python dashboard for integrated mining waste management and applied neural networks and Design of Experiments (DoE) to reduce spectral interference in sensor data.",

        "exp.e4Period": "Dec 2020 – Nov 2021",
        "exp.e4Title": "Post-Graduation Professional Development",
        "exp.e4Org": "San Fernando, Chile",
        "exp.e4Desc": "Structured post-graduation transition from environmental engineering into applied data analytics, machine learning, and GIS prior to joining CCTVAL (Python, scikit-learn, R, GEE, QGIS, SEIA regulations, GitHub projects, British Council UP B2).",

        "exp.e5Period": "Aug 2014 – Dec 2018",
        "exp.e5Title": "Teaching Assistant – Quantitative Methods & Environmental Engineering",
        "exp.e5Org": "Universidad Técnica Federico Santa María (UTFSM) · Valparaíso, Chile",
        "exp.e5Desc": "Instructed and mentored undergraduate cohorts of up to 50 students: taught Statistics & Design of Experiments (DoE) for three semesters, advised Environmental Management & LCA projects, and coordinated tutoring in Heat & Mass Transfer, Gas Treatment, Process Chemistry, and Engineering Mathematics.",

        "exp.internshipsTitle": "Earlier Internships",
        "exp.i1Period": "Jan – Feb 2018",
        "exp.i1Title": "Environmental Data Analytics & Geospatial Modeling Intern · DFM Consultores Ambientales (Santiago, Chile)",
        "exp.i1Desc": "WRF & CALPUFF air quality dispersion modeling for EIA, QGIS spatial datasets, MATLAB time-series analysis, and statistical validation against SINCA monitoring data.",
        "exp.i2Period": "Dec 2016 – Feb 2017",
        "exp.i2Title": "Process Quality, KPI Monitoring & Data Validation Intern · Nestlé (San Fernando, Chile)",
        "exp.i2Desc": "SHE KPI monitoring and quantitative reporting, HACCP data validation protocols, and continuous improvement (CI) in Baby Food & Maggi production.",

        "edu.heading": "Education",
        "edu.ed1Period": "Sep 2026 – Present",
        "edu.ed1Degree": "Master of Science (M.Sc.), Energy and Environmental Management",
        "edu.ed1Inst": "Hochschule Burgenland · Austria (Part-time)",
        "edu.ed1Desc": "Sustainability Implementation (CSRD, ESRS E1–E5/S1, EU Taxonomy, CSDDD, double materiality, KPIs, EMS), Environmental Economics & Sustainable Logistics, Renewable Energy Systems, and Energy & Drive Engineering.",

        "edu.ed2Period": "Mar 2013 – Nov 2020",
        "edu.ed2Degree": "Environmental Engineering (M.Sc. & B.Sc. equivalent)",
        "edu.ed2Inst": "Universidad Técnica Federico Santa María (UTFSM) · Valparaíso, Chile",
        "edu.ed2Desc": "Focus on environmental modeling, statistical data analysis & DoE, operations research, programming, GIS & remote sensing, and LCA. Thesis on coastal wave energy potential modeling (SWAN + 10-year NOAA/GEBCO GRIB2 in Python): Grade 100/100, Highest Distinction. Scholarships: AEXA (2015), Santander (2018).",

        "edu.ed3Period": "Jan 2019 – Jun 2019",
        "edu.ed3Degree": "ERASMUS+ Exchange Program (Integrated Master's Program)",
        "edu.ed3Inst": "Universidade de Coimbra · Coimbra, Portugal",
        "edu.ed3Desc": "Environmental Impact Assessment (EIA) under EU law, environmental indicators, statistical data analysis, and global climate risk assessment.",

        "home.featuredHeading": "Selected work",
        "home.allProjects": "All 10 projects",
        "home.featuredTitle": "Austria &amp; EU Decarbonization &amp; ESRS E1 Monitor",
        "home.featuredDesc": "End-to-end Python ETL, PostgreSQL, dbt, and Power BI analytics platform tracking Austria's statutory EAG 2030 target, EU ETS Fit-for-55 trajectory, and ESRS E1-6 corporate Scope 2 emissions.",
        "home.featuredBullet1": "Layered PostgreSQL star schema (raw → staging → marts) with dbt lineage DAG, pytest QA &amp; Fraunhofer Energy-Charts cross-validation",
        "home.featuredBullet2": "20-year EU ETS industrial emissions (2005–2025) tracking verified compliance gaps against the Fit-for-55 (-62%) 2030 trajectory",
        "home.featuredBullet3": "3-page Power BI workbook with DAX Scope 2 What-If simulator using official Umweltbundesamt &amp; E-Control factors",
        "home.exploreHeading": "Browse by section",
        "home.sec0Title": "Experience & education",
        "home.sec0Count": "Vienna & Chile",
        "home.sec0Desc": "CCTVAL automated ETL & digitalization, ESG analytics, UTFSM teaching, M.Sc. Hochschule Burgenland, and ERASMUS+ Coimbra.",
        "home.sec1Title": "Projects",
        "home.sec1Count": "10 repositories",
        "home.sec1Desc": "ESG & Energy BI (PostgreSQL, dbt, Power BI), climate & emissions analytics, data visualization, Urban Heat Island ML, and automated ETL.",
        "home.sec2Title": "Map & data gallery",
        "home.sec2Count": "18 plates",
        "home.sec2Desc": "Curated cartographic and statistical figures with data sources, filters by collection, and full-resolution lightbox inspection.",
        "home.sec3Title": "Technical stack",
        "home.sec3Count": "4 domains",
        "home.sec3Desc": "Data Analytics & ML, BI & Data Engineering, ESG Reporting & Energy Systems, and Geospatial & Environmental Modeling.",

        "projects.title": "Projects",
        "projects.subtitle": "Applied data analytics, visualization, machine learning benchmarks, physical simulations, and automated ETL workflows (2021–2026). Select any figure to inspect it at full scale.",
        "filters.all": "All",
        "filters.geospatial": "Climate & Spatial",
        "filters.ml": "Machine Learning",
        "filters.dataviz": "Data Visualization",
        "filters.engineering": "ETL & Modeling",

        "gallery.title": "Map & data visualization gallery",
        "gallery.subtitle": "Original cartography, climate reanalysis maps, and statistical visualizations produced with Python, QGIS, R, and Copernicus datasets. Select any plate to inspect it at full resolution.",
        "gfilters.featured": "Highlights",
        "gfilters.map2026": "#30DayMapChallenge 2026",
        "gfilters.map2021": "#30DayMapChallenge 2021",
        "gfilters.chart2026": "#30DayChartChallenge 2026",
        "gfilters.thesis": "Thesis",

        "skills.title": "Technical stack",
        "skills.subtitle": "Core stack across Python data analytics, SQL, Power BI, automated ETL, ESG/CSRD reporting, and geospatial & environmental modeling.",
        "skills.d1Title": "Data Analytics, ML & Programming",
        "skills.d1Desc": "Statistical analysis, exploratory workflows, regression, time-series forecasting, clustering, and deep learning.",
        "skills.d2Title": "BI, Databases & Data Engineering",
        "skills.d2Desc": "Interactive dashboards, automated ETL pipelines, relational databases, version control, and reproducible environments.",
        "skills.d3Title": "ESG Reporting & Energy Systems",
        "skills.d3Desc": "EU sustainability reporting standards, KPI design, double materiality, environmental economics, and renewable energy systems.",
        "skills.d4Title": "Geospatial Analytics & Environmental Modeling",
        "skills.d4Desc": "Technical differentiator: raster/vector processing, satellite Earth Observation, wave modeling, atmospheric dispersion, and CFD.",

        "contact.title": "Get in touch",
        "contact.subtitle": "Open to Environmental Data Analyst, ESG Data Analyst, BI/Data Analytics, and Energy/Climate Data roles in Vienna, the DACH region, or remote across Europe.",
        "contact.emailBtn": "Send email",
        "contact.linkedinBtn": "LinkedIn",
        "contact.copyright": "© 2026 Manuel Huerta Quian",
        "contact.location": "Vienna, Austria",

        "common.viewRepo": "Repository",
        "common.viewReport": "PDF Report",
        "common.liveDemo": "Live demo",
        "common.readThesis": "Thesis PDF",
        "common.viewGallery": "Open gallery",
        "common.inspect": "Enlarge",
        "common.backHome": "Back to home",
        "common.featuredLabel": "Featured project"
    },
    de: {
        "nav.home": "Start",
        "nav.experience": "Erfahrung",
        "nav.projects": "Projekte",
        "nav.gallery": "Kartengalerie",
        "nav.skills": "Tech-Stack",
        "nav.contact": "Kontakt",

        "hero.role": "Environmental Data Analyst",
        "hero.headline": "Python, SQL, Power BI, ETL &amp; Machine Learning · ESG-Reporting (CSRD/ESRS), Nachhaltigkeit &amp; Energiewirtschaft",
        "hero.subtitle": "Als Environmental Data Analyst mit Standort Wien verbinde ich mein Studium der Umweltverfahrenstechnik mit angewandter Datenanalyse, BI-Reporting sowie Energie- und Nachhaltigkeitsthemen. Berufsbegleitender M.Sc. Energie- und Umweltmanagement an der Hochschule Burgenland, freier Zugang zum österreichischen Arbeitsmarkt—mit Geodatenanalyse als technischer Zusatzkompetenz.",
        "hero.ctaProjects": "Projekte ansehen",
        "hero.ctaExperience": "Erfahrung & Ausbildung",
        "hero.ctaGallery": "Kartengalerie",

        "about.heading": "Profil",
        "about.p1Title": "Automatisierte ETL-Prozesse & Data Engineering",
        "about.p1Text": "Entwicklung automatisierter ETL-Pipelines für ein bildbasiertes industrielles Messsystem am CCTVAL (70 % Zeitersparnis, Verdreifachung des Datenvolumens / +200 %). Agile Leitung von vier interdisziplinären Digitalisierungsprojekten mit IT-Teams und externen Stakeholdern.",
        "about.p2Title": "Datenanalyse, BI & Machine Learning",
        "about.p2Text": "Entwicklung interaktiver Python-Dashboards für Bergbauabfälle, Einsatz neuronaler Netze und statistischer Versuchsplanung (DoE) zur Verbesserung der Sensorgenauigkeit sowie Zertifizierungen als Microsoft Power BI Data Analyst und im Bereich Machine Learning for Earth Systems Modelling (ECMWF).",
        "about.p3Title": "ESG-Reporting & Energiesysteme",
        "about.p3Text": "Schwerpunkt im Masterstudium und in Weiterbildungen auf europäischer Nachhaltigkeitsberichterstattung (CSRD, ESRS E1–E5/S1, EU-Taxonomie, CSDDD, doppelte Wesentlichkeit, KPIs), Umweltökonomie sowie regenerativen Energiesystemen.",
        "about.p4Title": "Geodatenanalyse & Umweltmodellierung",
        "about.p4Text": "Verarbeitung 10-jähriger NOAA/GEBCO-Datensätze (GRIB2) in Python für numerische Wellenenergiemodelle (SWAN; Abschlussarbeit 100/100), Luftqualitätsmodellierung (WRF, CALPUFF) sowie Open-Source-Analysen für Österreich und die EU.",
        "about.meta": "Sprachen: Spanisch (Muttersprache), Deutsch (ÖSD B2 zertifiziert; C1-Intensivkurs absolviert), Englisch (C1, EF SET), Portugiesisch (Grundkenntnisse) · Freier Zugang zum österreichischen Arbeitsmarkt.",

        "expPage.title": "Berufserfahrung & Ausbildung",
        "exp.heading": "Berufserfahrung",
        "exp.e1Period": "Feb 2025 – heute",
        "exp.e1Title": "Environmental Data Analyst – Open-Source-Projekte & ESG-Datenanalyse",
        "exp.e1Org": "Independent Projects & Professional Development · Wien, Österreich",
        "exp.e1b1": "Entwicklung reproduzierbarer Open-Source-Workflows in Python (GeoPandas, Xarray, Scikit-learn) und QGIS für Klima-, Energie- und Umweltdaten in Österreich und der EU (EU-ETS-Emissionen, Hitzetage-Cluster, Bahnnetz, OSM-Infrastruktur).",
        "exp.e1b2": "Spezialisierte Weiterbildung in Nachhaltigkeitsberichterstattung (CSRD, ESRS, EU-Taxonomie, Wertschöpfungskette, CSDDD) in direkter Verbindung zum Masterstudium (KPI-Entwicklung, Risikoanalysen).",
        "exp.e1b3": "Vertiefung in SQL/PostgreSQL, Power BI (Microsoft Power BI Data Analyst zertifiziert), MLOps und Machine Learning for Earth Systems Modelling (ECMWF); ÖSD B2 Deutsch (inkl. C1-Intensivkurs) und EF SET C1 Englisch.",

        "exp.e2Period": "Sep 2022 – Dez 2024",
        "exp.e2Title": "Umzug & Interkulturelle Integration",
        "exp.e2Org": "Wien, Österreich",
        "exp.e2Desc": "Umzug nach Wien, Österreich, mit intensivem Deutsch-Spracherwerb (A1 bis B2.1) und interkultureller Kundenbetreuung im operativen Serviceumfeld.",

        "exp.e3Period": "Dez 2021 – Jun 2022",
        "exp.e3Title": "Projektingenieur – Datenanalyse & Digitalisierung",
        "exp.e3Org": "Centro Científico Tecnológico de Valparaíso (CCTVAL) · Valparaíso, Chile",
        "exp.e3b1": "Agile Projektsteuerung von vier interdisziplinären Digitalisierungsprojekten im Industriesektor inkl. Anforderungsabstimmung mit IT-Teams und externen Stakeholdern sowie Budgetkontrolle.",
        "exp.e3b2": "Entwicklung automatisierter ETL-Pipelines für ein bildbasiertes Messsystem mit 70 % Zeitersparnis und Verdreifachung des Datenvolumens (+200 %).",
        "exp.e3b3": "Entwicklung eines interaktiven Python-Dashboards für das Management von Bergbauabfällen sowie Anwendung neuronaler Netze und statistischer Versuchsplanung (DoE) zur Verbesserung der Prognosegenauigkeit.",

        "exp.e4Period": "Dez 2020 – Nov 2021",
        "exp.e4Title": "Fachliche Weiterbildung nach dem Studium",
        "exp.e4Org": "San Fernando, Chile",
        "exp.e4Desc": "Gezielte Übergangsphase nach dem Abschluss in Umweltverfahrenstechnik zur Spezialisierung auf angewandte Datenanalyse, Machine Learning und GIS vor dem Einstieg am CCTVAL (Python, scikit-learn, R, GEE, QGIS, GitHub, British Council UP B2).",

        "exp.e5Period": "Aug 2014 – Dez 2018",
        "exp.e5Title": "Wissenschaftliche Lehrassistenz – Quantitative Methoden & Umwelttechnik",
        "exp.e5Org": "Universidad Técnica Federico Santa María (UTFSM) · Valparaíso, Chile",
        "exp.e5Desc": "Fachliche Betreuung von Studierendengruppen mit bis zu 50 Studierenden: drei Semester Unterricht in Statistik & Versuchsplanung (DoE), Betreuung von Umweltmanagement- & LCA-Projekten sowie Leitung des Tutorenteams in Wärme- & Stoffübertragung, Gasreinigung, Prozesschemie und Mathematiklaboren.",

        "exp.internshipsTitle": "Praktika",
        "exp.i1Period": "Jan – Feb 2018",
        "exp.i1Title": "Praktikant – Environmental Data Analytics & Geodatenmodellierung · DFM Consultores Ambientales (Santiago, Chile)",
        "exp.i1Desc": "WRF/CALPUFF-Ausbreitungsmodellierung für UVP, QGIS-Geodaten, MATLAB-Zeitreihenanalysen und statistische Validierung anhand von SINCA-Messdaten.",
        "exp.i2Period": "Dez 2016 – Feb 2017",
        "exp.i2Title": "Praktikant – Prozessqualität, KPI-Monitoring & Datenvalidierung · Nestlé (San Fernando, Chile)",
        "exp.i2Desc": "SHE-KPI-Monitoring für das Berichtswesen, HACCP-Datenvalidierung und KVP in der industriellen Lebensmittelproduktion (Babynahrung & Maggi).",

        "edu.heading": "Ausbildung",
        "edu.ed1Period": "Sep 2026 – heute",
        "edu.ed1Degree": "Master of Science (M.Sc.), Energie- und Umweltmanagement",
        "edu.ed1Inst": "Hochschule Burgenland · Österreich (berufsbegleitend)",
        "edu.ed1Desc": "Sustainability Implementation (CSRD, ESRS E1–E5/S1, EU-Taxonomie, CSDDD, doppelte Wesentlichkeit, KPIs, UMS), Umweltökonomie & nachhaltige Logistik, Regenerative Energiesysteme sowie Energie- und Antriebstechnik.",

        "edu.ed2Period": "Mär 2013 – Nov 2020",
        "edu.ed2Degree": "Umweltverfahrenstechnik (M.Sc.- & B.Sc.-Äquivalent)",
        "edu.ed2Inst": "Universidad Técnica Federico Santa María (UTFSM) · Valparaíso, Chile",
        "edu.ed2Desc": "Schwerpunkte: Umweltmodellierung, statistische Datenanalyse & DoE, Operations Research & Optimierung, Programmierung, GIS & Fernerkundung, Ökobilanzierung (LCA). Abschlussarbeit zur Modellierung des Wellenenergiepotenzials (SWAN + 10 Jahre NOAA/GEBCO GRIB2 in Python): Note 100/100, mit Auszeichnung. Stipendien: AEXA (2015), Santander (2018).",

        "edu.ed3Period": "Jan 2019 – Jun 2019",
        "edu.ed3Degree": "ERASMUS-Auslandssemester",
        "edu.ed3Inst": "Universidade de Coimbra · Coimbra, Portugal",
        "edu.ed3Desc": "Umweltverträglichkeitsprüfung (UVP) nach EU-Recht, Umweltindikatoren, statistische Datenauswertung und Analyse globaler Klimarisiken.",

        "home.featuredHeading": "Ausgewählte Arbeit",
        "home.allProjects": "Alle 10 Projekte",
        "home.featuredTitle": "Österreich &amp; EU Dekarbonisierungs- &amp; ESRS-E1-Monitor",
        "home.featuredDesc": "End-to-End-Datenplattform (Python ETL, PostgreSQL, dbt &amp; Power BI) für das österreichische EAG-2030-Ziel, EU-ETS-Fit-for-55-Emissionen und Scope-2-Szenarien nach ESRS E1-6.",
        "home.featuredBullet1": "Geschichtetes PostgreSQL-Sternschema (raw → staging → marts) mit dbt-Lineage-DAG, pytest-QA &amp; Fraunhofer-Energy-Charts-Abgleich",
        "home.featuredBullet2": "20-Jahres-Verlauf der EU-ETS-Industrieemissionen (2005–2025) inkl. Compliance-Gap gegen den Fit-for-55-Pfad (-62 % bis 2030)",
        "home.featuredBullet3": "3-seitiger Power-BI-Bericht mit interaktivem DAX-Scope-2-Simulator auf Basis offizieller Umweltbundesamt- &amp; E-Control-Faktoren",
        "home.exploreHeading": "Bereiche im Überblick",
        "home.sec0Title": "Berufserfahrung & Ausbildung",
        "home.sec0Count": "Wien & Chile",
        "home.sec0Desc": "CCTVAL ETL & Digitalisierung, ESG-Datenanalyse, UTFSM-Lehre, M.Sc. Hochschule Burgenland und ERASMUS+ Coimbra.",
        "home.sec1Title": "Projekte",
        "home.sec1Count": "10 Repositories",
        "home.sec1Desc": "ESG- & Energie-BI (PostgreSQL, dbt, Power BI), Klima- & Emissionsanalysen, Datenvisualisierung, Urban-Heat-Island-ML und ETL.",
        "home.sec2Title": "Karten- & Grafikgalerie",
        "home.sec2Count": "18 Karten & Grafiken",
        "home.sec2Desc": "Kuratierte Kartenblätter und statistische Grafiken mit Datenquellen, Sammlungsfiltern und Vollbild-Ansicht.",
        "home.sec3Title": "Technischer Stack",
        "home.sec3Count": "4 Bereiche",
        "home.sec3Desc": "Datenanalyse & ML, BI & Data Engineering, ESG-Reporting & Energiesysteme sowie GIS & Umweltmodellierung.",

        "projects.title": "Projekte",
        "projects.subtitle": "Angewandte Datenanalyse, Visualisierung, Machine-Learning-Benchmarks, physikalische Simulationen und automatisierte ETL-Workflows (2021–2026). Klicken Sie auf eine Grafik zur Vollbildansicht.",
        "filters.all": "Alle",
        "filters.geospatial": "Klima & GIS",
        "filters.ml": "Machine Learning",
        "filters.dataviz": "Datenvisualisierung",
        "filters.engineering": "ETL & Modellierung",

        "gallery.title": "Karten- & Datenvisualisierung",
        "gallery.subtitle": "Eigene Kartografie, Klimareanalyse-Karten und statistische Visualisierungen erstellt mit Python, QGIS, R und Copernicus-Daten. Klicken Sie auf ein Kartenblatt zur Vollbildansicht.",
        "gfilters.featured": "Auswahl",
        "gfilters.map2026": "#30DayMapChallenge 2026",
        "gfilters.map2021": "#30DayMapChallenge 2021",
        "gfilters.chart2026": "#30DayChartChallenge 2026",
        "gfilters.thesis": "Thesis",

        "skills.title": "Technischer Stack",
        "skills.subtitle": "Kern-Stack in Python-Datenanalyse, SQL, Power BI, automatisiertem ETL, ESG-/CSRD-Reporting sowie Geodatenanalyse und Umweltmodellierung.",
        "skills.d1Title": "Datenanalyse, ML & Programmierung",
        "skills.d1Desc": "Statistische Analysen, explorative Workflows, Regression, Zeitreihenprognosen, Clustering und Deep Learning.",
        "skills.d2Title": "BI, Datenbanken & Data Engineering",
        "skills.d2Desc": "Interaktive Dashboards, automatisierte ETL-Pipelines, relationale Datenbanken, Versionskontrolle und reproduzierbare Umgebungen.",
        "skills.d3Title": "ESG-Reporting & Energiesysteme",
        "skills.d3Desc": "Europäische Nachhaltigkeitsberichterstattung, KPI-Entwicklung, doppelte Wesentlichkeit, Umweltökonomie und erneuerbare Energien.",
        "skills.d4Title": "Geodatenanalyse & Umweltmodellierung",
        "skills.d4Desc": "Technische Zusatzkompetenz: Raster-/Vektorverarbeitung, Satelliten-Erdbeobachtung, Wellenmodellierung, Ausbreitungsmodelle und CFD.",

        "contact.title": "Kontakt",
        "contact.subtitle": "Offen für Positionen als Environmental Data Analyst, ESG Data Analyst, Data/BI Analyst oder im Energie- und Klimadatenbereich in Wien, der DACH-Region sowie remote in Europa.",
        "contact.emailBtn": "E-Mail senden",
        "contact.linkedinBtn": "LinkedIn",
        "contact.copyright": "© 2026 Manuel Huerta Quian",
        "contact.location": "Wien, Österreich",

        "common.viewRepo": "Repository",
        "common.viewReport": "PDF-Bericht",
        "common.liveDemo": "Live-Demo",
        "common.readThesis": "Thesis (PDF)",
        "common.viewGallery": "Galerie öffnen",
        "common.inspect": "Vergrößern",
        "common.backHome": "Zur Startseite",
        "common.featuredLabel": "Ausgewähltes Projekt"
    }
};

// Ordered to match Section 6 of perfil-maestro-linkedin.md (top 4 featured first)
const PROJECTS = [
    {
        id: "esrs-energy-monitor",
        year: "Dec 2026",
        categories: ["engineering", "dataviz"],
        badge: { en: "ESG & Energy BI", de: "ESG & Energie BI" },
        image: "assets/img/showcase/esrs_energy_monitor_p1.jpg",
        imageFit: "object-contain bg-white p-2",
        title: {
            en: "Austria & EU Decarbonization & ESRS E1 Monitor",
            de: "Österreich & EU Dekarbonisierungs- & ESRS-E1-Monitor"
        },
        desc: {
            en: "End-to-end Python ETL, PostgreSQL, dbt, and Power BI analytics platform tracking Austria's statutory EAG 2030 target, EU ETS Fit-for-55 trajectory, and ESRS E1-6 corporate Scope 2 emissions.",
            de: "End-to-End-Datenplattform (Python ETL, PostgreSQL, dbt & Power BI) für das österreichische EAG-2030-Ziel, EU-ETS-Fit-for-55-Emissionen und Scope-2-Szenarien nach ESRS E1-6."
        },
        highlights: {
            en: [
                "Layered PostgreSQL star schema (raw → staging → marts) with dbt lineage DAG, pytest QA & Fraunhofer cross-validation",
                "3-page Power BI workbook with DAX Scope 2 What-If simulator using official Umweltbundesamt & E-Control factors"
            ],
            de: [
                "Geschichtetes PostgreSQL-Sternschema (raw → staging → marts) mit dbt-Lineage-DAG, pytest-QA & Fraunhofer-Abgleich",
                "3-seitiger Power-BI-Bericht inkl. interaktivem Scope-2-Simulator auf Basis offizieller UBA- & E-Control-Faktoren"
            ]
        },
        tags: ["Python", "PostgreSQL", "dbt", "Power BI", "DAX", "CSRD / ESRS E1"],
        repo: "https://github.com/maniconaji/esrs-energy-monitor",
        secondaryLink: {
            href: "https://github.com/maniconaji/esrs-energy-monitor/blob/master/powerbi/esrs_energy_monitor.pdf",
            labelKey: "common.viewReport",
            internal: false
        }
    },
    {
        id: "30daymapchallenge",
        year: "Nov 2026",
        categories: ["geospatial", "dataviz"],
        badge: { en: "Climate & Spatial Analytics", de: "Klima- & Geodatenanalyse" },
        image: "assets/img/showcase/map_d04_austria_heat.jpg",
        imageFit: "object-contain bg-white p-2",
        title: { en: "Austria & EU Climate, Emissions & Spatial Analytics", de: "Österreich & EU Klima-, Emissions- & Geodatenanalyse" },
        desc: {
            en: "Reproducible Python and QGIS workflows (#30DayMapChallenge) analyzing EU ETS emissions, Austrian summer heatwave clusters, rail networks, and OSM infrastructure.",
            de: "Reproduzierbare Python- und QGIS-Workflows (#30DayMapChallenge) zu EU-ETS-Emissionen, Hitzetage-Clustern in Österreich, Bahnnetz und OSM-Infrastruktur."
        },
        highlights: {
            en: ["ERA5-Land summer 2026 heat aggregated to H3 resolution 6", "EU ETS 2005–2025 emissions queried with DuckDB & Eurostat GISCO"],
            de: ["ERA5-Land Sommerhitze 2026 aggregiert auf H3-Auflösung 6", "EU-ETS-Emissionen (2005–2025) mit DuckDB & Eurostat GISCO"]
        },
        tags: ["Python", "GeoPandas", "Xarray", "DuckDB", "H3", "QGIS"],
        repo: "https://github.com/maniconaji/30daymapchallenge",
        secondaryLink: { href: "gallery.html", labelKey: "common.viewGallery", internal: true }
    },
    {
        id: "30daychartchallenge",
        year: "Apr 2026",
        categories: ["dataviz"],
        badge: { en: "Data Visualization & EDA", de: "Datenvisualisierung & EDA" },
        image: "assets/img/showcase/chart_d03_mosaic.png",
        imageFit: "object-contain bg-white p-2",
        title: { en: "Environmental Data Visualization & Exploratory Analysis", de: "Umweltdaten-Visualisierung & Explorative Analyse" },
        desc: {
            en: "Exploratory data analysis, data-cleaning workflows, and statistical visualizations (#30DayChartChallenge) on 25 years of Austrian GBIF biodiversity records (2000–2025).",
            de: "Explorative Datenanalyse, Datenbereinigung und statistische Visualisierungen (#30DayChartChallenge) zu 25 Jahren österreichischer GBIF-Biodiversitätsdaten (2000–2025)."
        },
        highlights: {
            en: ["Fast Polars cleaning and aggregation workflow in Jupyter", "Small-multiples mosaic, pictogram, and part-to-whole figures"],
            de: ["Schnelle Polars-Datenbereinigung und Aggregation in Jupyter", "Small-Multiples-Mosaik-, Piktogramm- und Anteilsgrafiken"]
        },
        tags: ["Python", "Polars", "Matplotlib", "Squarify", "GBIF"],
        repo: "https://github.com/maniconaji/30DayChartChallenge"
    },
    {
        id: "ey-smart-cities",
        year: "Feb – Mar 2025",
        categories: ["ml", "geospatial"],
        badge: { en: "Geospatial ML", de: "Geospatial ML" },
        customHeader: {
            metric: "R² = 0.74",
            submetric: { en: "ExtraTrees · 8 regressors benchmarked · 11,229 points", de: "ExtraTrees · 8 Regressoren verglichen · 11.229 Punkte" },
            chips: ["Sentinel-2", "Landsat LST", "NDVI / NDBI / NDWI"]
        },
        title: { en: "Urban Heat Island (UHI) Index Prediction – EY Challenge", de: "Urban Heat Island (UHI) Prognose – EY Challenge" },
        desc: {
            en: "Machine learning and geospatial pipeline for the 2025 EY Open Science AI & Data Challenge predicting near-surface UHI Index across the Bronx and Manhattan.",
            de: "Machine-Learning- und Geodatenpipeline für die EY Open Science AI & Data Challenge 2025 zur Vorhersage des UHI-Index in Bronx und Manhattan."
        },
        highlights: {
            en: ["11,229 traverse points fused with Sentinel-2, Landsat LST & NY Mesonet", "Benchmarked 8 models without using raw coordinates as predictive features"],
            de: ["11.229 Messpunkte fusioniert mit Sentinel-2, Landsat LST & NY Mesonet", "Benchmark von 8 Modellen ohne Rohkoordinaten als Features"]
        },
        tags: ["Python", "Sentinel-2", "rioxarray", "ExtraTrees", "XGBoost"],
        repo: "https://github.com/maniconaji/EY_SmarCities"
    },
    {
        id: "thesis-utfsm",
        year: "2019 – 2020",
        categories: ["geospatial", "engineering"],
        badge: { en: "Thesis · 100/100", de: "Thesis · 100/100" },
        image: "assets/img/P_ALL_median.png",
        imageFit: "object-contain bg-white p-2",
        title: { en: "Coastal Wave Energy Potential Modeling (UTFSM Thesis)", de: "Küsten-Wellenenergiepotenzial-Modellierung (UTFSM-Thesis)" },
        desc: {
            en: "SWAN and WAVEWATCH III / NOAA 10-year GRIB2 and GEBCO processing in Python (pygrib), statistical validation, and spatial spectral analysis along central Chile.",
            de: "Verarbeitung 10-jähriger NOAA/GEBCO-Datensätze (GRIB2) in Python (pygrib), numerische SWAN-Wellenmodellierung und statistische Validierung für Zentralchile."
        },
        highlights: {
            en: ["10-year GRIB2 and SWAN outputs processed in Python & Zarr stores", "Validated against NOAA & TRIAXYS buoys (Grade 100/100, Highest Distinction)"],
            de: ["10-Jahres-GRIB2- und SWAN-Daten in Python & Zarr verarbeitet", "Validiert gegen NOAA- & TRIAXYS-Bojen (Note 100/100, mit Auszeichnung)"]
        },
        tags: ["SWAN", "Python", "PyGRIB", "Xarray", "Zarr", "Cartopy"],
        repo: "https://github.com/maniconaji/thesis_utfsm",
        secondaryLink: { href: "https://github.com/maniconaji/thesis_utfsm/blob/main/docs/m18727299-8.pdf", labelKey: "common.readThesis", internal: false }
    },
    {
        id: "captureimages",
        year: "2022",
        categories: ["engineering"],
        badge: { en: "Automated ETL", de: "Automatisiertes ETL" },
        image: "https://www.mdpi.com/sensors/sensors-22-09790/article_deploy/html/images/sensors-22-09790-g001.png",
        imageFit: "object-contain bg-white p-3",
        title: { en: "Multispectral Camera ETL Pipeline (CCTVAL)", de: "Multispektrale Kamera-ETL-Pipeline (CCTVAL)" },
        desc: {
            en: "Automated Python and FFmpeg capture utility for laboratory copper/iron optical measurement systems.",
            de: "Automatisiertes Python- und FFmpeg-Tool für bildbasierte optische Labor-Messsysteme."
        },
        highlights: {
            en: ["70% reduction in manual processing and capture time", "Tripled structured image dataset volume capacity (+200%)"],
            de: ["70 % Zeitersparnis bei der Datenerfassung im Labor", "Verdreifachung des strukturierten Bilddatenvolumens (+200 %)"]
        },
        tags: ["Python", "FFmpeg", "ETL", "Automation"],
        repo: "https://github.com/maniconaji/captureimages"
    },
    {
        id: "ainwater",
        year: "2022",
        categories: ["ml", "engineering"],
        badge: { en: "Water Analytics & BI", de: "Wasseranalytik & BI" },
        image: "assets/img/showcase/ainwater_blower_cycle.png",
        imageFit: "object-contain bg-white p-3",
        title: { en: "Wastewater Plant Analytics (AInwater)", de: "Kläranlagen-Analytik (AInwater)" },
        desc: {
            en: "Unsupervised characterization of weekly wastewater plant operating cycles and blower energy demand.",
            de: "Unüberwachte Analyse wöchentlicher Kläranlagen-Betriebszyklen und des Gebläse-Energiebedarfs."
        },
        highlights: {
            en: ["PCA + K-Means (k=8) and Agglomerative Clustering across 36 cycles", "Deployed interactive Streamlit analytics dashboard"],
            de: ["PCA + K-Means (k=8) und hierarchisches Clustering über 36 Zyklen", "Interaktives Streamlit-Dashboard live bereitgestellt"]
        },
        tags: ["Python", "Scikit-learn", "PCA", "Plotly", "Streamlit"],
        repo: "https://github.com/maniconaji/desafio_AInwater",
        secondaryLink: { href: "https://share.streamlit.io/maniconaji/desafio_ainwater/main/app.py", labelKey: "common.liveDemo", internal: false }
    },
    {
        id: "cfd-analysis-py",
        year: "2026",
        categories: ["engineering"],
        badge: { en: "CFD & OpenFOAM", de: "CFD & OpenFOAM" },
        customHeader: {
            metric: "OpenFOAM v2412",
            submetric: { en: "3D natural convection · 2D turbulent backward-facing step", de: "3D-Naturkonvektion · 2D-turbulente Stufenströmung" },
            chips: ["k-Epsilon", "ParaView", "Ruff / pytest"]
        },
        title: { en: "CFD Simulation & Python Workspace", de: "CFD-Simulation & Python-Workspace" },
        desc: {
            en: "Solved OpenFOAM fluid dynamics cases structured on the Cookiecutter Data Science template.",
            de: "Gelöste OpenFOAM-Strömungssimulationen in einer Cookiecutter-Data-Science-Struktur."
        },
        highlights: {
            en: ["3D buoyantBoussinesqPimpleFoam and 2D simpleFoam solvers", "Reproducible Makefile, Ruff linting, and ParaView streamline export"],
            de: ["3D buoyantBoussinesqPimpleFoam und 2D simpleFoam", "Reproduzierbares Makefile, Ruff-Linting und ParaView-Export"]
        },
        tags: ["OpenFOAM", "ParaView", "Python", "CCDS"],
        repo: "https://github.com/maniconaji/cfd-analysis-py"
    },
    {
        id: "spike-precios",
        year: "2022",
        categories: ["ml"],
        badge: { en: "Time-Series ML", de: "Zeitreihen-ML" },
        customHeader: {
            metric: "LSTM + RF",
            submetric: { en: "85 macroeconomic series · 8 Chilean precipitation regions", de: "85 Makro-Zeitreihen · 8 chilenische Klimaregionen" },
            chips: ["Keras LSTM", "ppscore", "eli5"]
        },
        title: { en: "Commodity Price Forecasting (Spike)", de: "Rohstoffpreis-Prognose (Spike)" },
        desc: {
            en: "Forecasting Chilean milk prices by merging Central Bank series with regional precipitation records.",
            de: "Prognose chilenischer Milchpreise aus Zentralbank-Makrodaten und regionalen Niederschlägen."
        },
        highlights: {
            en: ["Reconstructed 85 irregular Central Bank macroeconomic time series", "Compared 12-month Keras LSTM against Random Forest with eli5"],
            de: ["Bereinigung von 85 unregelmäßigen Makro-Zeitreihen", "Vergleich von 12-Monats-Keras-LSTM vs. Random Forest mit eli5"]
        },
        tags: ["TensorFlow", "Scikit-learn", "Time Series"],
        repo: "https://github.com/maniconaji/desafio_spike_precios"
    },
    {
        id: "30daymapchallenge-2021",
        year: "2021",
        categories: ["geospatial", "dataviz"],
        badge: { en: "Earth Observation & GIS", de: "Erdbeobachtung & GIS" },
        image: "assets/img/showcase/map2021_d13_ports.jpg",
        imageFit: "object-contain bg-white p-2",
        title: { en: "#30DayMapChallenge 2021", de: "#30DayMapChallenge 2021" },
        desc: {
            en: "Geospatial workflows and satellite time-series animations combining Python, R, Google Earth Engine, and QGIS.",
            de: "Geodaten-Workflows und Satelliten-Zeitreihenanimationen mit Python, R, Google Earth Engine und QGIS."
        },
        highlights: {
            en: ["1985–2019 Landsat NDVI & water animations in Google Earth Engine", "R bivariate census mapping, K-Means port clustering & QGIS 3D scenes"],
            de: ["Landsat-NDVI- & Wasser-Animationen (1985–2019) in Google Earth Engine", "Bivariate R-Zensuskarte, K-Means-Hafenclustering & QGIS-3D-Szenen"]
        },
        tags: ["Google Earth Engine", "R (sf / ggplot2)", "QGIS 3D", "Cartopy"],
        repo: "https://github.com/maniconaji/30DayMapChallenge2021",
        secondaryLink: { href: "gallery.html", labelKey: "common.viewGallery", internal: true }
    }
];

const GALLERY = [
    // --- #30DayMapChallenge 2026 (7) ---
    {
        collection: "map2026",
        featured: true,
        image: "assets/img/showcase/map_d04_austria_heat.jpg",
        tag: "#30DayMapChallenge 2026, Day 04",
        title: { en: "Austria's Summer 2026 Heat in Numbers", de: "Österreichs Sommerhitze 2026 in Zahlen" },
        desc: {
            en: "H3 hexagonal aggregation of hot days (Tmax ≥ 30 °C) and tropical nights (Tmin ≥ 20 °C), elevation-adjusted with Copernicus GLO-30.",
            de: "H3-Hexagon-Aggregation von Hitzetagen (Tmax ≥ 30 °C) und Tropennächten (Tmin ≥ 20 °C), höhenkorrigiert mit Copernicus GLO-30."
        },
        meta: "ERA5-Land, Copernicus DEM, Xarray, H3, Python",
        repo: "https://github.com/maniconaji/30daymapchallenge"
    },
    {
        collection: "map2026",
        featured: true,
        image: "assets/img/showcase/map_d03_eu_ets.jpg",
        tag: "#30DayMapChallenge 2026, Day 03",
        title: { en: "EU ETS Emissions Trajectory (2005–2025)", de: "EU-ETS-Emissionsverlauf (2005–2025)" },
        desc: {
            en: "Choropleth and indexed time series showing how verified stationary emissions changed across EU ETS countries since 2005.",
            de: "Choroplethenkarte und indexierte Zeitreihe zur Entwicklung verifizierter stationärer Emissionen in EU-ETS-Staaten seit 2005."
        },
        meta: "EEA / EUTL, Eurostat GISCO, DuckDB, GeoPandas",
        repo: "https://github.com/maniconaji/30daymapchallenge"
    },
    {
        collection: "map2026",
        featured: true,
        image: "assets/img/showcase/map_d02_austria_rail.jpg",
        tag: "#30DayMapChallenge 2026, Day 02",
        title: { en: "Rails & Electricity: Austria's Rail Network", de: "Schiene & Strom: Österreichs Bahnnetz" },
        desc: {
            en: "Electrified vs. non-electrified track kilometers across Austria with inset maps for all nine federal state capitals.",
            de: "Elektrifizierte vs. nicht-elektrifizierte Streckenkilometer in Österreich mit Detailkarten aller neun Landeshauptstädte."
        },
        meta: "OpenStreetMap, GeoPandas, OSMnx, Shapely",
        repo: "https://github.com/maniconaji/30daymapchallenge"
    },
    {
        collection: "map2026",
        featured: true,
        image: "assets/img/showcase/map_d05_costanera_viewshed.jpg",
        tag: "#30DayMapChallenge 2026, Day 05",
        title: { en: "Costanera Center 5 km Viewshed (Santiago)", de: "Costanera Center 5-km-Viewshed (Santiago)" },
        desc: {
            en: "Visibility analysis around Gran Torre Santiago combining Copernicus DEM GLO-30, OpenStreetMap, and Overture Maps building footprints.",
            de: "Sichtbarkeitsanalyse rund um den Gran Torre Santiago mit Copernicus DEM GLO-30, OpenStreetMap und Overture-Gebäudedaten."
        },
        meta: "Copernicus GLO-30, Overture Maps, QGIS, Python",
        repo: "https://github.com/maniconaji/30daymapchallenge"
    },
    {
        collection: "map2026",
        featured: true,
        image: "assets/img/showcase/map_d06_vintage_germany.jpg",
        tag: "#30DayMapChallenge 2026, Day 06",
        title: { en: "Vintage Relief Map of Germany", de: "Vintage-Reliefkarte von Deutschland" },
        desc: {
            en: "Topographic and bathymetric relief map of Germany in ETRS89-extended / LCC Europe (EPSG:3034).",
            de: "Topografische und bathymetrische Reliefkarte Deutschlands in ETRS89-extended / LCC Europe (EPSG:3034)."
        },
        meta: "Copernicus GLO-90, NOAA ETOPO 2022, QGIS, Rasterio",
        repo: "https://github.com/maniconaji/30daymapchallenge"
    },
    {
        collection: "map2026",
        featured: false,
        image: "assets/img/showcase/map_d01_recycling_austria.jpg",
        tag: "#30DayMapChallenge 2026, Day 01",
        title: { en: "Recycling Points in Austria & Vienna", de: "Recycling-Standorte in Österreich & Wien" },
        desc: {
            en: "Spatial distribution of OpenStreetMap recycling amenities across Austria with a zoomed inset for Vienna.",
            de: "Räumliche Verteilung von OpenStreetMap-Recyclingpunkten in Österreich mit Detailausschnitt für Wien."
        },
        meta: "OpenStreetMap (Geofabrik), GeoPandas, Matplotlib",
        repo: "https://github.com/maniconaji/30daymapchallenge"
    },
    {
        collection: "map2026",
        featured: false,
        image: "assets/img/showcase/map_d07_austria_peaks.jpg",
        tag: "#30DayMapChallenge 2026, Day 07",
        title: { en: "Austria: From Valleys to Peaks", de: "Österreich: Von Tälern zu Gipfeln" },
        desc: {
            en: "Rapid elevation and contour map of Austria styled in QGIS (EPSG:3034).",
            de: "Höhen- und Konturkarte Österreichs erstellt in QGIS (EPSG:3034)."
        },
        meta: "Copernicus DEM, QGIS, EPSG:3034",
        repo: "https://github.com/maniconaji/30daymapchallenge"
    },

    // --- #30DayMapChallenge 2021 (7) ---
    {
        collection: "map2021",
        featured: true,
        image: "assets/img/showcase/map2021_d17_ndvi.gif",
        tag: "#30DayMapChallenge 2021, Day 17 (Animated)",
        title: { en: "Embalse Convento Viejo NDVI (1985–2019)", de: "Embalse Convento Viejo NDVI (1985–2019)" },
        desc: {
            en: "34-year Landsat NDVI satellite time-series animation tracking vegetation and reservoir dynamics in central Chile.",
            de: "34-jährige Landsat-NDVI-Zeitreihenanimation zur Vegetations- und Stauseedynamik in Zentralchile."
        },
        meta: "Google Earth Engine, Landsat, geemap, Python",
        repo: "https://github.com/maniconaji/30DayMapChallenge2021"
    },
    {
        collection: "map2021",
        featured: true,
        image: "assets/img/showcase/map2021_d13_ports.jpg",
        tag: "#30DayMapChallenge 2021, Day 13",
        title: { en: "Global Ports K-Means Clustering", de: "K-Means-Clustering globaler Häfen" },
        desc: {
            en: "Unsupervised spatial clustering of global maritime ports from Natural Earth 10m layers using the elbow method.",
            de: "Unüberwachtes räumliches Clustering globaler Seehäfen auf Basis von Natural-Earth-10m-Daten."
        },
        meta: "Natural Earth, Scikit-learn, Cartopy, Python",
        repo: "https://github.com/maniconaji/30DayMapChallenge2021"
    },
    {
        collection: "map2021",
        featured: true,
        image: "assets/img/showcase/map2021_d14_bivariate.png",
        tag: "#30DayMapChallenge 2021, Days 14–16",
        title: { en: "Bivariate Rural vs. Urban Population (O'Higgins)", de: "Bivariate Bevölkerungskarte (O'Higgins, Chile)" },
        desc: {
            en: "3×3 bivariate choropleth comparing rural and urban population distribution from the 2017 Chilean Census.",
            de: "3×3-bivariate Choroplethenkarte zum Vergleich ländlicher und städtischer Bevölkerung (Zensus 2017, Chile)."
        },
        meta: "INE Chile 2017, R (sf, ggplot2, cowplot)",
        repo: "https://github.com/maniconaji/30DayMapChallenge2021"
    },
    {
        collection: "map2021",
        featured: false,
        image: "assets/img/showcase/map2021_d11_3d.png",
        tag: "#30DayMapChallenge 2021, Day 11",
        title: { en: "3D Topographic Map Scene", de: "3D-Topografieszene" },
        desc: {
            en: "Interactive 3D terrain visualization built in QGIS and exported to WebGL via Qgis2threejs.",
            de: "Interaktive 3D-Geländevisualisierung erstellt in QGIS und exportiert via Qgis2threejs."
        },
        meta: "QGIS, Qgis2threejs, Three.js",
        repo: "https://github.com/maniconaji/30DayMapChallenge2021"
    },
    {
        collection: "map2021",
        featured: false,
        image: "assets/img/showcase/map2021_d02_easter_island.jpg",
        tag: "#30DayMapChallenge 2021, Day 02",
        title: { en: "Street Network of Easter Island", de: "Straßennetz der Osterinsel" },
        desc: {
            en: "OpenStreetMap road network extracted and mapped for Rapa Nui (Easter Island) using OSMnx.",
            de: "OpenStreetMap-Straßennetz der Osterinsel (Rapa Nui) extrahiert und visualisiert mit OSMnx."
        },
        meta: "OpenStreetMap, OSMnx, GeoPandas, Python",
        repo: "https://github.com/maniconaji/30DayMapChallenge2021"
    },
    {
        collection: "map2021",
        featured: false,
        image: "assets/img/showcase/map2021_d12_concepcion.jpg",
        tag: "#30DayMapChallenge 2021, Day 12",
        title: { en: "Urban Population Density (Concepción)", de: "Städtische Bevölkerungsdichte (Concepción)" },
        desc: {
            en: "Block-level population mapping of Concepción from 2017 Chilean Census microdata.",
            de: "Blockgenaue Bevölkerungskarte von Concepción auf Basis des chilenischen Zensus 2017."
        },
        meta: "INE Chile 2017, GeoPandas, Matplotlib, Python",
        repo: "https://github.com/maniconaji/30DayMapChallenge2021"
    },
    {
        collection: "map2021",
        featured: false,
        image: "assets/img/showcase/map2021_d18_water.gif",
        tag: "#30DayMapChallenge 2021, Day 18 (Animated)",
        title: { en: "Embalse Convento Viejo Water Dynamics (1985–2019)", de: "Embalse Convento Viejo Wasserdynamik (1985–2019)" },
        desc: {
            en: "False-color (NIR/Red/Green) Landsat time-series animation showing reservoir surface changes over 34 years.",
            de: "Falschfarben-Landsat-Zeitreihenanimation (NIR/Rot/Grün) zur Veränderung der Stauseefläche über 34 Jahre."
        },
        meta: "Google Earth Engine, Landsat, geemap, Python",
        repo: "https://github.com/maniconaji/30DayMapChallenge2021"
    },

    // --- #30DayChartChallenge 2026 (3) ---
    {
        collection: "chart2026",
        featured: true,
        image: "assets/img/showcase/chart_d03_mosaic.png",
        tag: "#30DayChartChallenge 2026, Day 03",
        title: { en: "Duck Species by Austrian Federal State (Mosaic)", de: "Entenarten nach Bundesland in Österreich (Mosaik)" },
        desc: {
            en: "Small-multiples treemap/mosaic comparing the top 10 duck species across Austrian states (2000–2025).",
            de: "Small-Multiples-Mosaik der Top-10-Entenarten in den österreichischen Bundesländern (2000–2025)."
        },
        meta: "GBIF, Polars, Squarify, Matplotlib",
        repo: "https://github.com/maniconaji/30DayChartChallenge"
    },
    {
        collection: "chart2026",
        featured: false,
        image: "assets/img/showcase/chart_d01_ducks.png",
        tag: "#30DayChartChallenge 2026, Day 01",
        title: { en: "Relative Duck Observations in Austria (2000–2025)", de: "Relative Entenbeobachtungen in Österreich (2000–2025)" },
        desc: {
            en: "100% stacked horizontal bar chart of relative Anatidae species occurrences in Austria over 25 years.",
            de: "100-%-Balkendiagramm der relativen Anatidae-Beobachtungen in Österreich über 25 Jahre."
        },
        meta: "GBIF, Polars, Matplotlib",
        repo: "https://github.com/maniconaji/30DayChartChallenge"
    },
    {
        collection: "chart2026",
        featured: false,
        image: "assets/img/showcase/chart_d02_pictogram.png",
        tag: "#30DayChartChallenge 2026, Day 02",
        title: { en: "Duck Observations by State in 2025 (Pictogram)", de: "Entenbeobachtungen nach Bundesland 2025 (Piktogramm)" },
        desc: {
            en: "Pictogram chart of 2025 duck observations across Austrian federal states (1 icon = 100 observations).",
            de: "Piktogramm-Grafik der Entenbeobachtungen 2025 nach Bundesländern (1 Symbol = 100 Beobachtungen)."
        },
        meta: "GBIF, Polars, Matplotlib",
        repo: "https://github.com/maniconaji/30DayChartChallenge"
    },

    // --- Thesis (1) ---
    {
        collection: "thesis",
        featured: true,
        image: "assets/img/P_ALL_median.png",
        tag: "UTFSM Thesis, Wave Modeling",
        title: { en: "Median Coastal Wave Energy Potential (Valparaíso)", de: "Medianes Küsten-Wellenenergiepotenzial (Valparaíso)" },
        desc: {
            en: "Spatial distribution of median wave energy flux (kW/m) along central Chile modeled with SWAN and GEBCO bathymetry.",
            de: "Räumliche Verteilung des medianen Wellenenergieflusses (kW/m) in Zentralchile (SWAN & GEBCO-Bathymetrie)."
        },
        meta: "SWAN, NOAA, GEBCO, Xarray, Cartopy",
        repo: "https://github.com/maniconaji/thesis_utfsm"
    }
];

const FILTER_KEYS = ["all", "geospatial", "ml", "dataviz", "engineering"];
const GALLERY_FILTER_KEYS = ["featured", "map2026", "map2021", "chart2026", "thesis"];

let currentLang = localStorage.getItem("portfolio_lang") || "en";
let currentFilter = "all";
let currentGalleryFilter = "featured";
let lightboxItems = GALLERY;
let currentLightboxIndex = 0;

const externalIcon = `<svg class="w-3.5 h-3.5 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>`;

function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
}

function getCurrentPage() {
    return document.body.getAttribute("data-page") || "home";
}

function renderSharedChrome() {
    const page = getCurrentPage();
    const isHome = page === "home";
    const contactHref = isHome ? "#contact" : "index.html#contact";

    const navHost = document.getElementById("site-nav");
    if (navHost) {
        navHost.innerHTML = `
            <nav class="fixed w-full z-50 backdrop-blur-md border-b border-soft" style="background-color: var(--bg-nav);">
                <div class="max-w-5xl mx-auto px-5 sm:px-8">
                    <div class="flex justify-between h-16 items-center">
                        <a href="index.html" class="flex items-center gap-2.5 group">
                            <span class="w-7 h-7 rounded-md flex items-center justify-center text-white font-serif-display font-semibold text-sm" style="background-color: var(--brand-navy);">M</span>
                            <span class="font-serif-display font-semibold text-lg text-main">Manuel Huerta</span>
                        </a>

                        <div class="hidden md:flex items-center gap-5 text-sm text-muted">
                            <a href="index.html" data-i18n="nav.home" class="${page === "home" ? "nav-link-active" : "hover:text-main"} transition-colors">Home</a>
                            <a href="experience.html" data-i18n="nav.experience" class="${page === "experience" ? "nav-link-active" : "hover:text-main"} transition-colors">Experience</a>
                            <a href="projects.html" data-i18n="nav.projects" class="${page === "projects" ? "nav-link-active" : "hover:text-main"} transition-colors">Projects</a>
                            <a href="gallery.html" data-i18n="nav.gallery" class="${page === "gallery" ? "nav-link-active" : "hover:text-main"} transition-colors">Map Gallery</a>
                            <a href="stack.html" data-i18n="nav.skills" class="${page === "stack" ? "nav-link-active" : "hover:text-main"} transition-colors">Tech Stack</a>
                            <a href="${contactHref}" data-i18n="nav.contact" class="hover:text-main transition-colors">Contact</a>

                            <span class="h-4 w-px bg-[var(--border-soft)]"></span>

                            <button id="theme-toggle" type="button" aria-label="Toggle dark mode" class="p-1.5 rounded-md border border-soft text-muted hover:text-main transition-colors">
                                <svg id="icon-sun" class="w-4 h-4 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                                <svg id="icon-moon" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
                            </button>

                            <div class="inline-flex items-center surface-subtle rounded-md p-0.5 border border-soft" role="group" aria-label="Language switcher">
                                <button type="button" data-lang="en" class="lang-btn active px-2 py-0.5 text-xs font-semibold rounded transition-colors">EN</button>
                                <button type="button" data-lang="de" class="lang-btn px-2 py-0.5 text-xs font-semibold rounded text-muted hover:text-main transition-colors">DE</button>
                            </div>
                        </div>

                        <div class="flex md:hidden items-center gap-2">
                            <button id="theme-toggle-mobile" type="button" aria-label="Toggle dark mode" class="p-1.5 rounded-md border border-soft text-muted">
                                <svg id="icon-sun-m" class="w-4 h-4 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                                <svg id="icon-moon-m" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
                            </button>
                            <div class="inline-flex items-center surface-subtle rounded-md p-0.5 border border-soft" role="group" aria-label="Language switcher">
                                <button type="button" data-lang="en" class="lang-btn active px-2 py-0.5 text-xs font-semibold rounded transition-colors">EN</button>
                                <button type="button" data-lang="de" class="lang-btn px-2 py-0.5 text-xs font-semibold rounded text-muted transition-colors">DE</button>
                            </div>
                            <button id="mobile-menu-btn" type="button" aria-label="Toggle menu" aria-expanded="false" class="p-1.5 rounded-md text-muted focus:outline-none">
                                <svg id="menu-icon-open" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
                                <svg id="menu-icon-close" class="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                            </button>
                        </div>
                    </div>
                </div>

                <div id="mobile-menu" class="hidden md:hidden surface-card border-b border-soft px-5 pt-2 pb-4 space-y-1.5">
                    <a href="index.html" data-i18n="nav.home" class="mobile-nav-link block py-2 text-sm font-medium text-main">Home</a>
                    <a href="experience.html" data-i18n="nav.experience" class="mobile-nav-link block py-2 text-sm font-medium text-main">Experience</a>
                    <a href="projects.html" data-i18n="nav.projects" class="mobile-nav-link block py-2 text-sm font-medium text-main">Projects</a>
                    <a href="gallery.html" data-i18n="nav.gallery" class="mobile-nav-link block py-2 text-sm font-medium text-main">Map Gallery</a>
                    <a href="stack.html" data-i18n="nav.skills" class="mobile-nav-link block py-2 text-sm font-medium text-main">Tech Stack</a>
                    <a href="${contactHref}" data-i18n="nav.contact" class="mobile-nav-link block py-2 text-sm font-semibold accent-blue">Contact</a>
                </div>
            </nav>
        `;
    }

    const footerHost = document.getElementById("site-footer");
    if (footerHost) {
        footerHost.innerHTML = `
            <footer id="contact" class="py-16 surface-subtle border-t border-soft">
                <div class="max-w-5xl mx-auto px-5 sm:px-8">
                    <div class="grid md:grid-cols-12 gap-8 items-start pb-12 border-b border-soft">
                        <div class="md:col-span-7">
                            <h2 data-i18n="contact.title" class="text-2xl sm:text-3xl font-semibold text-main mb-3">Get in touch</h2>
                            <p data-i18n="contact.subtitle" class="text-muted text-sm sm:text-base leading-relaxed max-w-xl">
                                Open to Environmental Data Analyst, ESG Data Analyst, BI/Data Analytics, and Energy/Climate Data roles in Vienna, the DACH region, or remote across Europe.
                            </p>
                        </div>
                        <div class="md:col-span-5 flex flex-wrap md:justify-end gap-3 items-center">
                            <a href="mailto:manuel.huerta@gmx.at" class="btn-primary px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L22 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                                <span data-i18n="contact.emailBtn">Send email</span>
                            </a>
                            <a href="https://www.linkedin.com/in/manuel-huerta-quian/" target="_blank" rel="noopener noreferrer" class="btn-green px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2">
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                                <span data-i18n="contact.linkedinBtn">LinkedIn</span>
                            </a>
                        </div>
                    </div>

                    <div class="pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-muted">
                        <div class="flex flex-wrap items-center gap-5">
                            <span data-i18n="contact.copyright">© 2026 Manuel Huerta Quian</span>
                            <span data-i18n="contact.location">Vienna, Austria</span>
                        </div>
                        <div class="flex flex-wrap items-center gap-5">
                            <a href="https://github.com/maniconaji" target="_blank" rel="noopener noreferrer" class="hover:text-main transition-colors">GitHub</a>
                            <a href="https://www.linkedin.com/in/manuel-huerta-quian/" target="_blank" rel="noopener noreferrer" class="hover:text-main transition-colors">LinkedIn</a>
                            <a href="mailto:manuel.huerta@gmx.at" class="hover:text-main transition-colors">manuel.huerta@gmx.at</a>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    }

    const lbHost = document.getElementById("site-lightbox");
    if (lbHost) {
        lbHost.innerHTML = `
            <div id="lightbox" class="fixed inset-0 z-[100] hidden bg-[#081520]/92 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
                <button id="lightbox-close" type="button" aria-label="Close" class="absolute top-4 right-4 md:top-6 md:right-6 z-20 w-10 h-10 rounded-lg bg-[#154360] hover:bg-[#2471A3] border border-white/20 text-white flex items-center justify-center transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
                <button id="lightbox-prev" type="button" aria-label="Previous" class="absolute left-3 md:left-6 z-20 w-10 h-10 rounded-lg bg-[#154360] hover:bg-[#2471A3] border border-white/20 text-white flex items-center justify-center transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
                </button>
                <button id="lightbox-next" type="button" aria-label="Next" class="absolute right-3 md:right-6 z-20 w-10 h-10 rounded-lg bg-[#154360] hover:bg-[#2471A3] border border-white/20 text-white flex items-center justify-center transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </button>

                <div class="max-w-5xl w-full bg-[#0E2231] border border-[#2471A3]/40 rounded-xl overflow-hidden max-h-[92vh] flex flex-col">
                    <div class="bg-[#081520] flex items-center justify-center overflow-hidden p-3 md:p-5 flex-1 min-h-0">
                        <img id="lightbox-img" src="" alt="" class="max-h-[66vh] w-auto object-contain rounded-lg bg-white">
                    </div>
                    <div class="p-5 md:p-6 bg-[#0E2231] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#2471A3]/30">
                        <div>
                            <div id="lightbox-tag" class="text-xs font-medium text-[#58D68D] mb-1"></div>
                            <h3 id="lightbox-title" class="font-serif-display text-lg md:text-xl font-semibold"></h3>
                            <p id="lightbox-desc" class="text-xs md:text-sm text-slate-300 mt-1 max-w-2xl"></p>
                            <p id="lightbox-meta" class="text-xs text-[#85C1E9] mt-2"></p>
                        </div>
                        <a id="lightbox-link" href="#" target="_blank" rel="noopener noreferrer" class="shrink-0 btn-green px-4 py-2 text-xs font-medium inline-flex items-center justify-center gap-1">
                            <span data-i18n="common.viewRepo">Repository</span>${externalIcon}
                        </a>
                    </div>
                </div>
            </div>
        `;
    }
}

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    ["icon-sun", "icon-sun-m"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle("hidden", !isDark);
    });
    ["icon-moon", "icon-moon-m"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle("hidden", isDark);
    });
}

function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (TRANSLATIONS[currentLang][key]) {
            el.innerHTML = TRANSLATIONS[currentLang][key];
        }
    });
    document.querySelectorAll(".lang-btn").forEach(btn => {
        const isActive = btn.getAttribute("data-lang") === currentLang;
        btn.classList.toggle("active", isActive);
        btn.classList.toggle("text-muted", !isActive);
    });
}

function renderFilters() {
    const container = document.getElementById("project-filters");
    if (!container) return;
    container.innerHTML = FILTER_KEYS.map(key => {
        const count = key === "all" ? PROJECTS.length : PROJECTS.filter(p => p.categories.includes(key)).length;
        const activeCls = currentFilter === key ? "active" : "";
        return `<button type="button" data-filter="${key}" class="filter-btn ${activeCls} px-3.5 py-1.5 text-xs font-medium">${t("filters." + key)} <span class="opacity-65 ml-0.5">(${count})</span></button>`;
    }).join("");

    container.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            currentFilter = btn.getAttribute("data-filter");
            renderFilters();
            renderProjects();
        });
    });
}

function renderProjectCard(p, isFeatured) {
    const mediaHtml = p.image
        ? `<button type="button" data-project-img="${p.id}" class="media-zoom w-full ${isFeatured ? "h-full min-h-[260px]" : "aspect-[16/10]"} bg-white overflow-hidden relative block text-left focus:outline-none border-b ${isFeatured ? "md:border-b-0 md:border-r" : ""} border-soft">
                <img src="${p.image}" alt="${p.title[currentLang]}" loading="lazy" class="w-full h-full ${p.imageFit}">
                <span class="absolute bottom-3 right-3 text-[11px] font-medium bg-[#154360]/90 text-white px-2.5 py-1 rounded-md opacity-90 hover:opacity-100">${t("common.inspect")}</span>
           </button>`
        : `<div class="${isFeatured ? "h-full min-h-[260px]" : "aspect-[16/10]"} p-6 flex flex-col justify-between border-b border-soft" style="background-color: #154360;">
                <div class="flex items-center justify-between text-xs text-slate-300">
                    <span>${p.badge[currentLang]}</span>
                    <span class="mono">${p.year}</span>
                </div>
                <div>
                    <div class="text-2xl sm:text-3xl font-semibold text-white mono tracking-tight">${p.customHeader.metric}</div>
                    <div class="text-xs text-slate-200 mt-1">${p.customHeader.submetric[currentLang]}</div>
                </div>
                <div class="flex flex-wrap gap-1.5">
                    ${p.customHeader.chips.map(c => `<span class="text-[11px] px-2 py-0.5 rounded bg-white/12 text-slate-100">${c}</span>`).join("")}
                </div>
           </div>`;

    const secondaryHtml = p.secondaryLink
        ? `<a href="${p.secondaryLink.href}" ${p.secondaryLink.internal ? "" : 'target="_blank" rel="noopener noreferrer"'} class="inline-flex items-center text-xs font-semibold accent-green hover:underline">
                ${t(p.secondaryLink.labelKey)}${p.secondaryLink.internal ? "" : externalIcon}
           </a>`
        : "";

    const bodyHtml = `
        <div class="p-6 flex-grow flex flex-col">
            <div class="flex items-center justify-between gap-2 text-xs text-muted mb-2">
                <span class="font-medium accent-blue">${isFeatured ? t("common.featuredLabel") + " · " : ""}${p.badge[currentLang]}</span>
                <span class="mono">${p.year}</span>
            </div>
            <h3 class="font-serif-display text-xl font-semibold text-main mb-2">${p.title[currentLang]}</h3>
            <p class="text-muted text-sm mb-4 leading-relaxed">${p.desc[currentLang]}</p>
            <ul class="space-y-1.5 mb-5 text-xs text-muted">
                ${p.highlights[currentLang].map(h => `
                    <li class="flex items-start gap-2">
                        <span class="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style="background-color: var(--accent-green);"></span>
                        <span>${h}</span>
                    </li>
                `).join("")}
            </ul>
            <ul class="flex flex-wrap gap-1.5 mb-5 mt-auto text-[11px] font-medium">
                ${p.tags.map(tag => `<li class="skill-pill px-2.5 py-0.5">${tag}</li>`).join("")}
            </ul>
            <div class="flex items-center justify-between pt-4 border-t border-soft">
                <a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center text-xs font-semibold text-main hover:underline">
                    ${t("common.viewRepo")}${externalIcon}
                </a>
                ${secondaryHtml}
            </div>
        </div>
    `;

    if (isFeatured) {
        return `
            <article class="plate-frame overflow-hidden grid md:grid-cols-12 md:col-span-2">
                <div class="md:col-span-6">${mediaHtml}</div>
                <div class="md:col-span-6 flex flex-col">${bodyHtml}</div>
            </article>
        `;
    }

    return `
        <article class="plate-frame overflow-hidden flex flex-col">
            ${mediaHtml}
            ${bodyHtml}
        </article>
    `;
}

function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    const filtered = currentFilter === "all"
        ? PROJECTS
        : PROJECTS.filter(p => p.categories.includes(currentFilter));

    grid.innerHTML = filtered.map((p, i) => renderProjectCard(p, currentFilter === "all" && i === 0)).join("");

    const imageProjects = PROJECTS.filter(p => p.image).map(p => ({
        id: p.id,
        image: p.image,
        tag: `${p.year}, ${p.badge[currentLang]}`,
        title: p.title,
        desc: p.desc,
        meta: p.tags.join(", "),
        repo: p.repo
    }));

    grid.querySelectorAll("[data-project-img]").forEach(btn => {
        btn.addEventListener("click", () => {
            const pid = btn.getAttribute("data-project-img");
            const idx = imageProjects.findIndex(item => item.id === pid);
            if (idx !== -1) {
                lightboxItems = imageProjects;
                openLightbox(idx);
            }
        });
    });
}

function renderGalleryFilters() {
    const container = document.getElementById("gallery-filters");
    if (!container) return;
    container.innerHTML = GALLERY_FILTER_KEYS.map(key => {
        const count = key === "featured"
            ? GALLERY.filter(item => item.featured).length
            : GALLERY.filter(item => item.collection === key).length;
        const activeCls = currentGalleryFilter === key ? "active" : "";
        return `<button type="button" data-gfilter="${key}" class="filter-btn ${activeCls} px-3.5 py-1.5 text-xs font-medium">${t("gfilters." + key)} <span class="opacity-65 ml-0.5">(${count})</span></button>`;
    }).join("");

    container.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            currentGalleryFilter = btn.getAttribute("data-gfilter");
            renderGalleryFilters();
            renderGallery();
        });
    });
}

function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;
    const filtered = currentGalleryFilter === "featured"
        ? GALLERY.filter(item => item.featured)
        : GALLERY.filter(item => item.collection === currentGalleryFilter);

    grid.innerHTML = filtered.map((item, idx) => `
        <figure class="plate-frame overflow-hidden flex flex-col m-0">
            <button type="button" data-gallery-idx="${idx}" class="media-zoom aspect-[4/3] bg-white p-2.5 overflow-hidden relative flex items-center justify-center w-full text-left focus:outline-none border-b border-soft">
                <img src="${item.image}" alt="${item.title[currentLang]}" loading="lazy" class="w-full h-full object-contain">
                <span class="absolute bottom-3 right-3 text-[11px] font-medium bg-[#154360]/90 text-white px-2.5 py-1 rounded-md opacity-90">${t("common.inspect")}</span>
            </button>
            <figcaption class="p-5 flex-grow flex flex-col">
                <div class="text-xs font-medium accent-green mb-1">${currentLang === "de" ? item.tag.replace("Days ", "Tage ").replace("Day ", "Tag ").replace("(Animated)", "(Animiert)") : item.tag}</div>
                <h3 class="font-serif-display text-lg font-semibold text-main">${item.title[currentLang]}</h3>
                <p class="text-xs text-muted mt-1.5 leading-relaxed">${item.desc[currentLang]}</p>
                <p class="text-[11px] text-muted mt-3 pt-3 border-t border-soft">${item.meta}</p>
            </figcaption>
        </figure>
    `).join("");

    grid.querySelectorAll("[data-gallery-idx]").forEach(btn => {
        btn.addEventListener("click", () => {
            lightboxItems = filtered;
            openLightbox(Number(btn.getAttribute("data-gallery-idx")));
        });
    });
}

function openLightbox(index) {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    currentLightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    const item = lightboxItems[currentLightboxIndex];
    document.getElementById("lightbox-img").src = item.image;
    document.getElementById("lightbox-img").alt = item.title[currentLang];
    document.getElementById("lightbox-tag").textContent = currentLang === "de" ? item.tag.replace("Days ", "Tage ").replace("Day ", "Tag ").replace("(Animated)", "(Animiert)") : item.tag;
    document.getElementById("lightbox-title").textContent = item.title[currentLang];
    document.getElementById("lightbox-desc").textContent = item.desc[currentLang];
    document.getElementById("lightbox-meta").textContent = item.meta;
    document.getElementById("lightbox-link").href = item.repo;
    lb.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
}

function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
}

function initSite() {
    renderSharedChrome();

    const savedTheme = localStorage.getItem("portfolio_theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    applyTheme(savedTheme);

    ["theme-toggle", "theme-toggle-mobile"].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener("click", () => {
                const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
                localStorage.setItem("portfolio_theme", next);
                applyTheme(next);
            });
        }
    });

    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            currentLang = btn.getAttribute("data-lang");
            localStorage.setItem("portfolio_lang", currentLang);
            applyTranslations();
            renderFilters();
            renderProjects();
            renderGalleryFilters();
            renderGallery();
            const lb = document.getElementById("lightbox");
            if (lb && !lb.classList.contains("hidden")) {
                openLightbox(currentLightboxIndex);
            }
        });
    });

    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const iconOpen = document.getElementById("menu-icon-open");
    const iconClose = document.getElementById("menu-icon-close");

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            const isHidden = mobileMenu.classList.toggle("hidden");
            mobileMenuBtn.setAttribute("aria-expanded", String(!isHidden));
            iconOpen.classList.toggle("hidden", !isHidden);
            iconClose.classList.toggle("hidden", isHidden);
        });

        document.querySelectorAll(".mobile-nav-link").forEach(link => {
            link.addEventListener("click", () => {
                mobileMenu.classList.add("hidden");
                mobileMenuBtn.setAttribute("aria-expanded", "false");
                iconOpen.classList.remove("hidden");
                iconClose.classList.add("hidden");
            });
        });
    }

    const lb = document.getElementById("lightbox");
    if (lb) {
        document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
        document.getElementById("lightbox-prev").addEventListener("click", () => openLightbox(currentLightboxIndex - 1));
        document.getElementById("lightbox-next").addEventListener("click", () => openLightbox(currentLightboxIndex + 1));
        lb.addEventListener("click", e => {
            if (e.target.id === "lightbox") closeLightbox();
        });
        document.addEventListener("keydown", e => {
            if (lb.classList.contains("hidden")) return;
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") openLightbox(currentLightboxIndex - 1);
            if (e.key === "ArrowRight") openLightbox(currentLightboxIndex + 1);
        });
    }

    const homeFeaturedImg = document.getElementById("home-featured-img");
    if (homeFeaturedImg) {
        homeFeaturedImg.addEventListener("click", () => {
            const p = PROJECTS[0];
            lightboxItems = [{
                image: p.image,
                title: p.title,
                desc: p.desc,
                tag: p.badge[currentLang],
                meta: p.tags.join(" · "),
                repo: p.repo
            }];
            openLightbox(0);
        });
    }

    applyTranslations();
    renderFilters();
    renderProjects();
    renderGalleryFilters();
    renderGallery();
}

document.addEventListener("DOMContentLoaded", initSite);
