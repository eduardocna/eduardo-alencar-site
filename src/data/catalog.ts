import catalogJson from './catalog-public.json';
import type { Locale } from './site';

export type LocalizedText = Record<Locale, string>;
export type WorkKind = 'article' | 'brief' | 'preprint' | 'working-paper' | 'thesis' | 'presentation' | 'tool' | 'system' | 'profile' | 'teaching';
export type WorkStatus = 'published' | 'presented' | 'under-review' | 'not-accepted' | 'in-preparation' | 'internal' | 'updating' | 'summary-pending';
export type WorkCategory = 'research' | 'policy' | 'tools' | 'profile';
const l = (en: string, pt: string, es: string, it: string): LocalizedText => ({ en, pt, es, it });

export interface VerifiedLink {
  kind: 'doi' | 'repository' | 'app' | 'report' | 'download';
  href: string;
  label: LocalizedText;
}
interface WorkEditorial {
  kind: WorkKind;
  status: WorkStatus;
  category: WorkCategory;
  summary: LocalizedText;
  methods: LocalizedText;
  links?: VerifiedLink[];
}

const editorial: Record<string, WorkEditorial> = {
  'synthetic-control-lava-jato': {
    kind: 'article', status: 'published', category: 'research',
    summary: l('Uses the Synthetic Control Method to examine associations between Operation Lava Jato and Brazil’s Worldwide Governance Indicators.', 'Aplica o Método de Controle Sintético para examinar associações entre a Operação Lava Jato e os Indicadores Mundiais de Governança do Brasil.', 'Aplica el Método de Control Sintético para examinar asociaciones entre la Operación Lava Jato y los Indicadores Mundiales de Gobernanza de Brasil.', 'Applica il metodo del controllo sintetico per esaminare le associazioni tra l’operazione Lava Jato e gli indicatori mondiali di governance del Brasile.'),
    methods: l('Synthetic Control Method', 'Método de Controle Sintético', 'Método de Control Sintético', 'Metodo del controllo sintetico'),
    links: [{ kind: 'doi', href: 'https://doi.org/10.1177/2631309X211017874', label: l('Open DOI', 'Abrir DOI', 'Abrir DOI', 'Apri DOI') }]
  },
  'white-collar-times-oversight': {
    kind: 'article', status: 'published', category: 'policy',
    summary: l('An essay on anti-corruption oversight organized around measurable consequences rather than activity counts.', 'Ensaio sobre fiscalização anticorrupção orientada por consequências mensuráveis, não por contagem de atividades.', 'Ensayo sobre control anticorrupción orientado por consecuencias mensurables, no por recuentos de actividad.', 'Saggio sul controllo anticorruzione orientato a conseguenze misurabili, non al conteggio delle attività.'),
    methods: l('Oversight analytics', 'Analítica de fiscalização', 'Analítica de control', 'Analisi del controllo'),
    links: [{ kind: 'download', href: '/downloads/white-collar-times-2026-evidence-based-oversight.pdf', label: l('Download article (PDF, English)', 'Baixar artigo (PDF, inglês)', 'Descargar artículo (PDF, inglés)', 'Scarica articolo (PDF, inglese)') }]
  },
  'formal-replies-substantive-evasion': {
    kind: 'preprint', status: 'published', category: 'research',
    summary: l('Examines 21,023 Requests for Information filed in Brazil’s Chamber of Deputies from 2019 to 2025, measuring processing time and proposing a framework to assess the quality of executive replies.', 'Examina 21.023 requerimentos de informação apresentados à Câmara dos Deputados entre 2019 e 2025, medindo o tempo de tramitação e propondo um quadro para avaliar a qualidade das respostas do Executivo.', 'Examina 21.023 solicitudes de información presentadas en la Cámara de Diputados de Brasil entre 2019 y 2025, mide los tiempos de tramitación y propone un marco para evaluar la calidad de las respuestas del Ejecutivo.', 'Esamina 21.023 richieste di informazione presentate alla Camera dei deputati brasiliana tra il 2019 e il 2025, misurando i tempi di elaborazione e proponendo un quadro per valutare la qualità delle risposte dell’esecutivo.'),
    methods: l('Administrative-record analysis and exploratory text analysis', 'Análise de registros administrativos e análise textual exploratória', 'Análisis de registros administrativos y análisis textual exploratorio', 'Analisi di registri amministrativi e analisi testuale esplorativa'),
    links: [{ kind: 'doi', href: 'https://doi.org/10.5281/zenodo.24671189', label: l('Open preprint (DOI)', 'Abrir preprint (DOI)', 'Abrir preprint (DOI)', 'Apri il preprint (DOI)') }]
  },
  'respostas-formais-evasao-substantiva': {
    kind: 'preprint', status: 'published', category: 'research',
    summary: l('Portuguese translation of Formal Replies, Substantive Evasion. Examines 21,023 Requests for Information filed in Brazil’s Chamber of Deputies from 2019 to 2025, measuring processing time and proposing a framework to assess the quality of executive replies.', 'Tradução em português de Formal Replies, Substantive Evasion. Examina 21.023 requerimentos de informação apresentados à Câmara dos Deputados entre 2019 e 2025, medindo o tempo de tramitação e propondo um quadro para avaliar a qualidade das respostas do Executivo.', 'Traducción al portugués de Formal Replies, Substantive Evasion. Examina 21.023 solicitudes de información presentadas en la Cámara de Diputados de Brasil entre 2019 y 2025, mide los tiempos de tramitación y propone un marco para evaluar la calidad de las respuestas del Ejecutivo.', 'Traduzione in portoghese di Formal Replies, Substantive Evasion. Esamina 21.023 richieste di informazione presentate alla Camera dei deputati brasiliana tra il 2019 e il 2025, misurando i tempi di elaborazione e proponendo un quadro per valutare la qualità delle risposte dell’esecutivo.'),
    methods: l('Administrative-record analysis and exploratory text analysis', 'Análise de registros administrativos e análise textual exploratória', 'Análisis de registros administrativos y análisis textual exploratorio', 'Analisi di registri amministrativi e analisi testuale esplorativa'),
    links: [{ kind: 'doi', href: 'https://doi.org/10.5281/zenodo.24671191', label: l('Open preprint (DOI)', 'Abrir preprint (DOI)', 'Abrir preprint (DOI)', 'Apri il preprint (DOI)') }]
  },
  'digital-finance-cyber-risk-oversight': {
    kind: 'preprint', status: 'published', category: 'research',
    summary: l('A qualitative case study of executive replies to Requests for Information in Brazil’s Chamber of Deputies concerning cyber incidents and digital financial infrastructure.', 'Estudo de caso qualitativo sobre respostas do Executivo a requerimentos de informação da Câmara dos Deputados relativos a incidentes cibernéticos e infraestrutura financeira digital.', 'Estudio de caso cualitativo sobre respuestas del Ejecutivo a solicitudes de información de la Cámara de Diputados de Brasil relativas a incidentes cibernéticos e infraestructura financiera digital.', 'Studio di caso qualitativo sulle risposte dell’esecutivo alle richieste di informazione della Camera dei deputati brasiliana relative a incidenti informatici e infrastrutture finanziarie digitali.'),
    methods: l('Qualitative case study and exploratory response coding', 'Estudo de caso qualitativo e codificação exploratória de respostas', 'Estudio de caso cualitativo y codificación exploratoria de respuestas', 'Studio di caso qualitativo e codifica esplorativa delle risposte'),
    links: [{ kind: 'doi', href: 'https://doi.org/10.5281/zenodo.24182864', label: l('Open preprint (DOI)', 'Abrir preprint (DOI)', 'Abrir preprint (DOI)', 'Apri il preprint (DOI)') }]
  },
  'evasion-as-a-signal': {
    kind: 'working-paper', status: 'in-preparation', category: 'research',
    summary: l('A working-paper proposal treating substantive evasion as a diagnostic signal of institutional risk.', 'Proposta de working paper que trata a evasão substantiva como sinal diagnóstico de risco institucional.', 'Propuesta de working paper que trata la evasión sustantiva como señal diagnóstica de riesgo institucional.', 'Proposta di working paper che considera l’evasione sostanziale un segnale diagnostico di rischio istituzionale.'),
    methods: l('Text-as-data and institutional analysis', 'Text-as-data e análise institucional', 'Text-as-data y análisis institucional', 'Text-as-data e analisi istituzionale')
  },
  'phd-procurement-fraud': {
    kind: 'thesis', status: 'published', category: 'research',
    summary: l('Assesses the potential to identify procurement-risk patterns in Brazilian public procurement using latent class analysis.', 'Avalia o potencial de identificar padrões de risco em compras públicas brasileiras por análise de classes latentes.', 'Evalúa el potencial de identificar patrones de riesgo en la contratación pública brasileña mediante análisis de clases latentes.', 'Valuta il potenziale di identificare schemi di rischio negli appalti pubblici brasiliani mediante analisi delle classi latenti.'),
    methods: l('Latent class analysis', 'Análise de classes latentes', 'Análisis de clases latentes', 'Analisi delle classi latenti'),
    links: [{ kind: 'repository', href: 'https://escholarship.org/uc/item/0b2363z1', label: l('Institutional repository', 'Repositório institucional', 'Repositorio institucional', 'Repository istituzionale') }]
  },
  'masters-corruption-trust': {
    kind: 'thesis', status: 'published', category: 'research',
    summary: l('Models the relationships among corruption, institutional trust and Operation Lava Jato in Brazil and Mexico.', 'Modela as relações entre corrupção, confiança institucional e a Operação Lava Jato no Brasil e no México.', 'Modela las relaciones entre corrupción, confianza institucional y la Operación Lava Jato en Brasil y México.', 'Modella le relazioni tra corruzione, fiducia istituzionale e operazione Lava Jato in Brasile e Messico.'),
    methods: l('Structural equation modelling', 'Modelagem de equações estruturais', 'Modelado de ecuaciones estructurales', 'Modellazione di equazioni strutturali')
  },
  'lava-jato-corruption-trust-policy-brief': {
    kind: 'brief', status: 'published', category: 'policy',
    summary: l('A policy brief on the effects of Lava Jato on corruption and institutional trust.', 'Policy brief sobre os efeitos da Lava Jato na corrupção e na confiança institucional.', 'Policy brief sobre los efectos de Lava Jato en la corrupción y la confianza institucional.', 'Policy brief sugli effetti di Lava Jato sulla corruzione e sulla fiducia istituzionale.'),
    methods: l('Structural modelling', 'Modelagem estrutural', 'Modelado estructural', 'Modellazione strutturale'),
    links: [{ kind: 'download', href: '/downloads/lava-jato-corruption-trust-policy-brief-2020.pdf', label: l('Download policy brief (PDF, English)', 'Baixar policy brief (PDF, inglês)', 'Descargar policy brief (PDF, inglés)', 'Scarica policy brief (PDF, inglese)') }]
  },
  'anti-corruption-sdg4-asc2025': {
    kind: 'presentation', status: 'presented', category: 'research',
    summary: l('Conference research on anti-corruption reforms and education outcomes in Brazil, Kenya and Rwanda.', 'Pesquisa apresentada em congresso sobre reformas anticorrupção e resultados educacionais no Brasil, Quênia e Ruanda.', 'Investigación presentada en congreso sobre reformas anticorrupción y resultados educativos en Brasil, Kenia y Ruanda.', 'Ricerca presentata a un congresso sulle riforme anticorruzione e i risultati educativi in Brasile, Kenya e Ruanda.'),
    methods: l('Causal inference', 'Inferência causal', 'Inferencia causal', 'Inferenza causale')
  },
  'radar-aberto-integridade': {
    kind: 'tool', status: 'published', category: 'tools',
    summary: l('A public-procurement risk dashboard covering 30,304 federal contracts and 32 automated tests, designed for prioritisation with human verification.', 'Painel de risco em compras públicas que cobre 30.304 contratações federais e 32 testes automatizados, desenhado para priorização com verificação humana.', 'Panel de riesgo en contratación pública que cubre 30.304 contratos federales y 32 pruebas automatizadas, diseñado para priorización con verificación humana.', 'Dashboard di rischio negli appalti pubblici che copre 30.304 contratti federali e 32 test automatizzati, progettato per la prioritizzazione con verifica umana.'),
    methods: l('Red flags and risk analysis', 'Red flags e análise de risco', 'Banderas rojas y análisis de riesgo', 'Red flag e analisi del rischio'),
    links: [
      { kind: 'app', href: 'https://radar-aberto-integridade.streamlit.app/', label: l('Open application', 'Abrir aplicação', 'Abrir aplicación', 'Apri applicazione') },
      { kind: 'report', href: 'https://dados.gov.br/dados/reuso/193', label: l('Official open-data reuse listing', 'Registro oficial do reúso', 'Registro oficial de reutilización', 'Scheda ufficiale del riuso') },
      { kind: 'repository', href: 'https://github.com/eduardocna/radar-aberto-integridade', label: l('Code and documentation', 'Código e documentação', 'Código y documentación', 'Codice e documentazione') }
    ]
  },
  'frente-fit-paineis-publicos': {
    kind: 'system', status: 'published', category: 'tools',
    summary: l('Transparency panels of the Parliamentary Front for Oversight, Integrity and Transparency (FIT): voluntary transfers, Pix budget amendments, authorities’ agendas, and Itaipu Binacional agreements and sponsorships. Institutional work led technically by Eduardo Alencar.', 'Painéis de transparência da Frente Parlamentar de Fiscalização, Integridade e Transparência (FIT): transferências voluntárias, emendas Pix, agenda de autoridades e convênios e patrocínios da Itaipu Binacional. Produção institucional, com responsabilidade técnica de Eduardo Alencar.', 'Paneles de transparencia del Frente Parlamentario de Fiscalización, Integridad y Transparencia (FIT, Brasil): transferencias voluntarias, enmiendas Pix, agenda de autoridades y convenios y patrocinios de Itaipú Binacional. Producción institucional, con responsabilidad técnica de Eduardo Alencar.', 'Pannelli di trasparenza del Fronte Parlamentare per il Controllo, l’Integrità e la Trasparenza (FIT, Brasile): trasferimenti volontari, emendamenti Pix, agenda delle autorità e accordi e sponsorizzazioni di Itaipu Binacional. Produzione istituzionale, con responsabilità tecnica di Eduardo Alencar.'),
    methods: l('Public data monitoring', 'Monitoramento de dados públicos', 'Monitoreo de datos públicos', 'Monitoraggio di dati pubblici'),
    links: [
      { kind: 'report', href: 'https://www.frentefit.com.br/patrocinios-itaipu/', label: l('Itaipu Binacional agreements and sponsorships panel', 'Painel de convênios e patrocínios da Itaipu Binacional', 'Panel de convenios y patrocinios de Itaipú Binacional', 'Pannello di accordi e sponsorizzazioni di Itaipu Binacional') },
      { kind: 'report', href: 'https://www.frentefit.com.br/transferencias-voluntarias/', label: l('Voluntary transfers panel', 'Painel de transferências voluntárias', 'Panel de transferencias voluntarias', 'Pannello dei trasferimenti volontari') },
      { kind: 'report', href: 'https://www.frentefit.com.br/emendas-pix/', label: l('Pix budget amendments panel', 'Painel de emendas Pix', 'Panel de enmiendas Pix', 'Pannello degli emendamenti Pix') },
      { kind: 'report', href: 'https://www.frentefit.com.br/agenda-das-autoridades/', label: l('Authorities’ agenda panel', 'Painel da agenda de autoridades', 'Panel de la agenda de autoridades', 'Pannello dell’agenda delle autorità') },
    ]
  },
  'indice-governanca-2026': {
    kind: 'tool', status: 'published', category: 'tools',
    summary: l('A comparison of 13 official government-plan documents focused on monitorability, accountability and implementation capacity.', 'Comparação de 13 documentos oficiais de programas de governo, com foco em monitorabilidade, responsabilização e capacidade de implementação.', 'Comparación de 13 documentos oficiales de programas de gobierno centrada en monitoreo, rendición de cuentas y capacidad de implementación.', 'Confronto tra 13 documenti ufficiali di programma di governo incentrato su monitoraggio, responsabilità e capacità di attuazione.'),
    methods: l('Document analysis and governance rubric', 'Análise documental e rubrica de governança', 'Análisis documental y rúbrica de gobernanza', 'Analisi documentale e rubrica di governance'),
    links: [
      { kind: 'app', href: 'https://planosgov2026.online/', label: l('Open application', 'Abrir aplicação', 'Abrir aplicación', 'Apri applicazione') },
      { kind: 'report', href: 'https://drive.google.com/file/d/149Q8440qbRi2VDdT1EoLm106_Cf7bzFW/view?usp=sharing', label: l('Read report', 'Ler relatório', 'Leer informe', 'Leggi rapporto') },
      { kind: 'report', href: '/indice-governanca-2026/', label: l('Full landing page (Portuguese)', 'Página completa do estudo', 'Página completa del estudio (portugués)', 'Pagina completa dello studio (portoghese)') }
    ]
  },
  'ai-parliamentary-oversight-audit': {
    kind: 'system', status: 'internal', category: 'tools',
    summary: l('A human-reviewed pipeline assessing completeness, objectivity, timeliness, evidence and irregularity signals in executive replies.', 'Pipeline com revisão humana que avalia completude, objetividade, tempestividade, evidência e sinais de irregularidade em respostas do Executivo.', 'Pipeline con revisión humana que evalúa completitud, objetividad, oportunidad, evidencia y señales de irregularidad en respuestas del Ejecutivo.', 'Pipeline con revisione umana che valuta completezza, obiettività, tempestività, evidenza e segnali di irregolarità nelle risposte dell’esecutivo.'),
    methods: l('Human-validated language models and text-as-data', 'Modelos de linguagem com validação humana e text-as-data', 'Modelos lingüísticos con validación humana y text-as-data', 'Modelli linguistici con validazione umana e text-as-data')
  },
  'cv-eduardo-alencar': {
    kind: 'profile', status: 'published', category: 'profile',
    summary: l('Academic and professional record covering public service, research, teaching, awards and professional service.', 'Trajetória acadêmica e profissional cobrindo serviço público, pesquisa, docência, prêmios e serviço profissional.', 'Trayectoria académica y profesional que abarca servicio público, investigación, docencia, premios y servicio profesional.', 'Percorso accademico e professionale che comprende servizio pubblico, ricerca, didattica, premi e servizio professionale.'),
    methods: l('Verified curriculum record', 'Currículo verificável', 'Currículum verificable', 'Curriculum verificabile'),
    links: [
      { kind: 'download', href: '/downloads/cv-eduardo-alencar-en.pdf', label: l('Download CV (English, PDF)', 'Baixar CV (inglês, PDF)', 'Descargar CV (inglés, PDF)', 'Scarica CV (inglese, PDF)') },
      { kind: 'download', href: '/downloads/cv-eduardo-alencar-pt.pdf', label: l('Download CV (Portuguese, PDF)', 'Baixar CV (português, PDF)', 'Descargar CV (portugués, PDF)', 'Scarica CV (portoghese, PDF)') },
      { kind: 'download', href: '/downloads/cv-eduardo-alencar-es.pdf', label: l('Download CV (Spanish, PDF)', 'Baixar CV (espanhol, PDF)', 'Descargar CV (español, PDF)', 'Scarica CV (spagnolo, PDF)') },
      { kind: 'download', href: '/downloads/cv-eduardo-alencar-it.pdf', label: l('Download CV (Italian, PDF)', 'Baixar CV (italiano, PDF)', 'Descargar CV (italiano, PDF)', 'Scarica CV (italiano, PDF)') }
    ]
  },
  'uci-teaching-evidence': {
    kind: 'teaching', status: 'summary-pending', category: 'profile',
    summary: l('An aggregate, privacy-reviewed account of UC Irvine student feedback on clarity, accessibility and quantitative learning support.', 'Síntese agregada e revisada quanto à privacidade das avaliações discentes da UC Irvine sobre clareza, disponibilidade e apoio à aprendizagem quantitativa.', 'Síntesis agregada y revisada en materia de privacidad de evaluaciones estudiantiles de UC Irvine sobre claridad, accesibilidad y apoyo al aprendizaje cuantitativo.', 'Sintesi aggregata e sottoposta a revisione della privacy delle valutazioni degli studenti UC Irvine su chiarezza, disponibilità e supporto all’apprendimento quantitativo.'),
    methods: l('Aggregated teaching evidence', 'Evidência docente agregada', 'Evidencia docente agregada', 'Evidenza didattica aggregata')
  },
  'government-ai-oversight': {
    kind: 'article', status: 'published', category: 'research',
    summary: l('Explains why oversight is essential to responsible AI in government, using Brazil as an institutional case study.', 'Explica por que a fiscalização é essencial à IA responsável no governo, usando o Brasil como estudo de caso institucional.', 'Explica por qué el control es esencial para la IA responsable en el gobierno, usando Brasil como estudio de caso institucional.', 'Spiega perché il controllo è essenziale per un’IA responsabile nel governo, usando il Brasile come caso istituzionale.'),
    methods: l('Institutional analysis and case study', 'Análise institucional e estudo de caso', 'Análisis institucional y estudio de caso', 'Analisi istituzionale e studio di caso'),
    links: [{ kind: 'repository', href: 'https://www.linkedin.com/pulse/weakest-link-government-ai-oversight-brazil-case-study-alencar-txamf', label: l('Read on LinkedIn', 'Ler no LinkedIn', 'Leer en LinkedIn', 'Leggi su LinkedIn') }]
  },
  'public-procurement-red-flags': {
    kind: 'article', status: 'published', category: 'research',
    summary: l('Examines evidence on how whistleblowing, internal audit and risk indicators help detect procurement fraud.', 'Examina evidências sobre como denúncia, auditoria interna e indicadores de risco ajudam a detectar fraude em compras públicas.', 'Examina evidencias sobre cómo las denuncias, la auditoría interna y los indicadores de riesgo ayudan a detectar fraude en la contratación pública.', 'Esamina le prove su come segnalazioni, audit interno e indicatori di rischio aiutino a rilevare le frodi negli appalti pubblici.'),
    methods: l('Evidence synthesis and risk analysis', 'Síntese de evidências e análise de risco', 'Síntesis de evidencias y análisis de riesgo', 'Sintesi delle evidenze e analisi del rischio'),
    links: [{ kind: 'repository', href: 'https://www.linkedin.com/pulse/red-flags-public-procurement-what-data-actually-shows-eduardo-alencar-frrke', label: l('Read on LinkedIn', 'Ler no LinkedIn', 'Leer en LinkedIn', 'Leggi su LinkedIn') }]
  },
  'ai-controls-ai': {
    kind: 'article', status: 'published', category: 'research',
    summary: l('Sets out the controls needed when AI systems influence public audit, investigation and oversight decisions.', 'Apresenta os controles necessários quando sistemas de IA influenciam decisões de auditoria, investigação e fiscalização pública.', 'Presenta los controles necesarios cuando sistemas de IA influyen en decisiones de auditoría, investigación y control público.', 'Definisce i controlli necessari quando i sistemi di IA influenzano decisioni di audit, indagine e controllo pubblico.'),
    methods: l('Governance analysis and institutional safeguards', 'Análise de governança e salvaguardas institucionais', 'Análisis de gobernanza y salvaguardas institucionales', 'Analisi della governance e salvaguardie istituzionali'),
    links: [{ kind: 'repository', href: 'https://www.linkedin.com/pulse/who-controls-ai-does-control-eduardo-alencar-2yx3f', label: l('Read on LinkedIn', 'Ler no LinkedIn', 'Leer en LinkedIn', 'Leggi su LinkedIn') }]
  },
  'ai-democracy-beyond-disinformation': {
    kind: 'article', status: 'published', category: 'research',
    summary: l('Connects AI and democracy through institutions, controls and the ability to contest public decisions.', 'Conecta IA e democracia por meio de instituições, controles e da possibilidade de contestar decisões públicas.', 'Conecta la IA y la democracia a través de instituciones, controles y la posibilidad de impugnar decisiones públicas.', 'Collega IA e democrazia attraverso istituzioni, controlli e la possibilità di contestare le decisioni pubbliche.'),
    methods: l('Institutional analysis', 'Análise institucional', 'Análisis institucional', 'Analisi istituzionale'),
    links: [{ kind: 'repository', href: 'https://www.linkedin.com/pulse/ai-democracy-beyond-disinformation-eduardo-alencar-ekbjf', label: l('Read on LinkedIn', 'Ler no LinkedIn', 'Leer en LinkedIn', 'Leggi su LinkedIn') }]
  },
  'public-projects-last-mile': {
    kind: 'article', status: 'published', category: 'research',
    summary: l('Shows why public projects fail at delivery and which management routines connect design, decision and execution.', 'Mostra por que projetos públicos falham na entrega e quais rotinas conectam desenho, decisão e execução.', 'Muestra por qué los proyectos públicos fallan en la entrega y qué rutinas conectan diseño, decisión y ejecución.', 'Mostra perché i progetti pubblici falliscono nella consegna e quali routine collegano progettazione, decisione ed esecuzione.'),
    methods: l('Implementation analysis and portfolio management', 'Análise de implementação e gestão de portfólio', 'Análisis de implementación y gestión de cartera', 'Analisi dell’attuazione e gestione del portafoglio'),
    links: [{ kind: 'repository', href: 'https://www.linkedin.com/pulse/public-projects-fail-last-mile-eduardo-alencar-dglhf', label: l('Read on LinkedIn', 'Ler no LinkedIn', 'Leer en LinkedIn', 'Leggi su LinkedIn') }]
  },
  'supremo-autojulgamento-pet16662': {
    kind: 'brief', status: 'published', category: 'policy',
    summary: l('An institutional analysis of the Brazilian Supreme Court’s extraordinary session of 15 September 2026 concerning Petition 16,662.', 'Análise institucional da sessão extraordinária do STF de 15 de setembro de 2026 sobre a PET 16.662.', 'Análisis institucional de la sesión extraordinaria del Supremo Tribunal Federal de Brasil del 15 de septiembre de 2026 sobre la Petición 16.662.', 'Analisi istituzionale della sessione straordinaria della Corte Suprema Federale brasiliana del 15 settembre 2026 sulla Petizione 16.662.'),
    methods: l('Institutional and transcript analysis', 'Análise institucional e de transcrição', 'Análisis institucional y de transcripción', 'Analisi istituzionale e della trascrizione'),
    links: [{ kind: 'download', href: '/downloads/o-supremo-julga-um-dos-seus-2026.pdf', label: l('Download policy brief (PDF, Portuguese)', 'Baixar policy brief (PDF)', 'Descargar policy brief (PDF, portugués)', 'Scarica policy brief (PDF, portoghese)') }]
  },
  'regra-existia-registro-pela-metade': {
    kind: 'brief', status: 'published', category: 'policy',
    summary: l('Examines the Banco Master case through the Brazilian Supreme Court’s precautionary decision, conflict-of-interest law and the Central Bank’s meeting-record rules, and recommends a mandatory, auditable record of substantive contacts between supervisors and supervised institutions.', 'Examina o caso Banco Master a partir da decisão cautelar do STF, da legislação sobre conflito de interesses e das regras de registro de audiências do Banco Central, e recomenda o registro obrigatório e auditável das interações substantivas entre supervisores e instituições supervisionadas.', 'Examina el caso Banco Master a partir de la decisión cautelar del Supremo Tribunal Federal de Brasil, de la legislación sobre conflicto de intereses y de las reglas de registro de audiencias del Banco Central, y recomienda el registro obligatorio y auditable de las interacciones sustantivas entre supervisores e instituciones supervisadas.', 'Esamina il caso Banco Master a partire dalla decisione cautelare della Corte Suprema Federale brasiliana, dalla normativa sul conflitto di interessi e dalle regole di registrazione delle udienze della Banca Centrale, e raccomanda la registrazione obbligatoria e verificabile delle interazioni sostanziali tra supervisori e istituzioni vigilate.'),
    methods: l('Institutional and documentary analysis', 'Análise institucional e documental', 'Análisis institucional y documental', 'Analisi istituzionale e documentale'),
    links: [
      { kind: 'download', href: '/downloads/a-regra-existia-o-registro-foi-feito-pela-metade-2026.pdf', label: l('Download policy brief (PDF, Portuguese)', 'Baixar policy brief (PDF)', 'Descargar policy brief (PDF, portugués)', 'Scarica policy brief (PDF, portoghese)') },
      { kind: 'doi', href: 'https://doi.org/10.5281/zenodo.23307256', label: l('Open DOI', 'Abrir DOI', 'Abrir DOI', 'Apri DOI') }
    ]
  },
  'autenticar-chamada-mp-1396': {
    kind: 'brief', status: 'published', category: 'policy',
    summary: l('Analyses Brazil’s Provisional Measure 1,396/2026 (call authentication, branded caller ID and blocking of mass dialers) against a 10-criterion rubric and proposes three additions for its conversion into law.', 'Analisa a Medida Provisória 1.396/2026 (autenticação de chamadas, exibição de nome e logotipo e bloqueio de chamadas em massa) por uma rubrica de 10 critérios e propõe três acréscimos para a conversão em lei.', 'Analiza la Medida Provisoria 1.396/2026 de Brasil (autenticación de llamadas, exhibición de nombre y logotipo y bloqueo de llamadas masivas) con una rúbrica de 10 criterios y propone tres añadidos para su conversión en ley.', 'Analizza la Misura Provvisoria 1.396/2026 del Brasile (autenticazione delle chiamate, visualizzazione di nome e logo e blocco delle chiamate di massa) con una rubrica di 10 criteri e propone tre aggiunte per la conversione in legge.'),
    methods: l('Legislative rubric and documentary analysis', 'Análise legislativa por rubrica e documental', 'Análisis legislativo por rúbrica y documental', 'Analisi legislativa per rubrica e documentale'),
    links: [
      { kind: 'download', href: '/downloads/autenticar-a-chamada-nao-e-autenticar-quem-chama-2026.pdf', label: l('Download policy brief (PDF, Portuguese)', 'Baixar policy brief (PDF)', 'Descargar policy brief (PDF, portugués)', 'Scarica policy brief (PDF, portoghese)') },
      { kind: 'doi', href: 'https://doi.org/10.5281/zenodo.23404841', label: l('Open DOI', 'Abrir DOI', 'Abrir DOI', 'Apri DOI') }
    ]
  },
  'tres-horizontes-politica-publica': {
    kind: 'brief', status: 'published', category: 'policy',
    summary: l('Analyses the book The Three Horizons Approach (Palgrave, 2026), assesses the method’s usefulness for public policy and identifies gaps in evidence and in application to Brazil. Proposes testing the method in Brazil’s energy transition, with five recommendations naming actor, condition and milestone.', 'Analisa o livro The Three Horizons Approach (Palgrave, 2026), avalia a utilidade do método para a política pública e identifica lacunas de evidência e de aplicação ao Brasil. Propõe testar o método na transição energética, com cinco recomendações com ator, condição e marco.', 'Analiza el libro The Three Horizons Approach (Palgrave, 2026), evalúa la utilidad del método para la política pública e identifica vacíos de evidencia y de aplicación a Brasil. Propone probar el método en la transición energética, con cinco recomendaciones con actor, condición e hito.', 'Analizza il libro The Three Horizons Approach (Palgrave, 2026), valuta l’utilità del metodo per le politiche pubbliche e individua lacune di evidenza e di applicazione al Brasile. Propone di sperimentare il metodo nella transizione energetica, con cinque raccomandazioni con attore, condizione e traguardo.'),
    methods: l('Literature and documentary analysis', 'Análise de literatura e documental', 'Análisis de literatura y documental', 'Analisi della letteratura e documentale'),
    links: [
      { kind: 'download', href: '/downloads/tres-horizontes-politica-publica-2026.pdf', label: l('Download policy brief (PDF, Portuguese)', 'Baixar policy brief (PDF)', 'Descargar policy brief (PDF, portugués)', 'Scarica policy brief (PDF, portoghese)') },
      { kind: 'doi', href: 'https://doi.org/10.5281/zenodo.23735591', label: l('Open DOI', 'Abrir DOI', 'Abrir DOI', 'Apri DOI') }
    ]
  },
  'three-horizons-public-policy': {
    kind: 'brief', status: 'published', category: 'policy',
    summary: l('Analyses the book The Three Horizons Approach (Palgrave, 2026), assesses the method’s usefulness for public policy and identifies gaps in evidence and in application to Brazil. Proposes testing the method in Brazil’s energy transition, with five recommendations naming actor, condition and milestone.', 'Analisa o livro The Three Horizons Approach (Palgrave, 2026), avalia a utilidade do método para a política pública e identifica lacunas de evidência e de aplicação ao Brasil. Propõe testar o método na transição energética, com cinco recomendações com ator, condição e marco.', 'Analiza el libro The Three Horizons Approach (Palgrave, 2026), evalúa la utilidad del método para la política pública e identifica vacíos de evidencia y de aplicación a Brasil. Propone probar el método en la transición energética, con cinco recomendaciones con actor, condición e hito.', 'Analizza il libro The Three Horizons Approach (Palgrave, 2026), valuta l’utilità del metodo per le politiche pubbliche e individua lacune di evidenza e di applicazione al Brasile. Propone di sperimentare il metodo nella transizione energetica, con cinque raccomandazioni con attore, condizione e traguardo.'),
    methods: l('Literature and documentary analysis', 'Análise de literatura e documental', 'Análisis de literatura y documental', 'Analisi della letteratura e documentale'),
    links: [
      { kind: 'download', href: '/downloads/three-horizons-public-policy-brazil-2026.pdf', label: l('Download policy brief (PDF, English)', 'Baixar policy brief (PDF, inglês)', 'Descargar policy brief (PDF, inglés)', 'Scarica policy brief (PDF, inglese)') },
      { kind: 'doi', href: 'https://doi.org/10.5281/zenodo.23735638', label: l('Open DOI', 'Abrir DOI', 'Abrir DOI', 'Apri DOI') }
    ]
  },
  'deepfakes-regra-avancou-verificacao-nao': {
    kind: 'brief', status: 'published', category: 'policy',
    summary: l('Starts from the Technology Radar no. 6 of Brazil’s data protection authority (ANPD) on deepfakes and checks the Brazilian norms it cites against the official texts. Shows that responsibility moved from the author to the provider and that verification of authenticity does not yet support enforcement. Proposes critical success factors, collaborative gap analysis and five recommendations.', 'Parte do Radar Tecnológico nº 6 da ANPD sobre deepfakes e confere as normas brasileiras citadas nos textos oficiais. Mostra que a responsabilidade se deslocou do autor para o provedor e que a verificação de autenticidade ainda não sustenta a aplicação das regras. Propõe fatores críticos de implementação, lacunas colaborativas e cinco recomendações.', 'Parte del Radar Tecnológico n.º 6 de la ANPD sobre deepfakes y contrasta las normas brasileñas citadas con los textos oficiales. Muestra que la responsabilidad pasó del autor al proveedor y que la verificación de autenticidad aún no sustenta la aplicación de las reglas. Propone factores críticos de implementación, brechas colaborativas y cinco recomendaciones.', 'Parte dal Radar Tecnologico n. 6 dell’ANPD sui deepfake e verifica le norme brasiliane citate sui testi ufficiali. Mostra che la responsabilità si è spostata dall’autore al fornitore e che la verifica dell’autenticità non sostiene ancora l’applicazione delle regole. Propone fattori critici di attuazione, lacune collaborative e cinque raccomandazioni.'),
    methods: l('Documentary analysis and verification against official sources', 'Análise documental e verificação em fonte oficial', 'Análisis documental y verificación en fuente oficial', 'Analisi documentale e verifica su fonte ufficiale'),
    links: [
      { kind: 'download', href: '/downloads/deepfakes-regra-avancou-verificacao-nao-2026.pdf', label: l('Download policy brief (PDF, Portuguese)', 'Baixar policy brief (PDF)', 'Descargar policy brief (PDF, portugués)', 'Scarica policy brief (PDF, portoghese)') },
      { kind: 'doi', href: 'https://doi.org/10.5281/zenodo.24434265', label: l('Open DOI', 'Abrir DOI', 'Abrir DOI', 'Apri DOI') }
    ]
  },
  'deepfakes-rules-advanced-verification-not': {
    kind: 'brief', status: 'published', category: 'policy',
    summary: l('Starts from the Technology Radar no. 6 of Brazil’s data protection authority (ANPD) on deepfakes and checks the Brazilian norms it cites against the official texts. Shows that responsibility moved from the author to the provider and that verification of authenticity does not yet support enforcement. Proposes critical success factors, collaborative gap analysis and five recommendations.', 'Parte do Radar Tecnológico nº 6 da ANPD sobre deepfakes e confere as normas brasileiras citadas nos textos oficiais. Mostra que a responsabilidade se deslocou do autor para o provedor e que a verificação de autenticidade ainda não sustenta a aplicação das regras. Propõe fatores críticos de implementação, lacunas colaborativas e cinco recomendações.', 'Parte del Radar Tecnológico n.º 6 de la ANPD sobre deepfakes y contrasta las normas brasileñas citadas con los textos oficiales. Muestra que la responsabilidad pasó del autor al proveedor y que la verificación de autenticidad aún no sustenta la aplicación de las reglas. Propone factores críticos de implementación, brechas colaborativas y cinco recomendaciones.', 'Parte dal Radar Tecnologico n. 6 dell’ANPD sui deepfake e verifica le norme brasiliane citate sui testi ufficiali. Mostra che la responsabilità si è spostata dall’autore al fornitore e che la verifica dell’autenticità non sostiene ancora l’applicazione delle regole. Propone fattori critici di attuazione, lacune collaborative e cinque raccomandazioni.'),
    methods: l('Documentary analysis and verification against official sources', 'Análise documental e verificação em fonte oficial', 'Análisis documental y verificación en fuente oficial', 'Analisi documentale e verifica su fonte ufficiale'),
    links: [
      { kind: 'download', href: '/downloads/deepfakes-rules-advanced-verification-not-2026.pdf', label: l('Download policy brief (PDF, English)', 'Baixar policy brief (PDF, inglês)', 'Descargar policy brief (PDF, inglés)', 'Scarica policy brief (PDF, inglese)') },
      { kind: 'doi', href: 'https://doi.org/10.5281/zenodo.24434267', label: l('Open DOI', 'Abrir DOI', 'Abrir DOI', 'Apri DOI') }
    ]
  },
  'pep-proteger-sem-blindar': {
    kind: 'brief', status: 'published', category: 'policy',
    summary: l('Compares the bill passed by Brazil’s Chamber of Deputies in 2023, the substitute text presented to the Senate on 9 December 2026 and Floor Amendment 2 on banking refusals to politically exposed persons, scoring them on ten weighted criteria, with four recommendations.', 'Compara o texto aprovado pela Câmara em 2023, o substitutivo apresentado ao Senado em 9 de dezembro de 2026 e a Emenda 2 sobre recusas bancárias a pessoas expostas politicamente, com avaliação em 10 critérios e quatro recomendações.', 'Compara el texto aprobado por la Cámara de Diputados de Brasil en 2023, el sustitutivo presentado al Senado el 9 de diciembre de 2026 y la Enmienda 2 sobre rechazos bancarios a personas expuestas políticamente, con evaluación en diez criterios y cuatro recomendaciones.', 'Confronta il testo approvato dalla Camera dei deputati del Brasile nel 2023, il testo sostitutivo presentato al Senato il 9 dicembre 2026 e l’Emendamento 2 sui rifiuti bancari alle persone politicamente esposte, con valutazione su dieci criteri e quattro raccomandazioni.'),
    methods: l('Documentary analysis and weighted-criteria assessment', 'Análise documental e avaliação por critérios ponderados', 'Análisis documental y evaluación por criterios ponderados', 'Analisi documentale e valutazione per criteri ponderati'),
    links: [
      { kind: 'download', href: '/downloads/pep-proteger-sem-blindar-2026.pdf', label: l('Download policy brief (PDF, Portuguese)', 'Baixar policy brief (PDF)', 'Descargar policy brief (PDF, portugués)', 'Scarica policy brief (PDF, portoghese)') },
      { kind: 'doi', href: 'https://doi.org/10.5281/zenodo.25055396', label: l('Open DOI', 'Abrir DOI', 'Abrir DOI', 'Apri DOI') }
    ]
  },
  'quarentena-agencias-reguladoras': {
    kind: 'brief', status: 'published', category: 'policy',
    summary: l('Examines Brazil’s Bill 2896/2022, now on the Senate floor, the cooling-off period for heading regulatory agencies and the movement of civil servants between regulator and regulated sector, scoring three texts on ten weighted criteria, with five recommendations.', 'Analisa o PL 2896/2022, em Plenário no Senado, a quarentena para dirigir agências reguladoras e a circulação de servidores entre o órgão regulador e o setor regulado, com três textos avaliados em 10 critérios e cinco recomendações.', 'Analiza el proyecto de ley 2896/2022 de Brasil, en el pleno del Senado, la cuarentena para dirigir agencias reguladoras y la circulación de funcionarios entre el regulador y el sector regulado, con tres textos evaluados en diez criterios y cinco recomendaciones.', 'Esamina il disegno di legge 2896/2022 del Brasile, in aula al Senato, il periodo di raffreddamento per dirigere le agenzie di regolazione e la circolazione dei funzionari tra regolatore e settore regolato, con tre testi valutati su dieci criteri e cinque raccomandazioni.'),
    methods: l('Documentary analysis and weighted-criteria assessment', 'Análise documental e avaliação por critérios ponderados', 'Análisis documental y evaluación por criterios ponderados', 'Analisi documentale e valutazione per criteri ponderati'),
    links: [
      { kind: 'download', href: '/downloads/quarentena-agencias-reguladoras-2026.pdf', label: l('Download policy brief (PDF, Portuguese)', 'Baixar policy brief (PDF)', 'Descargar policy brief (PDF, portugués)', 'Scarica policy brief (PDF, portoghese)') },
      { kind: 'doi', href: 'https://doi.org/10.5281/zenodo.25059273', label: l('Open DOI', 'Abrir DOI', 'Abrir DOI', 'Apri DOI') }
    ]
  }
};

export const kindLabels: Record<WorkKind, LocalizedText> = {
  article: l('Article', 'Artigo', 'Artículo', 'Articolo'), brief: l('Policy brief', 'Policy brief', 'Policy brief', 'Policy brief'), preprint: l('Preprint', 'Preprint', 'Preprint', 'Preprint'),
  'working-paper': l('Working paper', 'Working paper', 'Working paper', 'Working paper'), thesis: l('Thesis or dissertation', 'Tese ou dissertação', 'Tesis', 'Tesi'),
  presentation: l('Conference presentation', 'Apresentação em congresso', 'Presentación en congreso', 'Presentazione a congresso'), tool: l('Tool and data', 'Ferramenta e dados', 'Herramienta y datos', 'Strumento e dati'),
  system: l('Applied system', 'Sistema aplicado', 'Sistema aplicado', 'Sistema applicato'), profile: l('Professional profile', 'Perfil profissional', 'Perfil profesional', 'Profilo professionale'),
  teaching: l('Teaching evidence', 'Evidência docente', 'Evidencia docente', 'Evidenza didattica')
};
export const statusLabels: Record<WorkStatus, LocalizedText> = {
  published: l('Published', 'Publicado', 'Publicado', 'Pubblicato'), presented: l('Presented', 'Apresentado', 'Presentado', 'Presentato'),
  'under-review': l('Under review', 'Em avaliação', 'En evaluación', 'In valutazione'), 'not-accepted': l('Not accepted', 'Não aceito', 'No aceptado', 'Non accettato'), 'in-preparation': l('In preparation', 'Em preparação', 'En preparación', 'In preparazione'),
  internal: l('Internal operational system', 'Sistema operacional interno', 'Sistema operativo interno', 'Sistema operativo interno'), updating: l('Update in progress', 'Atualização em andamento', 'Actualización en curso', 'Aggiornamento in corso'),
  'summary-pending': l('Public summary in preparation', 'Resumo público em preparação', 'Resumen público en preparación', 'Sintesi pubblica in preparazione')
};
export const categoryLabels: Record<WorkCategory | 'all', LocalizedText> = {
  all: l('All work', 'Todos os trabalhos', 'Todos los trabajos', 'Tutti i lavori'), research: l('Research', 'Pesquisa', 'Investigación', 'Ricerca'),
  policy: l('Policy', 'Políticas públicas', 'Política pública', 'Politiche pubbliche'), tools: l('Tools & data', 'Ferramentas e dados', 'Herramientas y datos', 'Strumenti e dati'),
  profile: l('Profile & teaching', 'Perfil e docência', 'Perfil y docencia', 'Profilo e didattica')
};

type RawItem = (typeof catalogJson.items)[number];
export type WorkItem = RawItem & {
  kind: WorkKind;
  statusCode: WorkStatus;
  category: WorkCategory;
  localizedSummary: LocalizedText;
  localizedMethods: LocalizedText;
  verifiedLinks: VerifiedLink[];
};
export const works: WorkItem[] = catalogJson.items.filter((item) => item.access !== 'interno').map((item) => {
  const copy = editorial[item.slug];
  if (!copy) throw new Error(`Missing localized catalogue copy for ${item.slug}`);
  return { ...item, kind: copy.kind, statusCode: copy.status, category: copy.category, localizedSummary: copy.summary, localizedMethods: copy.methods, verifiedLinks: copy.links ?? [] };
});
export const publicItems = works;
export const workBySlug = (slug: string) => works.find((item) => item.slug === slug);
export const typeLabel = (item: WorkItem, lang: Locale) => kindLabels[item.kind][lang];
export const statusLabel = (item: WorkItem, lang: Locale) => statusLabels[item.statusCode][lang];
