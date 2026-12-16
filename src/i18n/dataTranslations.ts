import type { Locale } from './LanguageContext';
import { TRANSLATIONS } from './translations';
import type { ModeloDetalhe } from '../data/modelosDetalhes';

type NonPtLocale = Exclude<Locale, 'pt'>;

export const MODEL_SHORT_DESC_I18N: Record<NonPtLocale, Record<string, string>> = {
  es: {
    gemini: 'Modelo multimodal de Google con informes públicos de energía y agua.',
    chatgpt: 'Asistente conversacional multimodal de OpenAI con planes gratuito y pago.',
    claude: 'Modelo enfocado en seguridad, gobernanza y revisión de documentos.',
    llama: 'Familia de pesos abiertos ampliamente adoptada en investigación académica.',
    deepseek: 'Modelo de razonamiento abierto enfocado en eficiencia computacional.',
    mistral: 'Modelos europeos eficientes alineados con las directrices del AI Act.',
    perplexity: 'Motor de respuestas con citación directa de fuentes web en tiempo real.',
    grok: 'Modelo conversacional con escasa divulgación de datos ambientales.',
    copilot: 'Asistente corporativo integrado en hojas de cálculo, documentos y análisis.',
    midjourney: 'Generador de imágenes por IA sin divulgación pública de datasets.',
    qwen: 'Línea multilingüe con versiones abiertas enfocadas en código y datos.',
    watsonx: 'Plataforma corporativa con trazabilidad de datos y auditoría.',
    medpalm: 'Modelo especializado en preguntas clínicas y literatura médica.',
    cohere: 'Modelo empresarial enfocado en búsqueda documental y citas precisas.',
    khanmigo: 'Tutor educativo con salvaguardas pedagógicas para estudiantes.',
    bloomberggpt: 'Modelo propietario entrenado con bases financieras y económicas.',
  },
  en: {
    gemini: 'Google multimodal model with public energy and water reports.',
    chatgpt: 'OpenAI multimodal conversational assistant with free and paid tiers.',
    claude: 'Model focused on safety, governance, and long-document review.',
    llama: 'Open-weights family widely adopted in academic research.',
    deepseek: 'Open reasoning model focused on computational efficiency.',
    mistral: 'Efficient European models aligned with EU AI Act guidelines.',
    perplexity: 'Answer engine with direct real-time web source citations.',
    grok: 'Conversational model with limited environmental data disclosure.',
    copilot: 'Enterprise assistant integrated into spreadsheets, docs, and analytics.',
    midjourney: 'AI image generator without public dataset disclosures.',
    qwen: 'Multilingual model family with open weights for code and data.',
    watsonx: 'Enterprise platform featuring data lineage and auditability.',
    medpalm: 'Specialized model for clinical questions and medical literature.',
    cohere: 'Enterprise model focused on document retrieval and citations.',
    khanmigo: 'Educational tutor built with pedagogical safeguards for students.',
    bloomberggpt: 'Proprietary model trained on financial and economic corpora.',
  },
  zh: {
    gemini: '谷歌多模态模型，定期公开能耗与水资源环境报告。',
    chatgpt: 'OpenAI 多模态对话助手，提供免费版与付费订阅方案。',
    claude: '注重安全性、治理规范与长文档审阅能力的大模型。',
    llama: '广泛用于高校与学术研究的开放权重语言模型家族。',
    deepseek: '注重算力效率的开放推理与代码生成大模型。',
    mistral: '契合欧盟 AI 法案准则的高效欧洲大模型系列。',
    perplexity: '支持实时联网并附带来源引用的智能问答引擎。',
    grok: '实时对话模型，但环境与数据集披露程度较低。',
    copilot: '深度集成表格、文档与分析流程的企业级办公助手。',
    midjourney: '未公开训练数据集与环境足迹的专有图像生成 AI。',
    qwen: '面向代码与多语言场景的开放权重模型系列。',
    watsonx: '具备数据溯源与合规审计能力的企业级 AI 平台。',
    medpalm: '专注临床问答与医学文献分析的医疗专用模型。',
    cohere: '专注企业文档检索增强与精准引用的商用模型。',
    khanmigo: '具备启发式教学安全护栏的在线教育辅导助手。',
    bloomberggpt: '基于金融与经济专有数据训练的金融领域大模型。',
  },
};

export const MODEL_LONG_DESC_I18N: Record<NonPtLocale, Record<string, string>> = {
  es: {
    gemini:
      'Gemini es la familia de modelos multimodales desarrollada por Google DeepMind, capaz de procesar texto, audio, imagen, código y video de forma nativa. La empresa publica informes ambientales anuales que detallan el consumo energético por prompt, las emisiones de carbono y las metas de reposición de agua dulce en sus centros de datos.',
    chatgpt:
      'Desarrollado por OpenAI, ChatGPT recibe cerca de 2.500 millones de consultas diarias (ago/2025) y genera alrededor de 8,4 toneladas de CO₂ al año. Entrenado con Common Crawl (250 mil millones de páginas / 468 TB), libros, artículos y GitHub (~13 billones de tokens en GPT-4), enfrenta 51 demandas de derechos de autor (como NYT v. OpenAI). En impacto social, asistió a más de 1 millón de personas con discapacidad visual vía Be My AI en 150 países (90% autónomo), aunque penaliza currículums de personas con discapacidad visual en el 75% de los filtros; el 70% de los estudiantes brasileños de secundaria ya usa IA generativa, mientras el 80% de la Generación Z teme que dificulte el aprendizaje.',
    claude:
      'Familia de modelos de Anthropic construida bajo el enfoque de Constitutional AI, orientada a la seguridad, alineación ética, auditorías de riesgo y análisis de documentos extensos. (Datos ficticios ilustrativos.)',
    llama:
      'Familia de modelos de lenguaje de pesos abiertos publicada por Meta AI, ampliamente utilizada por universidades, laboratorios públicos y desarrolladores para ejecución local e investigación reproducible. (Datos ficticios ilustrativos.)',
    deepseek:
      'Línea de modelos de razonamiento y código de pesos abiertos enfocada en la eficiencia arquitectónica (Mixture-of-Experts), reduciendo significativamente el costo computacional de entrenamiento e inferencia. (Datos ficticios ilustrativos.)',
    mistral:
      'Conjunto de modelos europeos desarrollados por Mistral AI en París, con versiones abiertas y corporativas optimizadas para el cumplimiento del AI Act de la Unión Europea y la soberanía de datos. (Datos ficticios ilustrativos.)',
    perplexity:
      'Motor de búsqueda conversacional que combina modelos de lenguaje con recuperación de información en tiempo real y citación explícita de fuentes web. (Datos ficticios ilustrativos.)',
    grok:
      'Modelo conversacional desarrollado por xAI con integración a datos en tiempo real de la plataforma X. Presenta baja transparencia pública respecto a huella hídrica y conjuntos de entrenamiento. (Datos ficticios ilustrativos.)',
    copilot:
      'Asistente corporativo de Microsoft integrado al ecosistema Microsoft 365, Azure y GitHub, ampliamente adoptado para análisis financiero, hojas de cálculo e ingeniería de software. (Datos ficticios ilustrativos.)',
    midjourney:
      'Plataforma propietaria de generación de imágenes por IA muy utilizada en diseño y artes visuales, sin divulgación oficial de datasets ni informes ambientales. (Datos ficticios ilustrativos.)',
    qwen:
      'Familia multilingüe de modelos de Alibaba Cloud con versiones abiertas orientadas a análisis financiero, matemáticas, traducción y generación de código. (Datos ficticios ilustrativos.)',
    watsonx:
      'Plataforma empresarial de IBM enfocada en gobernanza de datos, explicabilidad, trazabilidad de datasets y aplicaciones auditables en salud e industria. (Datos ficticios ilustrativos.)',
    medpalm:
      'Modelo clínico especializado de Google DeepMind orientado a literatura médica, triaje informativo de salud y evaluación rigurosa en exámenes médicos. (Datos ficticios ilustrativos.)',
    cohere:
      'Modelo corporativo Command R+ de Cohere especializado en generación aumentada por recuperación (RAG), citación precisa de documentos internos e implementación privada. (Datos ficticios ilustrativos.)',
    khanmigo:
      'Tutor educativo desarrollado por Khan Academy con directrices pedagógicas socráticas que guían a los estudiantes paso a paso sin entregar respuestas directas. (Datos ficticios ilustrativos.)',
    bloomberggpt:
      'Modelo propietario de 50 mil millones de parámetros entrenado por Bloomberg sobre décadas de datos financieros propios y noticias del mercado. (Datos ficticios ilustrativos.)',
  },
  en: {
    gemini:
      'Gemini is the multimodal model family developed by Google DeepMind, natively processing text, audio, images, code, and video. Google publishes annual environmental reports detailing per-prompt energy consumption, carbon emissions, and freshwater replenishment targets across its data centers.',
    chatgpt:
      'Developed by OpenAI, ChatGPT processes roughly 2.5 billion daily requests (Aug 2025) and emits an estimated 8.4 tons of CO₂ per year. Trained on Common Crawl (250B pages / 468 TB), books, articles, and GitHub (~13 trillion tokens in GPT-4), it faces 51 copyright lawsuits (including NYT v. OpenAI, with 20M logs ordered in Jan 2026). On social impact, it assisted 1M+ visually impaired users via Be My AI across 150 countries (90% autonomous), yet downgrades resumes of visually impaired applicants in 75% of screenings; 70% of Brazilian high schoolers already use generative AI, while 80% of Gen Z worry it may hinder learning.',
    claude:
      'Anthropic model family built under Constitutional AI principles, prioritizing safety, ethical alignment, risk audits, and long-document analysis. (Illustrative fictional data.)',
    llama:
      'Open-weights language model family published by Meta AI, widely adopted by universities, public labs, and developers for local execution and reproducible research. (Illustrative fictional data.)',
    deepseek:
      'Open-weights reasoning and coding model family built around Mixture-of-Experts architectural efficiency, significantly lowering training and inference compute costs. (Illustrative fictional data.)',
    mistral:
      'European model suite developed by Mistral AI in Paris, offering open and enterprise releases optimized for EU AI Act compliance and data sovereignty. (Illustrative fictional data.)',
    perplexity:
      'Conversational search engine combining language models with real-time web retrieval and explicit source citations. (Illustrative fictional data.)',
    grok:
      'Conversational model developed by xAI with real-time integration into the X platform. Exhibits low public transparency regarding water footprint and training datasets. (Illustrative fictional data.)',
    copilot:
      'Microsoft enterprise assistant integrated across Microsoft 365, Azure, and GitHub, widely used for financial analysis, spreadsheets, and software engineering. (Illustrative fictional data.)',
    midjourney:
      'Proprietary AI image generation platform widely used in design and visual arts, with no official disclosures on training datasets or environmental reports. (Illustrative fictional data.)',
    qwen:
      'Multilingual model family from Alibaba Cloud featuring open variants focused on financial analysis, mathematics, translation, and code generation. (Illustrative fictional data.)',
    watsonx:
      'IBM enterprise platform centered on data governance, explainability, dataset lineage, and auditable deployments in healthcare and industry. (Illustrative fictional data.)',
    medpalm:
      'Specialized clinical model by Google DeepMind aimed at medical literature synthesis, health information triage, and rigorous medical exam benchmarks. (Illustrative fictional data.)',
    cohere:
      'Cohere enterprise Command R+ model specialized in retrieval-augmented generation (RAG), granular internal document citations, and private deployment. (Illustrative fictional data.)',
    khanmigo:
      'Educational tutor built by Khan Academy using Socratic pedagogical guidelines that coach students step by step rather than giving away answers. (Illustrative fictional data.)',
    bloomberggpt:
      'Proprietary 50-billion-parameter model trained by Bloomberg on decades of proprietary financial datasets and market news. (Illustrative fictional data.)',
  },
  zh: {
    gemini:
      'Gemini 是由 Google DeepMind 研发的原生多模态大模型系列，支持文本、音频、图像、代码与视频处理。谷歌每年发布环境报告，详细披露单次提问能耗、碳排放量及数据中心淡水回补目标。',
    chatgpt:
      '由 OpenAI 开发的 ChatGPT 每日处理约 25 亿次请求（2025年8月数据），年碳排放估算约 8.4 吨。其训练语料涵盖 Common Crawl（2500 亿网页 / 468 TB）、书籍、论文与 GitHub（GPT-4 约 13 万亿 token），目前面临 51 起版权诉讼（如《纽约时报》诉 OpenAI 案）。社会影响方面，通过 Be My AI 在 150 个国家帮助了超 100 万视障用户（90% 自主完成），但在简历筛选中存在 75% 的视障歧视风险；70% 的巴西高中生已使用生成式 AI，而 80% 的 Z 世代担心 AI 会削弱学习能力。',
    claude:
      'Anthropic 基于“宪法 AI”理念打造的模型家族，侧重安全性、伦理对齐、风险审计与超长文档分析。（演示用模拟数据）',
    llama:
      'Meta AI 发布的开放权重语言模型家族，被全球高校、公共实验室及开发者广泛用于本地部署与可复现研究。（演示用模拟数据）',
    deepseek:
      '聚焦混合专家 (MoE) 架构效率的开放权重推理与代码模型系列，大幅降低了训练与推理算力成本。（演示用模拟数据）',
    mistral:
      '由位于巴黎的 Mistral AI 开发的欧洲大模型系列，提供开源与企业版本，针对欧盟 AI 法案合规与数据主权进行优化。（演示用模拟数据）',
    perplexity:
      '将大语言模型与实时网页检索结合的对话式搜索引擎，为回答提供明确可追溯的来源引用。（演示用模拟数据）',
    grok:
      'xAI 研发的对话式模型，深度接入 X 平台实时数据，但在水资源消耗与训练数据集方面的公开透明度较低。（演示用模拟数据）',
    copilot:
      '微软集成于 Microsoft 365、Azure 与 GitHub 生态的企业助手，广泛应用于财务分析、表格处理与软件工程。（演示用模拟数据）',
    midjourney:
      '广泛应用于设计与视觉艺术领域的专有 AI 图像生成平台，目前尚未公开训练数据集与环境报告。（演示用模拟数据）',
    qwen:
      '阿里云推出的多语言模型家族，提供面向金融分析、数学推理、翻译及代码生成的开放版本。（演示用模拟数据）',
    watsonx:
      'IBM 企业级 AI 平台，聚焦数据治理、可解释性、数据集溯源以及医疗和工业领域的可审计部署。（演示用模拟数据）',
    medpalm:
      'Google DeepMind 推出的临床医疗专用模型，面向医学文献综合、健康信息分诊及高标准医学执业评测。（演示用模拟数据）',
    cohere:
      'Cohere 面向企业打造的 Command R+ 模型，专精检索增强生成 (RAG)、细粒度内部文档引用与私有化部署。（演示用模拟数据）',
    khanmigo:
      '可汗学院推出的教育辅导 AI，采用苏格拉底式引导策略，循序渐进启发学生思考而非直接给出答案。（演示用模拟数据）',
    bloomberggpt:
      '彭博基于数十年专有金融数据与市场资讯训练的 500 亿参数专有金融大模型。（演示用模拟数据）',
  },
};

export const MODEL_ODS_DESC_I18N: Record<NonPtLocale, Record<string, Record<string, string>>> = {
  es: {
    gemini: {
      '7': 'Contratación de 35 GW en energía renovable y redes eléctricas inteligentes para centros de datos.',
      '13': 'IA para mitigar emisiones y apoyar la adaptación climática (Flood Hub y rutas eficientes en Maps).',
      '6': 'Gestión hídrica responsable y reposición del 78% del agua consumida en 2025 (meta 120% para 2030).',
      '12': 'Economía circular para reducir residuos en vertederos, reutilizar servidores y usar materiales reciclados.',
      '9': 'Infraestructura digital y poder de cómputo para investigaciones científicas y ambientales (Earth Engine).',
      '17': 'Colaboración de Google.org con la ONU en UN Data Commons for the SDGs para monitorear los 17 ODS.',
    },
    chatgpt: {
      '4': 'Democratiza el acceso al conocimiento actuando como tutor personalizado, creando planes de clase y apoyando el aprendizaje de idiomas.',
      '7': 'Apoya el aprendizaje como herramienta de planificación de actividades, apoyo a la investigación y revisión de textos.',
      '10': 'Al ofrecer traducción instantánea en decenas de idiomas y acceso gratuito web, reduce barreras lingüísticas y tecnológicas.',
      '17': 'OpenAI mantiene iniciativas de financiación y colaboración con ONG para desarrollar herramientas de IA de impacto social.',
      '3': 'Apoya a profesionales médicos en la síntesis de literatura científica, triaje inicial y comunicación accesible con pacientes.',
      '8': 'Aumenta la productividad corporativa automatizando tareas repetitivas, escribiendo código y apoyando la capacitación continua.',
      '9': 'Impulsa la investigación científica, acelera el desarrollo de software y promueve la transformación digital.',
      '16': 'Gobiernos y organizaciones sociales usan la IA para resumir leyes complejas, aumentar la transparencia pública y combatir la desinformación.',
    },
    claude: {
      '16': 'Apoyo a la revisión normativa, cumplimiento regulatorio y transparencia institucional en equipos jurídicos.',
      '9': 'Aceleración de ingeniería de software segura y auditoría automatizada de sistemas críticos.',
      '8': 'Automatización responsable de flujos documentales con supervisión humana.',
    },
    llama: {
      '4': 'Democratización de la investigación en IA en universidades y escuelas técnicas mediante pesos abiertos.',
      '9': 'Infraestructura abierta que permite innovación local sin depender de APIs propietarias.',
      '17': 'Ecosistema colaborativo global con benchmarks y auditorías independientes de la comunidad.',
    },
    deepseek: {
      '9': 'Reducción del costo de inferencia y democratización de modelos avanzados de razonamiento.',
      '7': 'Arquitecturas dispersas diseñadas para menor consumo energético por consulta.',
      '4': 'Acceso gratuito a herramientas de matemáticas, lógica y programación para estudiantes.',
    },
    mistral: {
      '16': 'Alineación anticipada con las directrices de transparencia y gobernanza del AI Act europeo.',
      '7': 'Operación prioritaria en matriz eléctrica europea con alta proporción de bajas emisiones.',
      '9': 'Modelos compactos de alta eficiencia para despliegue soberano en empresas y gobiernos.',
    },
    perplexity: {
      '4': 'Facilita la verificación de fuentes en investigaciones escolares y universitarias con citas clicables.',
      '16': 'Fomenta la trazabilidad de la información y combate respuestas sin referencia.',
      '9': 'Conecta búsqueda semántica y síntesis de literatura técnica en tiempo real.',
    },
    grok: {
      '9': 'Inversión en supercomputación e infraestructura de alta densidad para entrenamiento acelerado.',
    },
    copilot: {
      '8': 'Aumento de productividad en rutinas administrativas, financieras y de desarrollo.',
      '7': 'Compromiso corporativo de Microsoft con energía libre de carbono y reposición hídrica para 2030.',
      '9': 'Integración nativa en flujos empresariales e infraestructura de nube corporativa.',
    },
    midjourney: {
      '9': 'Herramienta creativa para prototipado rápido de conceptos visuales y dirección de arte.',
    },
    qwen: {
      '10': 'Amplio soporte multilingüe que reduce barreras de acceso en idiomas menos representados.',
      '9': 'Disponibilidad de variantes abiertas para investigación y aplicaciones industriales.',
      '8': 'Apoyo a la automatización de informes financieros e ingeniería de software.',
    },
    watsonx: {
      '3': 'Apoyo a sistemas hospitalarios con pistas de auditoría y protección de historiales clínicos.',
      '16': 'Herramientas dedicadas de gobernanza, detección de sesgos y cumplimiento regulatorio.',
      '12': 'Optimización de cadenas productivas y gestión eficiente de recursos corporativos.',
    },
    medpalm: {
      '3': 'Apoyo a la síntesis de evidencia clínica y reducción de tiempo en investigación médica.',
      '10': 'Potencial para ampliar el acceso a información médica confiable en regiones remotas.',
      '17': 'Validación en alianza con hospitales, universidades y consejos médicos internacionales.',
    },
    cohere: {
      '16': 'Citas granulares por fragmento documental que aumentan la auditabilidad jurídica.',
      '9': 'Infraestructura empresarial privada con protección reforzada contra fugas de datos.',
      '8': 'Apoyo al análisis contractual y cumplimiento regulatorio a gran escala.',
    },
    khanmigo: {
      '4': 'Tutoría personalizada para estudiantes y apoyo directo en planificación de clases para docentes.',
      '10': 'Programas subsidiados para redes públicas de enseñanza que reducen brechas educativas.',
      '17': 'Alianzas abiertas con secretarías de educación e instituciones sin fines de lucro.',
    },
    bloomberggpt: {
      '8': 'Apoyo al análisis de riesgo de mercado, informes ESG y transparencia financiera corporativa.',
      '9': 'Procesamiento especializado de series históricas y documentos regulatorios financieros.',
    },
  },
  en: {
    gemini: {
      '7': 'Contracting 35 GW of renewable energy and smart grid infrastructure for data centers.',
      '13': 'AI to curb emissions and support climate adaptation (Flood Hub and eco-friendly routing on Maps).',
      '6': 'Responsible water stewardship with 78% freshwater replenishment in 2025 (120% target by 2030).',
      '12': 'Circular economy initiatives reducing landfill waste, reusing servers, and sourcing recycled materials.',
      '9': 'Digital infrastructure and compute supporting scientific and environmental research (Earth Engine).',
      '17': 'Google.org partnership with the UN on UN Data Commons for the SDGs to track all 17 goals.',
    },
    chatgpt: {
      '4': 'Broadens access to knowledge as a personalized tutor, building tailored lesson plans and supporting language learning.',
      '7': 'Assists learners as a study planner, research helper, and writing reviewer.',
      '10': 'Instant translation across dozens of languages and free web access lower linguistic and technological barriers.',
      '17': 'OpenAI funds and collaborates with nonprofits to build AI tools for global social impact.',
      '3': 'Supports medical professionals in literature synthesis, initial information triage, and accessible patient communication.',
      '8': 'Boosts workplace productivity by automating repetitive tasks, writing code, and supporting continuous upskilling.',
      '9': 'Accelerates scientific research, software engineering, and digital transformation across industries.',
      '16': 'Governments and civil society use AI to summarize complex legislation, strengthen transparency, and counter misinformation.',
    },
    claude: {
      '16': 'Supports regulatory review, compliance workflows, and institutional transparency for legal teams.',
      '9': 'Accelerates secure software engineering and automated auditing of critical systems.',
      '8': 'Responsible automation of document workflows with human-in-the-loop oversight.',
    },
    llama: {
      '4': 'Democratizes AI research in universities and technical schools through open weights.',
      '9': 'Open infrastructure enabling local innovation without lock-in to proprietary APIs.',
      '17': 'Collaborative global ecosystem with independent community benchmarks and audits.',
    },
    deepseek: {
      '9': 'Reduces inference costs and widens access to advanced reasoning models.',
      '7': 'Sparse architectures engineered for lower energy consumption per query.',
      '4': 'Free access to mathematics, logic, and programming tools for students.',
    },
    mistral: {
      '16': 'Proactive alignment with EU AI Act transparency and governance requirements.',
      '7': 'Primary operation on low-carbon European power grids.',
      '9': 'Compact, high-efficiency models suited for sovereign enterprise and public deployments.',
    },
    perplexity: {
      '4': 'Simplifies source verification in academic research with clickable inline citations.',
      '16': 'Promotes information traceability and reduces unreferenced answers.',
      '9': 'Connects semantic search with real-time technical literature synthesis.',
    },
    grok: {
      '9': 'Investment in supercomputing and high-density infrastructure for accelerated training.',
    },
    copilot: {
      '8': 'Productivity gains across administrative, financial, and software engineering workflows.',
      '7': 'Microsoft corporate pledge for carbon-free electricity and water positivity by 2030.',
      '9': 'Native integration into enterprise workflows and cloud infrastructure.',
    },
    midjourney: {
      '9': 'Creative tool enabling rapid visual concept prototyping and art direction.',
    },
    qwen: {
      '10': 'Broad multilingual support lowering barriers for underrepresented languages.',
      '9': 'Open-weight releases supporting academic research and industrial applications.',
      '8': 'Assists with financial reporting automation and software engineering.',
    },
    watsonx: {
      '3': 'Supports hospital systems with audit trails and medical record safeguards.',
      '16': 'Dedicated governance tooling for bias detection and regulatory compliance.',
      '12': 'Optimizes supply chains and efficient corporate resource management.',
    },
    medpalm: {
      '3': 'Assists clinical evidence synthesis and reduces medical research turnaround times.',
      '10': 'Potential to expand reliable medical information access in underserved regions.',
      '17': 'Validated alongside hospitals, universities, and international medical boards.',
    },
    cohere: {
      '16': 'Granular passage-level citations enhancing legal and regulatory auditability.',
      '9': 'Private enterprise infrastructure with strong data-leakage protections.',
      '8': 'Supports contract analysis and regulatory compliance at scale.',
    },
    khanmigo: {
      '4': 'Personalized student tutoring and direct lesson-planning support for teachers.',
      '10': 'Subsidized programs for public school networks to narrow educational gaps.',
      '17': 'Open partnerships with school districts and nonprofit organizations.',
    },
    bloomberggpt: {
      '8': 'Supports market risk analysis, ESG reporting, and corporate financial transparency.',
      '9': 'Specialized processing of historical market series and financial filings.',
    },
  },
  zh: {
    gemini: {
      '7': '采购 35 GW 可再生能源并为数据中心建设智能电网基础设施。',
      '13': '利用 AI 减排并支持气候适应（Flood Hub 洪水预警与地图环保路线）。',
      '6': '负责任的水资源管理，2025 年淡水回补率达 78%（2030 年目标 120%）。',
      '12': '推进循环经济，减少填埋废弃物、复用服务器并使用再生材料。',
      '9': '提供数字基础设施与算力，支持科学与环境研究（Earth Engine）。',
      '17': 'Google.org 与联合国合作共建 UN Data Commons，追踪全部 17 项可持续发展目标。',
    },
    chatgpt: {
      '4': '作为个性化学习导师普及知识获取，协助制定课程方案与外语学习。',
      '7': '作为学习规划、科研辅助和文本润色工具，提升用户学习效率。',
      '10': '提供数十种语言即时翻译与免费网页访问，降低弱势群体的语言与技术门槛。',
      '17': 'OpenAI 持续资助并与非营利组织合作，开发面向全球社会影响力的 AI 工具。',
      '3': '辅助医生与医学研究者综合文献、初步分诊信息并改善医患无障碍沟通。',
      '8': '通过自动化重复性工作、辅助编码和持续技能培训提升职场生产力。',
      '9': '加速科学研究、软件开发以及各行业的数字化转型进程。',
      '16': '助力政府与公益机构梳理复杂法规、提升政务透明度并应对虚假信息。',
    },
    claude: {
      '16': '助力法务团队开展法规审查、合规核验与机构透明治理。',
      '9': '加速安全软件工程建设与关键系统的自动化审计。',
      '8': '在人工监督前提下负责任地自动化文档处理流程。',
    },
    llama: {
      '4': '通过开放权重降低高校与职业院校开展 AI 科研的门槛。',
      '9': '开放基础设施助力本地创新，摆脱对专有 API 的单一依赖。',
      '17': '构建全球协作生态，支持社区开展独立基准评测与审计。',
    },
    deepseek: {
      '9': '大幅降低推理算力成本，推动前沿推理模型普惠化。',
      '7': '采用稀疏架构设计，有效降低单次查询的电力消耗。',
      '4': '为学生免费提供数学、逻辑与编程学习辅助工具。',
    },
    mistral: {
      '16': '前瞻性契合欧盟 AI 法案的透明度与治理规范。',
      '7': '优先部署于低碳排放占比高的欧洲电网区域。',
      '9': '提供紧凑高效的模型，支持企业与政府主权化部署。',
    },
    perplexity: {
      '4': '通过可点击来源引用，便利中小学与高校学术研究中的事实核查。',
      '16': '强化信息可追溯性，减少无依据的回答输出。',
      '9': '融合语义检索与实时技术文献综述能力。',
    },
    grok: {
      '9': '投资超级计算与高密度算力集群，加速大模型训练基础设施建设。',
    },
    copilot: {
      '8': '显著提升行政办公、财务分析与软件开发日常工作效率。',
      '7': '依托微软企业承诺，迈向 2030 年零碳电力与水资源正回补目标。',
      '9': '深度融入企业业务流与云端基础设施。',
    },
    midjourney: {
      '9': '面向视觉概念快速原型与艺术指导的创意生成工具。',
    },
    qwen: {
      '10': '广泛的多语言能力降低了小语种用户的使用壁垒。',
      '9': '开源多规格版本以支持学术研究与产业落地。',
      '8': '辅助财务报告自动化与软件开发工程。',
    },
    watsonx: {
      '3': '为医疗系统提供审计追踪与病历隐私保护支持。',
      '16': '内置专用治理、偏见检测与监管合规评估工具。',
      '12': '优化供应链流程与企业资源精细化管理。',
    },
    medpalm: {
      '3': '辅助临床循证医学文献整理，缩短医学研究周期。',
      '10': '有望提升偏远地区获取可靠医学信息的便利性。',
      '17': '联合医院、高校与国际医学委员会开展临床验证。',
    },
    cohere: {
      '16': '提供段落级细粒度文档引用，提升司法与合规可审计性。',
      '9': '面向私有化企业环境的强化防数据泄露基础设施。',
      '8': '支撑大规模合同审阅与合规审查工作流。',
    },
    khanmigo: {
      '4': '为学生提供个性化辅导，并直接协助教师备课。',
      '10': '通过公立学校补贴项目缩小区域教育资源差距。',
      '17': '与教育部门及非营利机构建立开放合作关系。',
    },
    bloomberggpt: {
      '8': '支持市场风险分析、ESG 报告编制与企业财务信息透明化。',
      '9': '专注金融历史序列与监管文件的专业化智能处理。',
    },
  },
};

export const FONTES_I18N: Record<NonPtLocale, Record<string, { titulo?: string; descricao: string }>> = {
  es: {
    'stanford-ai-index-2025': {
      descricao: 'Panorama global de inversiones privadas, costos de entrenamiento y benchmarks de IA.',
    },
    'iea-energy-and-ai': {
      descricao: 'Proyecciones oficiales de demanda eléctrica y consumo de centros de datos hasta 2030.',
    },
    'stanford-fmti': {
      descricao: 'Índice de transparencia de modelos fundacionales que evalúa 100 indicadores públicos.',
    },
    'google-env-report': {
      descricao: 'Informe anual de emisiones, energía limpia y reposición de agua en centros de datos.',
    },
    'fruitpunch-ai-education': {
      descricao: 'Compilación de estadísticas sobre uso de IA generativa por alumnos, padres y docentes.',
    },
    'making-ai-less-thirsty': {
      descricao: 'Estudio académico que estima la huella hídrica en el entrenamiento e inferencia de GPT-3.',
    },
    'eu-ai-act': {
      titulo: 'EU AI Act — Marco Legal',
      descricao: 'Regulación europea sobre clasificación de riesgos y obligaciones de transparencia.',
    },
    'oecd-ai-observatory': {
      descricao: 'Base internacional de políticas públicas, principios éticos e indicadores de IA.',
    },
    'common-crawl-archive': {
      descricao: 'Repositorio abierto con +250 mil millones de páginas usado en el entrenamiento de LLMs.',
    },
    'fao-aquastat': {
      titulo: 'FAO AQUASTAT — Agua Global',
      descricao: 'Estadísticas de la ONU sobre extracción mundial de agua dulce por sector económico.',
    },
    'unesco-ai-education': {
      titulo: 'UNESCO — IA en la Educación',
      descricao: 'Guía global para el uso ético y crítico de la IA generativa en escuelas.',
    },
    'nyt-vs-openai': {
      titulo: 'Derechos de Autor y LLMs',
      descricao: 'Relevamiento de las 51 demandas por derechos de autor contra empresas de IA.',
    },
    'be-my-ai-impact': {
      titulo: 'Be My AI — Accesibilidad',
      descricao: 'Resultados de asistencia autónoma por IA a +1 millón de personas con discapacidad visual.',
    },
    'mmlu-benchmark': {
      descricao: 'Artículo original del test Massive Multitask Language Understanding sobre precisión de IA.',
    },
    'tcu-ia-publica': {
      titulo: 'TCU — Inteligencia Artificial',
      descricao: 'Referencia del Tribunal de Cuentas de Brasil sobre gobernanza y auditoría en IA.',
    },
    'ipcc-ar6-emissions': {
      titulo: 'IPCC AR6 — Emisiones Globales',
      descricao: 'Informe de síntesis climática con la distribución global de emisiones de CO₂ por sector.',
    },
  },
  en: {
    'stanford-ai-index-2025': {
      descricao: 'Global overview of private AI investments, training costs, and model benchmarks.',
    },
    'iea-energy-and-ai': {
      descricao: 'Official projections of data center electricity demand and energy use through 2030.',
    },
    'stanford-fmti': {
      descricao: 'Foundation Model Transparency Index evaluating 100 public disclosure indicators.',
    },
    'google-env-report': {
      descricao: 'Annual report on emissions, clean energy, and data center freshwater replenishment.',
    },
    'fruitpunch-ai-education': {
      descricao: 'Compiled statistics on generative AI adoption by students, parents, and educators.',
    },
    'making-ai-less-thirsty': {
      descricao: 'Academic paper estimating the water footprint of GPT-3 training and inference.',
    },
    'eu-ai-act': {
      titulo: 'EU AI Act — Legal Framework',
      descricao: 'European regulation establishing risk tiers and mandatory AI transparency duties.',
    },
    'oecd-ai-observatory': {
      descricao: 'International database of public AI policies, ethical principles, and metrics.',
    },
    'common-crawl-archive': {
      descricao: 'Open repository of 250B+ web pages widely used to pretrain large language models.',
    },
    'fao-aquastat': {
      titulo: 'FAO AQUASTAT — Global Water',
      descricao: 'UN statistics tracking global freshwater withdrawals across economic sectors.',
    },
    'unesco-ai-education': {
      titulo: 'UNESCO — AI in Education',
      descricao: 'Global guidance for ethical and critical adoption of generative AI in schools.',
    },
    'nyt-vs-openai': {
      titulo: 'Copyright & LLMs',
      descricao: 'Tracker of 51 copyright lawsuits filed against major artificial intelligence firms.',
    },
    'be-my-ai-impact': {
      titulo: 'Be My AI — Accessibility',
      descricao: 'Autonomous AI assistance outcomes for 1M+ blind and low-vision users worldwide.',
    },
    'mmlu-benchmark': {
      descricao: 'Original Massive Multitask Language Understanding benchmark paper for LLM accuracy.',
    },
    'tcu-ia-publica': {
      titulo: 'TCU — Public Sector AI',
      descricao: 'Brazilian Federal Court of Accounts reference on public AI governance and audits.',
    },
    'ipcc-ar6-emissions': {
      titulo: 'IPCC AR6 — Global Emissions',
      descricao: 'Climate synthesis report detailing global CO₂ emissions breakdown by sector.',
    },
  },
  zh: {
    'stanford-ai-index-2025': {
      descricao: '涵盖全球 AI 私人投资、训练成本与性能基准的年度全景报告。',
    },
    'iea-energy-and-ai': {
      descricao: '国际能源署对 2030 年前全球数据中心用电与能耗的官方预测。',
    },
    'stanford-fmti': {
      descricao: '基于 100 项公开指标评估基础大模型透明度的权威指数报告。',
    },
    'google-env-report': {
      descricao: '披露数据中心碳排放、清洁能源与淡水回补进展的年度环境报告。',
    },
    'fruitpunch-ai-education': {
      descricao: '汇总学生、家长与教师使用生成式 AI 的多国教育统计数据。',
    },
    'making-ai-less-thirsty': {
      descricao: '估算 GPT-3 训练与推理阶段淡水消耗足迹的代表性学术论文。',
    },
    'eu-ai-act': {
      titulo: '欧盟 AI 法案 — 法律框架',
      descricao: '确立人工智能风险分级与强制透明度披露义务的欧盟法规。',
    },
    'oecd-ai-observatory': {
      descricao: '汇总各国人工智能公共政策、伦理原则与指标的国际观察数据库。',
    },
    'common-crawl-archive': {
      descricao: '收录超 2500 亿网页、被主流大模型广泛用于预训练的开放语料库。',
    },
    'fao-aquastat': {
      titulo: 'FAO AQUASTAT — 全球水资源',
      descricao: '联合国粮农组织统计的全球各经济部门淡水取用量官方数据。',
    },
    'unesco-ai-education': {
      titulo: '联合国教科文组织 — 教育中的 AI',
      descricao: '指导学校负责任、批判性地应用生成式 AI 的全球政策指南。',
    },
    'nyt-vs-openai': {
      titulo: '版权诉讼与大模型',
      descricao: '持续追踪针对主要人工智能企业的 51 起知识产权与版权诉讼案件。',
    },
    'be-my-ai-impact': {
      titulo: 'Be My AI — 无障碍辅助',
      descricao: '记录 AI 自主视觉辅助服务全球超百万视障人士的应用成效。',
    },
    'mmlu-benchmark': {
      descricao: '评测大语言模型多学科知识准确率的大规模多任务理解基准原论文。',
    },
    'tcu-ia-publica': {
      titulo: 'TCU — 公共部门 AI 治理',
      descricao: '巴西联邦审计法院发布的公共人工智能治理与审计参考门户。',
    },
    'ipcc-ar6-emissions': {
      titulo: 'IPCC AR6 — 全球碳排放',
      descricao: '联合国气候变化综合报告，详述全球各行业二氧化碳排放占比。',
    },
  },
};

export const HUBS_I18N: Record<
  NonPtLocale,
  Record<string, { nome: string; pais: string; nota: string }>
> = {
  es: {
    'Virgínia do Norte (Ashburn)': {
      nome: 'Virginia del Norte (Ashburn)',
      pais: 'Estados Unidos',
      nota: 'Mayor concentración de centros de datos de IA del mundo.',
    },
    'Vale do Silício': {
      nome: 'Silicon Valley',
      pais: 'Estados Unidos',
      nota: 'Alta densidad de clústeres de investigación e inferencia.',
    },
    'Dallas–Fort Worth': {
      nome: 'Dallas–Fort Worth',
      pais: 'Estados Unidos',
      nota: 'Expansión acelerada de megacentros de entrenamiento.',
    },
    'Phoenix / Mesa': {
      nome: 'Phoenix / Mesa',
      pais: 'Estados Unidos',
      nota: 'Región árida con elevada atención al consumo hídrico.',
    },
    'Council Bluffs (Iowa)': {
      nome: 'Council Bluffs (Iowa)',
      pais: 'Estados Unidos',
      nota: 'Polo de entrenamiento de grandes modelos (ej.: GPT / Gemini).',
    },
    'Columbus (Ohio)': {
      nome: 'Columbus (Ohio)',
      pais: 'Estados Unidos',
      nota: 'Fuerte expansión eléctrica regional para nube e IA.',
    },
    'The Dalles (Oregon)': {
      nome: 'The Dalles (Oregón)',
      pais: 'Estados Unidos',
      nota: 'Operación respaldada por matriz hidroeléctrica local.',
    },
    Chicago: {
      nome: 'Chicago',
      pais: 'Estados Unidos',
      nota: 'Hub financiero y corporativo de baja latencia.',
    },
    'Montreal / Toronto': {
      nome: 'Montreal / Toronto',
      pais: 'Canadá',
      nota: 'Alta participación de energía hidroeléctrica renovable.',
    },
    Querétaro: {
      nome: 'Querétaro',
      pais: 'México',
      nota: 'Principal polo de nube en crecimiento en México.',
    },
    Frankfurt: {
      nome: 'Fráncfort',
      pais: 'Alemania',
      nota: 'Mayor hub de interconexión de Europa continental.',
    },
    Londres: {
      nome: 'Londres',
      pais: 'Reino Unido',
      nota: 'Fuerte concentración de investigación en IA en Europa.',
    },
    Dublin: {
      nome: 'Dublín',
      pais: 'Irlanda',
      nota: 'Los centros de datos representan más del 20% de la electricidad nacional.',
    },
    Amsterdã: {
      nome: 'Ámsterdam',
      pais: 'Países Bajos',
      nota: 'Normas estrictas de eficiencia energética y uso del suelo.',
    },
    Paris: {
      nome: 'París',
      pais: 'Francia',
      nota: 'Matriz eléctrica baja en carbono (nuclear + renovable).',
    },
    'Estocolmo / Luleå': {
      nome: 'Estocolmo / Luleå',
      pais: 'Suecia',
      nota: 'El clima frío reduce la demanda de agua para refrigeración.',
    },
    'Madri / Aragão': {
      nome: 'Madrid / Aragón',
      pais: 'España',
      nota: 'Crecimiento rápido impulsado por parques solares.',
    },
    Milão: {
      nome: 'Milán',
      pais: 'Italia',
      nota: 'Polo en expansión en el sur de Europa.',
    },
    'Pequim / Hebei': {
      nome: 'Pekín / Hebei',
      pais: 'China',
      nota: 'Uno de los mayores clústeres de cómputo de IA de Asia.',
    },
    'Xangai / Hangzhou': {
      nome: 'Shanghái / Hangzhou',
      pais: 'China',
      nota: 'Gran concentración de infraestructura para modelos abiertos.',
    },
    Tóquio: {
      nome: 'Tokio',
      pais: 'Japón',
      nota: 'Alta densidad de nube corporativa y supercomputación.',
    },
    Singapura: {
      nome: 'Singapur',
      pais: 'Singapur',
      nota: 'El clima tropical eleva la exigencia energética de refrigeración.',
    },
    Seul: {
      nome: 'Seúl',
      pais: 'Corea del Sur',
      nota: 'Sólido ecosistema de semiconductores y nube.',
    },
    'Mumbai / Hyderabad': {
      nome: 'Bombay / Hyderabad',
      pais: 'India',
      nota: 'Expansión acelerada enfocada en capacidad de inferencia.',
    },
    Johor: {
      nome: 'Johor',
      pais: 'Malasia',
      nota: 'Nuevo corredor de centros de datos de IA en el Sudeste Asiático.',
    },
    Sydney: {
      nome: 'Sídney',
      pais: 'Australia',
      nota: 'Principal polo de Oceanía en transición hacia energía solar.',
    },
    'São Paulo / Campinas': {
      nome: 'São Paulo / Campinas',
      pais: 'Brasil',
      nota: 'Mayor hub de América Latina, favorecido por matriz renovable.',
    },
    Santiago: {
      nome: 'Santiago',
      pais: 'Chile',
      nota: 'Debate activo sobre el uso del agua en regiones semiáridas.',
    },
    'Rio de Janeiro': {
      nome: 'Río de Janeiro',
      pais: 'Brasil',
      nota: 'Operación con alta proporción de energía limpia brasileña.',
    },
    Fortaleza: {
      nome: 'Fortaleza',
      pais: 'Brasil',
      nota: 'Hub estratégico de cables submarinos y energía eólica/solar.',
    },
    Bogotá: {
      nome: 'Bogotá',
      pais: 'Colombia',
      nota: 'Crecimiento de nube corporativa en la región andina.',
    },
    'Buenos Aires': {
      nome: 'Buenos Aires',
      pais: 'Argentina',
      nota: 'Infraestructura regional orientada a servicios digitales.',
    },
  },
  en: {
    'Virgínia do Norte (Ashburn)': {
      nome: 'Northern Virginia (Ashburn)',
      pais: 'United States',
      nota: 'World’s largest concentration of AI data centers.',
    },
    'Vale do Silício': {
      nome: 'Silicon Valley',
      pais: 'United States',
      nota: 'High density of AI research and inference clusters.',
    },
    'Dallas–Fort Worth': {
      nome: 'Dallas–Fort Worth',
      pais: 'United States',
      nota: 'Rapidly expanding mega-campuses for model training.',
    },
    'Phoenix / Mesa': {
      nome: 'Phoenix / Mesa',
      pais: 'United States',
      nota: 'Arid region facing heightened scrutiny over water usage.',
    },
    'Council Bluffs (Iowa)': {
      nome: 'Council Bluffs (Iowa)',
      pais: 'United States',
      nota: 'Key training hub for frontier models (e.g., GPT / Gemini).',
    },
    'Columbus (Ohio)': {
      nome: 'Columbus (Ohio)',
      pais: 'United States',
      nota: 'Major regional grid expansion for cloud and AI workloads.',
    },
    'The Dalles (Oregon)': {
      nome: 'The Dalles (Oregon)',
      pais: 'United States',
      nota: 'Operations supported by local hydroelectric power.',
    },
    Chicago: {
      nome: 'Chicago',
      pais: 'United States',
      nota: 'Low-latency financial and enterprise cloud hub.',
    },
    'Montreal / Toronto': {
      nome: 'Montreal / Toronto',
      pais: 'Canada',
      nota: 'High share of renewable hydroelectric energy.',
    },
    Querétaro: {
      nome: 'Querétaro',
      pais: 'Mexico',
      nota: 'Fastest-growing cloud infrastructure hub in Mexico.',
    },
    Frankfurt: {
      nome: 'Frankfurt',
      pais: 'Germany',
      nota: 'Largest interconnection hub in continental Europe.',
    },
    Londres: {
      nome: 'London',
      pais: 'United Kingdom',
      nota: 'Major European concentration of AI research labs.',
    },
    Dublin: {
      nome: 'Dublin',
      pais: 'Ireland',
      nota: 'Data centers account for over 20% of national electricity.',
    },
    Amsterdã: {
      nome: 'Amsterdam',
      pais: 'Netherlands',
      nota: 'Strict energy efficiency and land-use regulations.',
    },
    Paris: {
      nome: 'Paris',
      pais: 'France',
      nota: 'Low-carbon grid powered by nuclear and renewables.',
    },
    'Estocolmo / Luleå': {
      nome: 'Stockholm / Luleå',
      pais: 'Sweden',
      nota: 'Cold climate reduces water demand for cooling.',
    },
    'Madri / Aragão': {
      nome: 'Madrid / Aragon',
      pais: 'Spain',
      nota: 'Fast growth backed by utility-scale solar farms.',
    },
    Milão: {
      nome: 'Milan',
      pais: 'Italy',
      nota: 'Expanding cloud and AI hub in Southern Europe.',
    },
    'Pequim / Hebei': {
      nome: 'Beijing / Hebei',
      pais: 'China',
      nota: 'One of Asia’s largest AI compute clusters.',
    },
    'Xangai / Hangzhou': {
      nome: 'Shanghai / Hangzhou',
      pais: 'China',
      nota: 'Major concentration of open-weight AI infrastructure.',
    },
    Tóquio: {
      nome: 'Tokyo',
      pais: 'Japan',
      nota: 'High density of enterprise cloud and supercomputing.',
    },
    Singapura: {
      nome: 'Singapore',
      pais: 'Singapore',
      nota: 'Tropical climate increases cooling energy demands.',
    },
    Seul: {
      nome: 'Seoul',
      pais: 'South Korea',
      nota: 'Strong semiconductor and cloud computing ecosystem.',
    },
    'Mumbai / Hyderabad': {
      nome: 'Mumbai / Hyderabad',
      pais: 'India',
      nota: 'Rapidly scaling capacity focused on AI inference.',
    },
    Johor: {
      nome: 'Johor',
      pais: 'Malaysia',
      nota: 'Emerging AI data center corridor in Southeast Asia.',
    },
    Sydney: {
      nome: 'Sydney',
      pais: 'Australia',
      nota: 'Oceania’s leading hub transitioning toward solar power.',
    },
    'São Paulo / Campinas': {
      nome: 'São Paulo / Campinas',
      pais: 'Brazil',
      nota: 'Latin America’s largest hub, backed by renewable grids.',
    },
    Santiago: {
      nome: 'Santiago',
      pais: 'Chile',
      nota: 'Active public debate on water use in semi-arid basins.',
    },
    'Rio de Janeiro': {
      nome: 'Rio de Janeiro',
      pais: 'Brazil',
      nota: 'Powered by a high share of Brazilian clean energy.',
    },
    Fortaleza: {
      nome: 'Fortaleza',
      pais: 'Brazil',
      nota: 'Strategic subsea cable gateway with wind and solar power.',
    },
    Bogotá: {
      nome: 'Bogotá',
      pais: 'Colombia',
      nota: 'Growing enterprise cloud capacity in the Andean region.',
    },
    'Buenos Aires': {
      nome: 'Buenos Aires',
      pais: 'Argentina',
      nota: 'Regional infrastructure serving digital platforms.',
    },
  },
  zh: {
    'Virgínia do Norte (Ashburn)': {
      nome: '北弗吉尼亚 (阿什本)',
      pais: '美国',
      nota: '全球规模最大的 AI 数据中心聚集区。',
    },
    'Vale do Silício': {
      nome: '硅谷',
      pais: '美国',
      nota: '高密度聚集 AI 研发与推理算力集群。',
    },
    'Dallas–Fort Worth': {
      nome: '达拉斯–沃斯堡',
      pais: '美国',
      nota: '超大型 AI 模型训练园区正在加速扩张。',
    },
    'Phoenix / Mesa': {
      nome: '菲尼克斯 / 梅萨',
      pais: '美国',
      nota: '地处干旱地区，数据中心耗水问题备受关注。',
    },
    'Council Bluffs (Iowa)': {
      nome: '康瑟尔布拉夫斯 (爱荷华)',
      pais: '美国',
      nota: '前沿大模型（如 GPT / Gemini）的核心训练基地。',
    },
    'Columbus (Ohio)': {
      nome: '哥伦布 (俄亥俄)',
      pais: '美国',
      nota: '云计算与 AI 驱动区域电网大幅扩容。',
    },
    'The Dalles (Oregon)': {
      nome: '达尔斯 (俄勒冈)',
      pais: '美国',
      nota: '依托当地丰富水电资源运行。',
    },
    Chicago: {
      nome: '芝加哥',
      pais: '美国',
      nota: '低延迟金融与企业级云计算枢纽。',
    },
    'Montreal / Toronto': {
      nome: '蒙特利尔 / 多伦多',
      pais: '加拿大',
      nota: '可再生水电能源占比极高。',
    },
    Querétaro: {
      nome: '克雷塔罗',
      pais: '墨西哥',
      nota: '墨西哥增长最快的云计算基础设施中心。',
    },
    Frankfurt: {
      nome: '法兰克福',
      pais: '德国',
      nota: '欧洲大陆最大的网络互联数据中心枢纽。',
    },
    Londres: {
      nome: '伦敦',
      pais: '英国',
      nota: '欧洲顶尖人工智能研究机构高度聚集。',
    },
    Dublin: {
      nome: '都柏林',
      pais: '爱尔兰',
      nota: '数据中心用电量占全国总电力 20% 以上。',
    },
    Amsterdã: {
      nome: '阿姆斯特丹',
      pais: '荷兰',
      nota: '实行严格的能效标准与土地使用监管。',
    },
    Paris: {
      nome: '巴黎',
      pais: '法国',
      nota: '依托核电与可再生能源的低碳电力结构。',
    },
    'Estocolmo / Luleå': {
      nome: '斯德哥尔摩 / 吕勒奥',
      pais: '瑞典',
      nota: '寒冷气候显著降低数据中心制冷耗水需求。',
    },
    'Madri / Aragão': {
      nome: '马德里 / 阿拉贡',
      pais: '西班牙',
      nota: '依托大型光伏电站实现算力快速增长。',
    },
    Milão: {
      nome: '米兰',
      pais: '意大利',
      nota: '南欧地区持续扩张的云计算与 AI 节点。',
    },
    'Pequim / Hebei': {
      nome: '北京 / 河北',
      pais: '中国',
      nota: '亚洲规模领先的人工智能算力集群之一。',
    },
    'Xangai / Hangzhou': {
      nome: '上海 / 杭州',
      pais: '中国',
      nota: '开源大模型算力基础设施高度集中。',
    },
    Tóquio: {
      nome: '东京',
      pais: '日本',
      nota: '企业级云服务与超级计算高密度中心。',
    },
    Singapura: {
      nome: '新加坡',
      pais: '新加坡',
      nota: '热带气候使数据中心冷却能耗要求更高。',
    },
    Seul: {
      nome: '首尔',
      pais: '韩国',
      nota: '拥有强大的半导体与云计算产业生态。',
    },
    'Mumbai / Hyderabad': {
      nome: '孟买 / 海得拉巴',
      pais: '印度',
      nota: '聚焦 AI 推理算力容量加速扩容。',
    },
    Johor: {
      nome: '柔佛',
      pais: '马来西亚',
      nota: '东南亚新兴的 AI 数据中心走廊。',
    },
    Sydney: {
      nome: '悉尼',
      pais: '澳大利亚',
      nota: '大洋洲核心枢纽，正向太阳能供电转型。',
    },
    'São Paulo / Campinas': {
      nome: '圣保罗 / 坎皮纳斯',
      pais: '巴西',
      nota: '拉丁美洲最大枢纽，受益于高比例可再生电网。',
    },
    Santiago: {
      nome: '圣地亚哥',
      pais: '智利',
      nota: '半干旱地区数据中心水资源使用引发积极讨论。',
    },
    'Rio de Janeiro': {
      nome: '里约热内卢',
      pais: '巴西',
      nota: '高比例采用巴西清洁能源供电运营。',
    },
    Fortaleza: {
      nome: '福塔莱萨',
      pais: '巴西',
      nota: '战略性海底光缆登陆点，兼具风电与光伏优势。',
    },
    Bogotá: {
      nome: '波哥大',
      pais: '哥伦比亚',
      nota: '安第斯地区持续成长的企业云节点。',
    },
    'Buenos Aires': {
      nome: '布宜诺斯艾利斯',
      pais: '阿根廷',
      nota: '服务南美数字平台的区域级基础设施。',
    },
  },
};

export function localizeKpiValue(raw: string, locale: Locale): string {
  if (locale === 'pt') return raw;
  if (locale === 'es') {
    return raw
      .replace(/bilhões/g, 'mil millones')
      .replace(/bilhão/g, 'mil millones')
      .replace(/milhões/g, 'millones');
  }
  if (locale === 'en') {
    return raw
      .replace(/,/g, '.')
      .replace(/bilhões/g, 'billion')
      .replace(/bilhão/g, 'billion')
      .replace(/milhões/g, 'million');
  }
  // zh
  if (raw.includes('bilhões') || raw.includes('bilhão')) {
    const match = raw.match(/(R\$\s*)?~?([0-9.,]+)/);
    if (match) {
      const prefix = match[1] ? 'R$ ~' : '约 ';
      const num = Number.parseFloat(match[2].replace(',', '.'));
      if (Number.isFinite(num)) {
        const yi = Math.round(num * 10 * 10) / 10;
        return `${prefix}${yi} 亿`;
      }
    }
  }
  if (raw.includes('milhões')) {
    const match = raw.match(/~?([0-9.,]+)/);
    if (match) {
      const num = Number.parseFloat(match[1].replace(',', '.'));
      if (Number.isFinite(num)) {
        if (num >= 100) {
          const yi = Math.round((num / 100) * 10) / 10;
          return `约 ${yi} 亿`;
        }
        return `约 ${num} 百万`;
      }
    }
  }
  return raw;
}

export function localizeChartLabel(label: string, locale: Locale): string {
  if (locale === 'pt') return label;
  const map = TRANSLATIONS[locale].modeloAberto.chartLabels;
  if (map[label]) return map[label];
  if (label.startsWith('Consumo ')) {
    const prefix = map['Consumo '] ?? 'Consumo ';
    return `${prefix}${label.slice('Consumo '.length)}`;
  }
  return label;
}

function localizeAnswer(ans: string, locale: Locale): string {
  const m = TRANSLATIONS[locale].modeloAberto;
  if (ans === 'Sim') return m.yes;
  if (ans === 'Não') return m.no;
  return ans;
}

function localizeYears(anos: string, locale: Locale): string {
  const m = TRANSLATIONS[locale].modeloAberto;
  if (anos === 'Não declarado') return m.notDeclared;
  if (anos === 'Parcial') return m.partial;
  if (anos === 'Parcial (MMLU)') return m.partialMmlu;
  if (anos === 'Alucinação não declarada') return m.hallucinationNotDeclared;
  return anos;
}

function localizeMetricTitle(title: string, locale: Locale): string {
  if (locale === 'pt') return title;
  return TRANSLATIONS[locale].modeloAberto.chartTitles[title] ?? title;
}

export function localizeModeloDetalhe(base: ModeloDetalhe, locale: Locale): ModeloDetalhe {
  if (locale === 'pt') return base;

  const t = TRANSLATIONS[locale];
  const m = t.modeloAberto;
  const nonPt = locale as NonPtLocale;

  const mapSlices = (slices: ModeloDetalhe['ambiental']['donuts'][0]['slices']) =>
    slices.map((s) => ({
      ...s,
      label: localizeChartLabel(s.label, locale),
    }));

  const mapCategoryBars = (bars: ModeloDetalhe['recursos']['bar1']['bars']) =>
    bars.map((b) => ({
      ...b,
      label: localizeChartLabel(b.label, locale),
    }));

  const mapQA = <T extends ModeloDetalhe['acesso']['qa']>(qa: T): T =>
    qa.map((item) => ({
      ...item,
      q: m.qaQuestions[item.q] ?? item.q,
      a: localizeAnswer(item.a, locale),
    })) as T;

  const odsDescMap = MODEL_ODS_DESC_I18N[nonPt][base.id] ?? {};

  return {
    ...base,
    setor: t.modelos.sectors[base.setor as keyof typeof t.modelos.sectors] ?? base.setor,
    pais: m.countries[base.pais] ?? base.pais,
    descricaoLonga: MODEL_LONG_DESC_I18N[nonPt][base.id] ?? base.descricaoLonga,
    kpis: base.kpis.map((kpi) => ({
      legenda: m.kpiLegends[kpi.legenda] ?? kpi.legenda,
      numero: localizeKpiValue(kpi.numero, locale),
    })) as ModeloDetalhe['kpis'],
    transparenciaTexto: t.modelos.transparencyBanner[base.transparencia],
    criterios: base.criterios.map((row) => ({
      criterio: m.metricTopics[row.criterio] ?? row.criterio,
      declarado: localizeAnswer(row.declarado, locale),
      anos: localizeYears(row.anos, locale),
    })),
    ambiental: {
      promptCharts: base.ambiental.promptCharts.map((ch) => ({
        ...ch,
        title: localizeMetricTitle(ch.title, locale),
      })) as ModeloDetalhe['ambiental']['promptCharts'],
      donuts: base.ambiental.donuts.map((d) => ({
        title: localizeMetricTitle(d.title, locale),
        slices: mapSlices(d.slices),
      })) as ModeloDetalhe['ambiental']['donuts'],
    },
    acesso: {
      qa: mapQA(base.acesso.qa),
    },
    recursos: {
      donut1: {
        title: localizeMetricTitle(base.recursos.donut1.title, locale),
        slices: mapSlices(base.recursos.donut1.slices),
      },
      bar1: {
        ...base.recursos.bar1,
        title: localizeMetricTitle(base.recursos.bar1.title, locale),
        bars: mapCategoryBars(base.recursos.bar1.bars),
      },
      bar2: {
        ...base.recursos.bar2,
        title: localizeMetricTitle(base.recursos.bar2.title, locale),
        bars: mapCategoryBars(base.recursos.bar2.bars),
      },
      donut2: {
        title: localizeMetricTitle(base.recursos.donut2.title, locale),
        slices: mapSlices(base.recursos.donut2.slices),
      },
    },
    dados: {
      qa: mapQA(base.dados.qa),
    },
    resultados: {
      bar1: {
        ...base.resultados.bar1,
        title: localizeMetricTitle(base.resultados.bar1.title, locale),
        bars: mapCategoryBars(base.resultados.bar1.bars),
      },
      bar2: {
        ...base.resultados.bar2,
        title: localizeMetricTitle(base.resultados.bar2.title, locale),
        bars: mapCategoryBars(base.resultados.bar2.bars),
      },
      donut1: {
        title: localizeMetricTitle(base.resultados.donut1.title, locale),
        slices: mapSlices(base.resultados.donut1.slices),
      },
      donut2: {
        title: localizeMetricTitle(base.resultados.donut2.title, locale),
        slices: mapSlices(base.resultados.donut2.slices),
      },
    },
    desenvolvimento: {
      qa: mapQA(base.desenvolvimento.qa),
    },
    ods: {
      chips: base.ods.chips.map((c) => m.odsChipsMap[c] ?? c),
      items: base.ods.items.map((ods) => {
        const isOds7Education = ods.num === '7' && ods.tag === 'EDUCAÇÃO';
        const cat = m.odsCatalog[ods.num];
        return {
          ...ods,
          tag: isOds7Education ? m.ods7EducationTag : (cat?.tag ?? ods.tag),
          title: isOds7Education ? m.ods7EducationTitle : (cat?.title ?? ods.title),
          desc: odsDescMap[ods.num] ?? ods.desc,
        };
      }),
    },
  };
}
