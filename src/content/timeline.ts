export interface TimelineNode {
  id: string;
  phase: string;
  title: string;
  title_hi: string;
  description: string;
  description_hi: string;
  color: string;
  icon: string;
  details: string[];
}

export const electionTimeline: TimelineNode[] = [
  {
    id: 'announcement',
    phase: 'Announcement',
    title: 'Election Announcement & Notification',
    title_hi: 'चुनाव घोषणा और अधिसूचना',
    description: 'The Election Commission of India announces the election schedule, including dates for nominations, scrutiny, and polling phases.',
    description_hi: 'भारत निर्वाचन आयोग चुनाव कार्यक्रम की घोषणा करता है जिसमें नामांकन, जांच और मतदान चरणों की तारीखें शामिल होती हैं।',
    color: '#FF6600',
    icon: '📢',
    details: [
      'ECI Press Conference announces schedule',
      'Gazette notification published',
      'Model Code of Conduct activated immediately',
      'Nomination process begins'
    ]
  },
  {
    id: 'mcc',
    phase: 'MCC Active',
    title: 'Model Code of Conduct (MCC)',
    title_hi: 'आदर्श आचार संहिता (MCC)',
    description: 'The MCC comes into effect from the announcement date. It applies to all parties, candidates, and the government to ensure free and fair elections.',
    description_hi: 'आदर्श आचार संहिता घोषणा की तारीख से प्रभावी हो जाती है। यह सभी दलों, उम्मीदवारों और सरकार पर लागू होती है।',
    color: '#000080',
    icon: '⚖️',
    details: [
      'No new government schemes or announcements',
      'No use of government resources for campaigning',
      'Equal media access for all parties',
      'Report violations via cVIGIL app'
    ]
  },
  {
    id: 'nomination',
    phase: 'Nominations',
    title: 'Nomination & Scrutiny',
    title_hi: 'नामांकन और जांच',
    description: 'Candidates file nominations with the Returning Officer. Nominations are scrutinised for eligibility, followed by a withdrawal period.',
    description_hi: 'उम्मीदवार रिटर्निंग अधिकारी के पास नामांकन दाखिल करते हैं। नामांकन की पात्रता जांच होती है, उसके बाद नाम वापसी की अवधि होती है।',
    color: '#6B21A8',
    icon: '📝',
    details: [
      'Filing of nomination papers',
      'Security deposit of ₹25,000 (General) or ₹12,500 (SC/ST)',
      'Scrutiny of nominations by RO',
      'Last date for withdrawal of candidature'
    ]
  },
  {
    id: 'campaigning',
    phase: 'Campaigning',
    title: 'Election Campaign Period',
    title_hi: 'चुनाव प्रचार अवधि',
    description: 'Political parties and candidates campaign across constituencies. Campaign must stop 48 hours before polling (\"silence period\").',
    description_hi: 'राजनीतिक दल और उम्मीदवार निर्वाचन क्षेत्रों में प्रचार करते हैं। मतदान से 48 घंटे पहले प्रचार बंद होना चाहिए।',
    color: '#0891B2',
    icon: '📣',
    details: [
      'Rallies, door-to-door, social media campaigns',
      'Expenditure limit monitored by ECI observers',
      'Campaign silence period: 48 hrs before polling',
      'No alcohol distribution; no cash/gifts for votes'
    ]
  },
  {
    id: 'polling',
    phase: 'Polling',
    title: 'Polling Day — Voting',
    title_hi: 'मतदान दिवस — वोटिंग',
    description: 'Voters cast their ballots using EVMs at designated polling stations. VVPAT machines provide paper verification of each vote.',
    description_hi: 'मतदाता निर्धारित मतदान केंद्रों पर ईवीएम का उपयोग करके अपना मत डालते हैं। वीवीपैट मशीनें प्रत्येक वोट का कागजी सत्यापन प्रदान करती हैं।',
    color: '#138808',
    icon: '🗳️',
    details: [
      'Carry EPIC or valid photo ID',
      'Ink mark on left index finger',
      'Vote on EVM; verify on VVPAT (7-second display)',
      'Mock poll conducted before actual polling begins'
    ]
  },
  {
    id: 'counting',
    phase: 'Counting',
    title: 'Vote Counting',
    title_hi: 'मतगणना',
    description: 'Votes are counted at designated counting centres under the supervision of the Returning Officer. Postal ballots are counted first.',
    description_hi: 'रिटर्निंग अधिकारी की देखरेख में निर्धारित गणना केंद्रों पर मतों की गिनती होती है। पहले डाक मतपत्रों की गणना होती है।',
    color: '#F59E0B',
    icon: '📊',
    details: [
      'Postal ballots counted first',
      'EVM votes counted round-wise',
      'Candidates/agents can be present',
      'Random VVPAT slip verification (SC mandate)'
    ]
  },
  {
    id: 'result',
    phase: 'Result',
    title: 'Result Declaration & Government Formation',
    title_hi: 'परिणाम घोषणा और सरकार गठन',
    description: 'The Returning Officer declares results. The winning party/coalition with 272+ Lok Sabha seats is invited by the President to form government.',
    description_hi: 'रिटर्निंग अधिकारी परिणाम घोषित करता है। 272+ लोकसभा सीटों वाली विजयी पार्टी/गठबंधन को राष्ट्रपति सरकार बनाने के लिए आमंत्रित करते हैं।',
    color: '#2563EB',
    icon: '🏛️',
    details: [
      'RO declares result; files Form 21E',
      'ECI publishes in Gazette of India',
      'Simple majority = 272 seats in Lok Sabha',
      'President invites largest party/coalition',
      'PM takes oath; Council of Ministers formed'
    ]
  }
];
