export interface ArticleItem {
  slug: string;
  title: string;
  author: string;
  role?: string;
  category?: string;
  date?: string;
  readTime?: string;
  excerpt?: string;
  content: string[];
  footnotes?: string[];
  image?: string; // e.g. "/images/article-1.jpg"
};

export type OpinionItem = {
  slug: string;
  title: string;
  author: string;
  role: string;
  date: string;
  excerpt: string;
  content: string[];
};

export type InterviewItem = {
  slug: string;
  title: string;
  guest: string;
  guestRole: string;
  date: string;
  summary: string;
  fileUrl: string;
  fileName: string;
  highlights: { question: string; answer: string }[];
};

export const articles: ArticleItem[] = [
  {
    slug: "future-of-independent-publishing",
    title: "The Future of International Law",
    author: "Editorial Desk",
    role: "The Hague Newsroom",
    date: "November 2026",
    readTime: "5 min read",
    category: "International Law",
    excerpt:
      "How the world now operates on a global room-mate agreement, and how independent publications are shaping the discourse.",
    content: [
      "Across the media landscape, readers are growing fatigued by endless algorithmic feeds and shallow, fast-twitch commentary. In their place, a new generation of independent publications is proving that depth, clarity, and deliberate design still command genuine loyalty.",
      "Rather than chasing millions of fleeting clicks, modern editorial houses focus on high-signal storytelling—pairing rigorous reporting with downloadable editions that readers can annotate, archive, and revisit.",
      "At Frontiers, we believe the medium shapes the message. When an article is presented with breathing room, clear typography, and zero visual clutter, readers engage with ideas rather than just headlines.",
    ],
  },
  {
    slug: "contracting-for-accountability-data-processing-agreements",
    title:
      "Contracting for Accountability: Data Processing Agreements Under the Nigeria Data Protection Act 2023 and Article 28 of the EU GDPR",
    author: "Michael Arinze",
    role: "Contributor",
    category: "Data Privacy & Law",
    date: "November 2026",
    readTime: "10 min read",
    image: "/images/article-1.jpg",
    excerpt:
      "An examination of Data Processing Agreements under the Nigeria Data Protection Act 2023 and GAID 2025, exploring mandatory clauses, consequences of non-execution, and dual-compliant drafting alongside Article 28 of the EU GDPR.",
    content: [
      "1. Introduction",
      "In the modern digital economy, personal data has become a critical commercial asset. Organisations routinely rely on third parties to process personal data, increasing exposure to unlawful processing, data breaches, and regulatory sanctions when roles and safeguards are unclear. The Nigeria Data Protection Act, 2023 (NDP Act), addresses this risk by embedding transparency and accountability at the core of data governance. [1]",
      "Central to this framework is the Data Processing Agreement (DPA), a binding instrument that governs the relationship between data controllers and data processors and translates statutory obligations into enforceable contractual duties. Far from a mere formality, the DPA is the foundation of a lawful data processing relationship between a data Controller and a data Processor. In mandating transparency in technical measures and risk assessments, DPAs ensure that data processing is free from prejudice and exploitation. DPAs also serve as a demonstrable commitment to the duty of care, ensuring that personal data is handled professionally to prevent avoidable harm to data subjects.",
      "In light of the foregoing, this article critically examines DPAs under the NDP Act 2023, analysing their legal foundation, mandatory contents, practical importance, and the risks arising from non-execution, while highlighting best practices for effective implementation as a tool for trust-based data governance. It also compares the Nigerian framework with Article 28 of the EU GDPR, given that Nigerian processors increasingly serve EU controllers and may fall within the GDPR's territorial scope.",

      "2. Legal Foundation of Data Processing Agreements in Nigeria",
      "Under the Nigeria Data Protection Act (NDP Act) 2023, [2] a DPA is a legally binding contract that defines the rules for the sharing, processing, and security of personal data between a data controller and a data processor. This definition under the NDP Act is further reinforced by the NDP Act General Application and Implementation Directive (GAID). [3] The GAID sets out the clauses that must be included in a DPA [4] and makes the data controller or data processor accountable for the actions or inactions of any third party it engages. [5] These requirements operate alongside the accountability and security obligations of the data controller under the NDP Act, [6] and they help position the DPA as the mechanism for implementing these statutory duties.",
      "The primary essence of a DPA is to ensure compliance with the Nigeria Data Protection Act and the GAID 2025, which mandate that a data controller or data processor enter into a written agreement when engaging a third-party processor for data processing activities. [7] To emphasise the importance of data processing agreements, it must be noted that, in the event of a breach of data privacy rights and the law, specific sanctions are provided under the NDP Act 2023. [8]",

      "3. Mandatory Contents of a DPA under the GAID 2025",
      "3.1 Identification and Recitals",
      "In compliance with these mandatory requirements, every valid DPA must begin with a clear identification of the parties involved. This section should set out the full legal names, registered addresses, and any relevant corporate identifiers of both the Data Controller and the Data Processor. [9, 10] It should also provide contextual recitals that explain the relationship between the parties, including references to any underlying commercial agreements, such as a Service Level Agreement, Master Services Agreement, or Principal Agreement, under which data processing activities are to be carried out. [11]",
      "3.2 Processing Purpose, Scope, and Lawful Basis",
      "Article 34 of GAID requires a DPA to contain a detailed statement of the purpose for which the Processor will handle personal data. [12] The agreement must specify the processing operations to be performed, the categories of data subjects whose data will be processed, and the types of personal data involved, including whether any of the information constitutes sensitive or special-category data. Additionally, the lawful basis for processing must be expressly stated.",
      "3.3 Technical and Organisational Measures",
      "GAID 2025 requires the implementation of appropriate technical and organisational measures to ensure the security, integrity, and confidentiality of personal data. [13] Where such measures are highly technical or scientific, GAID mandates that they be clearly described in a schedule to the DPA. These measures typically include access controls, authentication protocols, encryption of data in transit and at rest, pseudonymisation where appropriate, secure data storage and transfer, threat detection and response systems, and confidentiality obligations for employees and subcontractors.",
      "3.4 Data Protection Impact Assessments and Risk Provisions (DPIA)",
      "The GAID [14] mandates that DPAs must include \"the outcome of a DPIA where relevant.\" The inclusion of DPIA outcomes in DPAs serves several critical functions, including risk identification and mitigation by identifying potential risks to data subjects' rights and freedoms, and accountability, because it creates a documented trail of how risks were assessed and addressed.",
      "Also, the GAID [15] requires DPAs to address \"potential risks\" associated with data processing. This provision requires parties to identify specific risks to data confidentiality, integrity, and availability; assess the likelihood and severity of risks to data subjects; document mitigation strategies; establish monitoring and review mechanisms; and define responsibilities for risk management.",
      "3.5 Accountability and Compliance Clauses",
      "Article 34(3) of the GAID establishes a critical accountability principle: \"A party to any DPA other than an individual data subject shall take reasonable measures to ensure that the other party is compliant under the NDP Act, accountable to the Commission or, in the case of a foreign party, to a competent regulatory authority outside Nigeria.\"",
      "This provision creates mutual accountability obligations that go beyond traditional contractual due diligence. It implies that data controllers must verify that data processors are registered with the NDPC as data controllers or processors of major importance (where applicable), have a designated certified DPO, conduct regular compliance audits, file Compliance Audit Returns (CAR) with the Commission and maintain appropriate technical and organisational measures.",
      "The provision further establishes that \"every data controller or data processor shall be accountable for the actions or inactions of third parties it engages or permits to carry out data processing.\" This creates a chain of accountability that extends throughout the data processing ecosystem, ensuring that data controllers cannot outsource their compliance responsibilities.",
      "3.6 Operational and Legal Safeguards",
      "DPAs must establish clear operational rules governing the daily handling of personal data. Among these are the procedures for reporting personal data breaches, which must be communicated to the Controller without undue delay. [16] Additionally, the DPA should address issues relating to business continuity, disaster recovery, confidentiality undertakings, and the legal allocation of liability in the event of non-compliance, regulatory sanctions, or damages arising from data breaches. [17]",

      "4. Legal and Compliance Consequences of Non-Execution",
      "The failure to execute a valid Data Processing Agreement (DPA) is not a mere procedural error; it goes to the legality of data processing itself under the Nigeria Data Protection Act, 2023 (NDP Act). The consequences of non-execution are both regulatory and commercial, with far-reaching implications for data controllers and processors alike. They include:",
      "4.1 Administrative Sanctions",
      "The NDP Act [18] empowers the Nigeria Data Protection Commission (NDPC) to impose administrative sanctions for violations of the Act, including failures to comply with lawful processing and accountability obligations in the event of a data breach or non-compliance with the law. These sanctions may include administrative fines, compliance orders and corrective measures.",
      "Importantly, the absence of a DPA significantly weakens an organisation's ability to demonstrate compliance during regulatory investigations or audits. In such circumstances, regulators are more likely to infer negligence or systemic non-compliance.",
      "4.2 Civil Liability",
      "Beyond regulatory penalties, failure to execute a DPA increases exposure to civil liability. Where a processor mishandles personal data, affected data subjects may seek compensation for material or non-material damage, particularly when the controller failed to implement appropriate contractual safeguards.",
      "4.3 Reputational Exposure",
      "Reputational damage is also a major risk. In today's digital economy, where trust matters, organisations with poor data governance can lose customer confidence, investor trust, and valuable business relationships. This risk becomes even greater when the absence of a Data Processing Agreement is exposed during a dispute or investigation. If the Nigerian Data Protection Commission publicly sanctions such an organisation, the negative attention can quickly damage its reputation and credibility beyond the immediate legal issue.",

      "5. Comparative Analysis: The NDP Act/GAID Framework and Article 28 GDPR",
      "5.1 Legal Basis and Form",
      "Article 28(3) of the GDPR requires processing by a processor to be governed by a contract or other legal act that is binding on the processor. The instrument must set out the subject matter and duration of the processing, its nature and purpose, the type of personal data involved, the categories of data subjects concerned, and the controller's obligations and rights. This makes the DPA more than evidence of a commercial relationship; it is the legal mechanism through which the controller's instructions and the processor's responsibilities are defined. [19]",
      "The Nigerian position is similar in its insistence that the relationship be documented, but its emphasis is expressed through section 29(2) of the NDP Act and Article 34 of the GAID. As discussed above, those provisions position the DPA as the instrument for allocating responsibility, recording the scope and lawful basis of processing, and documenting the safeguards agreed by the parties. The GDPR formulation is more explicit about the minimum architecture of the contract, while the NDP Act and GAID place stronger emphasis on accountability, risk and regulatory compliance. In practice, a well-drafted Nigerian DPA should therefore contain both the foundational particulars required by Article 28(3) and the wider accountability information contemplated by Article 34 of the GAID.",
      "5.2 Mandatory Terms",
      "Article 28(3)(a)-(h) sets out a detailed operational checklist for the processor. The processor must act only on the controller's documented instructions, including instructions concerning transfers of personal data to a third country or an international organisation. It must ensure that persons authorised to process the data are bound by confidentiality, implement the security measures required by Article 32, and observe the conditions governing the engagement of sub-processors. It must also assist the controller in responding to data subject rights requests and in complying with Articles 32 to 36, including obligations relating to security, breach notification, data protection impact assessments and prior consultation. At the end of the services, the processor must delete or return the personal data, unless retention is required by law. [20]",
      "The processor must further make available all information necessary to demonstrate compliance and allow for, and contribute to, audits and inspections conducted by the controller or another auditor mandated by the controller. It must also inform the controller immediately if, in its opinion, an instruction infringes the GDPR or other applicable data protection law. These requirements make the GDPR particularly specific about day-to-day instruction management, evidence of compliance and audit cooperation. By contrast, the GAID's list in Article 34(2), as examined earlier in this article, is more granular in other respects: it addresses identification and recitals, the lawful basis, DPIA outcomes, potential risks, business continuity and liability allocation. The GAID is therefore in some respects more prescriptive, while the GDPR is more operationally specific about how the processor is to follow instructions and remain demonstrably accountable.",
      "5.3 Sub-processing and the Chain of Accountability",
      "Article 28(2) provides that a processor may not engage another processor without the controller's prior specific or general written authorisation. Where authorisation is general, the processor must inform the controller of intended changes concerning the addition or replacement of sub-processors, thereby giving the controller an opportunity to object. Article 28(4) then requires the same data protection obligations to be imposed on the sub-processor. The initial processor remains fully liable to the controller for the performance of the sub-processor's obligations. [21]",
      "This structure creates a contractual chain of accountability rather than permitting responsibility to disappear at the first outsourcing point. EDPB Opinion 22/2024 emphasises that controllers should have information on the identity of all processors and sub-processors in the chain, while ultimate responsibility for ensuring that the processing complies with data protection law remains with the controller. This is consistent with Article 34(3) of the GAID, under which a party is accountable for the acts or inactions of third parties it engages. Nigerian DPAs should accordingly require a current sub-processor register, advance notice of changes, equivalent contractual safeguards at each level, and sufficient oversight to allow the controller to assess whether the chain remains lawful and proportionate. [22]",
      "5.4 Quality of Drafting",
      "The quality of a DPA depends on whether it explains how compliance will operate in the particular relationship. EDPB Guidelines 07/2020 warn that a DPA should not merely restate Article 28. It should state concretely how the requirements will be met, including the specific technical and organisational measures to be applied, the process for handling instructions, the scope of audit rights and the terms governing transfers to third countries. The parties should identify the information, records and procedures that will evidence compliance rather than relying on general promises to comply with applicable law. [23]",
      "This is important even where the processor is a large technology provider and the controller has limited bargaining power. A lack of negotiating leverage does not relieve the controller of responsibility for choosing an appropriate processor or demonstrating compliance. Standard contractual clauses may be used under Article 28(7)-(8), but they should be adapted to the processing activity and supplemented where necessary. The same principle supports the recommendation made in this article that DPAs should be treated as living governance instruments rather than static templates: they should be reviewed when processing activities, security risks, sub-processors, applicable law or transfer arrangements change. [24]",
      "5.5 Implications for Nigerian Businesses",
      "The comparative analysis has direct consequences for Nigerian businesses that provide technology, outsourcing, cloud, fintech or other data-enabled services to EU clients. Under Article 3(2) of the GDPR and the EDPB Guidelines 3/2018, a non-EU processor whose processing is connected with offering goods or services to, or monitoring the behaviour of, individuals in the EU may fall within the GDPR for that processing. A Nigerian vendor serving an EU controller may therefore need a single DPA that satisfies both the NDP Act and GAID and the requirements of Article 28. The question is not simply whether the vendor is established in Nigeria, but whether the processing relationship has the required connection with individuals or activities in the EU. [25]",
      "The practical response is dual-compliant drafting. The core DPA should include the GAID Article 34 terms on identification, lawful basis, DPIA outcomes, risks, continuity and liability, together with the Article 28(3) requirements on documented instructions, confidentiality, Article 32 security, data subject assistance, breach and DPIA support, deletion or return, information disclosure and audits. It should also contain a maintained sub-processor register, meaningful audit and inspection rights, an objection process for changes in sub-processors, and appropriate clauses for third-country transfers. This approach avoids maintaining separate and potentially inconsistent instruments, while giving Nigerian vendors a clearer basis for demonstrating compliance to both Nigerian and EU controllers.",

      "6. Conclusion",
      "The NDP Act 2023 represents a decisive shift towards accountability-driven data governance in Nigeria, with the Data Processing Agreement (DPA) positioned as its central compliance mechanism. DPAs are not optional contractual instruments but legal necessities that determine the lawfulness of data processing relationships.",
      "As reinforced by the GAID 2025, DPAs operationalise statutory obligations, allocate responsibility across the data processing chain, and mitigate regulatory, civil, and reputational risks. Failure to execute a compliant DPA exposes organisations that process personal data to sanctions, liability, and weakened regulatory defence. Beyond compliance, DPAs foster a culture of trust, risk awareness, and institutional accountability.",
      "It is therefore recommended that, to mitigate these risks and ensure compliance with the NDP Act and GAID, organisations must not only execute DPAs but approach them as living governance instruments rather than static contractual obligations. Conducting robust vendor due diligence using standardised, regulator-aligned templates; scheduling periodic audits and reviews; keeping DPAs updated; and training key personnel, among others, are best practices essential for drafting and implementing Data Processing Agreements. For organisations involved in cross-border processing, these practices should also include aligning the DPA with Article 28 of the GDPR, so that the agreement can support lawful and accountable relationships with EU controllers and reduce avoidable gaps between the Nigerian and EU regimes.",
    ],
    footnotes: [
      "Nigeria Data Protection Act, 2023, Section 24 on Principles of Personal Data Processing.",
      "Nigeria Data Protection Act, 2023, Section 29(2).",
      "General Application and Implementation Directive (GAID) 2025, Article 34(1).",
      "Ibid., Article 34(2).",
      "Ibid., Article 34(3).",
      "NDP Act, Sections 29 and 39.",
      "NDP Act, Section 29(2).",
      "NDP Act, Sections 48 and 49.",
      "Ibid., Article 34(2)(b & c).",
      "Such as the registered name of the DC/DP and the Incorporation number.",
      "General Application and Implementation Directive, Article 34(2)(d).",
      "General Application and Implementation Directive, Article 34(2)(e).",
      "GAID, Article 35 and NDP Act, Section 39.",
      "Article 34(2)(k), GAID.",
      "Article 34(2)(l), GAID.",
      "Section 40(2) of the NDP Act provides that a data controller shall, within 72 hours of becoming aware of a breach which is likely to result in a risk to the rights and freedoms of individuals, notify the Commission of the breach and, where feasible, describe the nature of the personal data breach including the categories and approximate numbers of data subjects and personal data records concerned. The Data Controller also has the duty to immediately notify affected data subjects after becoming aware of the breach in order to ensure that data subjects are not unlawfully targeted as a result of the breach.",
      "GAID, Article 34(2)(o-t).",
      "NDP Act, Sections 48 and 49.",
      "Regulation (EU) 2016/679, Art 28(3).",
      "Regulation (EU) 2016/679, Art 28(3)(a)-(h).",
      "Regulation (EU) 2016/679, Art 28(2) and (4).",
      "EDPB Opinion 22/2024 on certain obligations following from the reliance on processor(s) and sub-processor(s), adopted 7 October 2024.",
      "EDPB Guidelines 07/2020 on the concepts of controller and processor in the GDPR, version 2.1 (adopted 7 July 2021).",
      "Regulation (EU) 2016/679, Art 28(7)-(8); EDPB Guidelines 07/2020, version 2.1 (adopted 7 July 2021).",
      "Regulation (EU) 2016/679, Art 3(2); EDPB Guidelines 3/2018 on the territorial scope of the GDPR, adopted 12 November 2019.",
    ],
  },
  {
    slug: "designing-for-long-form-reading",
    title: "Designing Digital Spaces for Long-Form Reading",
    author: "Chidi Okafor",
    role: "Design & Editorial Systems",
    date: "November 2026",
    readTime: "4 min read",
    category: "Design",
    excerpt:
      "Why typography, whitespace, and downloadable editions still matter in an era of endless feeds.",
    content: [
      "Print magazines perfected the art of pacing centuries ago: a bold cover sets the tone, margins give the eye rest, and pull quotes anchor key arguments.",
      "Bringing that tactile discipline to the web requires restraint. High-contrast serif headlines, generous line spacing, and calm surfaces allow complex arguments to unfold naturally on both desktop and mobile screens.",
      "When combined with offline PDF editions, digital publishing gains permanence—turning passing web pages into a personal library.",
    ],
  },
  {
    slug: "inside-the-modern-newsroom",
    title: "Inside the Modern Newsroom",
    author: "Amaka Eze",
    role: "Editor-in-Chief",
    date: "November 2026",
    readTime: "6 min read",
    category: "Journalism",
    excerpt:
      "A closer look at how writers, researchers, and editors collaborate from pitch to publication.",
    content: [
      "Every issue of Frontiers begins months before publication with a simple question: which ideas will still matter five years from now?",
      "Our commissioning process pairs subject-matter thinkers with seasoned editors to refine every thesis, verify sources, and shape narratives that respect the reader's intelligence.",
      "The result is a publication built not around breaking noise, but around enduring understanding.",
    ],
  },
];

export const opinions: OpinionItem[] = [
  {
    slug: "why-print-aesthetics-belong-on-the-web",
    title: "Why Print Aesthetics Still Belong on the Modern Web",
    author: "Zainab Bello",
    role: "Senior Columnist",
    date: "November 2026",
    excerpt:
      "Digital speed should never come at the expense of thoughtful layout, curation, and permanence.",
    content: [
      "We often treat speed and quality as opposites online. Yet the publications we remember—and share with colleagues—are almost always the ones that took time to curate, edit, and present their work with authority.",
      "A clear editorial hierarchy tells the reader: someone stood behind this piece, fact-checked its claims, and decided it was worth your quiet attention.",
      "Bringing print sensibility to the web isn't nostalgia; it is a commitment to standards.",
    ],
  },
  {
    slug: "building-institutions-that-outlast-trends",
    title: "Building Institutions That Outlast Trends",
    author: "Tunde Adeyemi",
    role: "Contributing Editor",
    date: "November 2026",
    excerpt:
      "What enduring publications teach us about patience, editorial standards, and reader community.",
    content: [
      "Every technology cycle produces a wave of outlets optimized for whatever distribution channel happens to be hot that year. Very few survive the next shift.",
      "Institutions that endure build a direct relationship with their audience—anchored by recognizable voice, consistent cadence, and intellectual honesty.",
      "When readers trust your judgment, they follow you across formats, from web essays to full quarterly issues.",
    ],
  },
  {
    slug: "the-value-of-slow-journalism",
    title: "The Value of Slow Journalism",
    author: "Ngozi Balogun",
    role: "Creative & Publications Director",
    date: "November 2026",
    excerpt:
      "Stepping back from breaking noise to ask deeper questions that stay relevant months later.",
    content: [
      "Being first to publish a rumor rarely helps a decision-maker. Being first to explain what a shift actually means changes how people think and build.",
      "Slow journalism gives writers permission to follow evidence where it leads, interview multiple perspectives, and synthesize complexity into clear prose.",
    ],
  },
];

export const interviews: InterviewItem[] = [
  {
    slug: "building-resilient-media-adaora-nwachukwu",
    title: "Building Resilient Media in a Digital Age",
    guest: "Adaora Nwachukwu",
    guestRole: "Founder & Media Strategist",
    date: "November 2026",
    summary:
      "An in-depth conversation on independent publishing, audience trust, and editorial craft.",
    fileUrl: "/downloads/interview-01.pdf",
    fileName: "Frontiers-Interview-01.pdf",
    highlights: [
      {
        question: "What separates publications that earn lasting trust from those that fade after a viral spike?",
        answer:
          "Consistency of standards. Readers forgive an outlet for not covering everything, but they never forgive being misled or having their time wasted.",
      },
      {
        question: "Why offer downloadable PDF editions alongside web articles?",
        answer:
          "Because serious readers still love owning and archiving a finished edition. A PDF has a beginning, middle, and end—there are no pop-ups or distractions.",
      },
    ],
  },
];