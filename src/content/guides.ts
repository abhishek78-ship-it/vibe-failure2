export interface Guide {
  slug: string;
  title: string;
  title_hi: string;
  description: string;
  description_hi: string;
  icon: string;
  steps: GuideStep[];
}

export interface GuideStep {
  title: string;
  title_hi: string;
  content: string;
  content_hi: string;
}

export const guides: Guide[] = [
  {
    slug: 'voter-registration',
    title: 'Voter Registration',
    title_hi: 'मतदाता पंजीकरण',
    description: 'How to register as a voter and get on the Electoral Roll using Form 6, 6A, 7, or 8.',
    description_hi: 'फॉर्म 6, 6A, 7 या 8 का उपयोग करके मतदाता सूची में अपना नाम कैसे दर्ज करें।',
    icon: '📋',
    steps: [
      { title: 'Check Eligibility', title_hi: 'पात्रता जांचें', content: 'You must be an Indian citizen, at least 18 years old on the qualifying date (January 1 of the year), and a resident of the constituency. NRIs can also register.', content_hi: 'आपको भारतीय नागरिक होना चाहिए, अर्हता तिथि (वर्ष की 1 जनवरी) पर कम से कम 18 वर्ष का होना चाहिए, और निर्वाचन क्षेत्र का निवासी होना चाहिए।' },
      { title: 'Choose Your Form', title_hi: 'अपना फॉर्म चुनें', content: 'Form 6: New registration. Form 6A: NRI registration. Form 7: Objection/deletion. Form 8: Correction of details. All forms available on NVSP (nvsp.in).', content_hi: 'फॉर्म 6: नया पंजीकरण। फॉर्म 6A: NRI पंजीकरण। फॉर्म 7: आपत्ति/नाम हटाना। फॉर्म 8: विवरण सुधार। सभी फॉर्म NVSP (nvsp.in) पर उपलब्ध हैं।' },
      { title: 'Gather Documents', title_hi: 'दस्तावेज़ एकत्र करें', content: 'You need: Age proof (birth certificate, school leaving certificate, or Aadhaar), Address proof (utility bill, bank statement, Aadhaar), and one passport-size photograph.', content_hi: 'आवश्यक दस्तावेज़: आयु प्रमाण (जन्म प्रमाणपत्र, स्कूल छोड़ने का प्रमाणपत्र, या आधार), पता प्रमाण (बिजली बिल, बैंक स्टेटमेंट, आधार), और एक पासपोर्ट साइज़ फोटो।' },
      { title: 'Submit Online or Offline', title_hi: 'ऑनलाइन या ऑफलाइन जमा करें', content: 'Online: Visit nvsp.in or use the Voter Helpline App. Offline: Submit to your local BLO (Booth Level Officer) or ERO (Electoral Registration Officer).', content_hi: 'ऑनलाइन: nvsp.in पर जाएं या Voter Helpline App का उपयोग करें। ऑफलाइन: अपने स्थानीय BLO या ERO को जमा करें।' },
      { title: 'Track & Receive EPIC', title_hi: 'ट्रैक करें और EPIC प्राप्त करें', content: 'Track your application on NVSP. Once approved, your name appears on the Electoral Roll and you receive your EPIC (Voter ID card) — digital or physical.', content_hi: 'NVSP पर अपने आवेदन को ट्रैक करें। स्वीकृत होने पर, आपका नाम मतदाता सूची में आ जाता है और आपको EPIC (मतदाता पहचान पत्र) मिलता है।' }
    ]
  },
  {
    slug: 'polling-day',
    title: 'Polling Day Guide',
    title_hi: 'मतदान दिवस गाइड',
    description: 'Everything you need to know for polling day — what to bring, how to vote on EVM, and VVPAT verification.',
    description_hi: 'मतदान दिवस के लिए सब कुछ — क्या लाना है, ईवीएम पर कैसे वोट करना है, और वीवीपैट सत्यापन।',
    icon: '🗳️',
    steps: [
      { title: 'Find Your Polling Booth', title_hi: 'अपना मतदान केंद्र खोजें', content: 'Use the Voter Helpline App, SMS "EPIC <your voter ID>" to 1950, or check on NVSP/eci.gov.in. Your polling booth is assigned based on your address on the Electoral Roll.', content_hi: 'Voter Helpline App का उपयोग करें, 1950 पर "EPIC <आपका वोटर ID>" SMS करें, या NVSP/eci.gov.in पर जांचें।' },
      { title: 'Documents to Carry', title_hi: 'ले जाने के दस्तावेज़', content: 'Your EPIC (Voter ID Card) is preferred. 12 alternate photo IDs are also accepted: Aadhaar, Passport, Driving Licence, PAN Card, MNREGA Job Card, and more.', content_hi: 'आपका EPIC (मतदाता पहचान पत्र) प्राथमिक है। 12 वैकल्पिक फोटो ID भी स्वीकार्य हैं: आधार, पासपोर्ट, ड्राइविंग लाइसेंस, PAN कार्ड आदि।' },
      { title: 'At the Polling Booth', title_hi: 'मतदान केंद्र पर', content: 'Stand in queue. Show your ID to the Polling Officer. Your name is verified against the Electoral Roll. Indelible ink is applied to your left index finger.', content_hi: 'कतार में खड़े हों। मतदान अधिकारी को अपना ID दिखाएं। आपका नाम मतदाता सूची से मिलाया जाता है। बाएं हाथ की तर्जनी पर अमिट स्याही लगाई जाती है।' },
      { title: 'Voting on EVM', title_hi: 'ईवीएम पर मतदान', content: 'Enter the voting compartment. Press the button next to your chosen candidate on the Ballot Unit. A beep confirms your vote. The VVPAT shows a paper slip for 7 seconds.', content_hi: 'मतदान कक्ष में जाएं। बैलट यूनिट पर अपने चुने हुए उम्मीदवार के बगल का बटन दबाएं। एक बीप आपके वोट की पुष्टि करती है। वीवीपैट 7 सेकंड के लिए पेपर स्लिप दिखाता है।' },
      { title: 'After Voting', title_hi: 'मतदान के बाद', content: 'Verify the VVPAT slip matches your choice. Exit the booth. The ink mark prevents re-voting. Your vote is completely secret and securely stored in the EVM.', content_hi: 'सत्यापित करें कि वीवीपैट स्लिप आपकी पसंद से मेल खाती है। बूथ से बाहर निकलें। स्याही का निशान दोबारा मतदान रोकता है। आपका वोट पूरी तरह गोपनीय है।' }
    ]
  },
  {
    slug: 'evm-vvpat',
    title: 'Understanding EVMs & VVPATs',
    title_hi: 'ईवीएम और वीवीपैट को समझें',
    description: 'How Electronic Voting Machines and Voter Verifiable Paper Audit Trail work to ensure election integrity.',
    description_hi: 'इलेक्ट्रॉनिक वोटिंग मशीन और वीवीपैट चुनाव की अखंडता कैसे सुनिश्चित करते हैं।',
    icon: '🔒',
    steps: [
      { title: 'What is an EVM?', title_hi: 'ईवीएम क्या है?', content: 'An EVM has two units: Ballot Unit (BU) where you press the button, and Control Unit (CU) that records votes. EVMs are standalone — no WiFi, Bluetooth, or internet. Manufactured by BEL and ECIL.', content_hi: 'ईवीएम में दो यूनिट होते हैं: बैलट यूनिट (BU) जहां आप बटन दबाते हैं, और कंट्रोल यूनिट (CU) जो वोट रिकॉर्ड करता है। ईवीएम स्टैंडअलोन हैं — कोई WiFi, ब्लूटूथ या इंटरनेट नहीं।' },
      { title: 'What is VVPAT?', title_hi: 'वीवीपैट क्या है?', content: 'VVPAT (Voter Verifiable Paper Audit Trail) prints a paper slip showing the candidate name and symbol. It is displayed for 7 seconds before falling into a sealed box. This provides an independent verification.', content_hi: 'वीवीपैट एक पेपर स्लिप प्रिंट करता है जिसमें उम्मीदवार का नाम और चिन्ह दिखाया जाता है। यह 7 सेकंड तक प्रदर्शित होता है फिर एक सीलबंद बॉक्स में गिर जाता है।' },
      { title: 'Security Safeguards', title_hi: 'सुरक्षा उपाय', content: 'EVMs undergo First Level Check (FLC) by BEL/ECIL engineers. They are randomised twice — once for assembly constituencies, again for polling stations. Serial numbers are tracked.', content_hi: 'ईवीएम BEL/ECIL इंजीनियरों द्वारा प्रथम स्तर जांच (FLC) से गुजरते हैं। उन्हें दो बार रैंडमाइज किया जाता है — एक बार विधानसभा क्षेत्रों के लिए, फिर मतदान केंद्रों के लिए।' },
      { title: 'Mock Poll', title_hi: 'मॉक पोल', content: 'Before polling begins, a mandatory mock poll is conducted in the presence of candidates\' agents. 50 votes are cast and verified to ensure the EVM is functioning correctly.', content_hi: 'मतदान शुरू होने से पहले, उम्मीदवारों के एजेंटों की उपस्थिति में एक अनिवार्य मॉक पोल किया जाता है। 50 वोट डाले और सत्यापित किए जाते हैं।' },
      { title: 'Supreme Court & VVPAT', title_hi: 'सुप्रीम कोर्ट और वीवीपैट', content: 'In 2019, the Supreme Court ordered random VVPAT slip verification in 5 polling stations per constituency. This provides a statistically robust audit of EVM accuracy.', content_hi: '2019 में, सुप्रीम कोर्ट ने प्रत्येक निर्वाचन क्षेत्र में 5 मतदान केंद्रों पर रैंडम वीवीपैट स्लिप सत्यापन का आदेश दिया। यह ईवीएम सटीकता का सांख्यिकीय रूप से मजबूत ऑडिट प्रदान करता है।' }
    ]
  },
  {
    slug: 'model-code-of-conduct',
    title: 'Model Code of Conduct',
    title_hi: 'आदर्श आचार संहिता',
    description: 'What the MCC prohibits, who it applies to, and how to report violations.',
    description_hi: 'MCC क्या प्रतिबंधित करता है, यह किन पर लागू होता है, और उल्लंघन की रिपोर्ट कैसे करें।',
    icon: '⚖️',
    steps: [
      { title: 'What is the MCC?', title_hi: 'MCC क्या है?', content: 'The Model Code of Conduct is a set of guidelines issued by the ECI for political parties, candidates, and governments during elections. It ensures a level playing field.', content_hi: 'आदर्श आचार संहिता चुनाव के दौरान राजनीतिक दलों, उम्मीदवारों और सरकारों के लिए ECI द्वारा जारी दिशानिर्देशों का एक सेट है।' },
      { title: 'When Does It Apply?', title_hi: 'यह कब लागू होती है?', content: 'The MCC comes into force from the moment the election schedule is announced by the ECI and remains in effect until the results are declared.', content_hi: 'MCC ECI द्वारा चुनाव कार्यक्रम की घोषणा के क्षण से लागू हो जाती है और परिणाम घोषित होने तक प्रभावी रहती है।' },
      { title: 'Key Prohibitions', title_hi: 'मुख्य प्रतिबंध', content: 'No new government schemes, no use of govt. machinery for campaigns, no appeals to caste/religion for votes, no bribing voters, no campaign within 48 hours of polling.', content_hi: 'कोई नई सरकारी योजना नहीं, प्रचार के लिए सरकारी मशीनरी का उपयोग नहीं, जाति/धर्म के नाम पर वोट की अपील नहीं, मतदाताओं को रिश्वत नहीं।' },
      { title: 'Report Violations', title_hi: 'उल्लंघन की रिपोर्ट करें', content: 'Use the ECI\'s cVIGIL app to report MCC violations in real-time with photos/videos. You can also call the Voter Helpline at 1950.', content_hi: 'MCC उल्लंघन की रिपोर्ट फोटो/वीडियो के साथ ECI के cVIGIL ऐप से रियल-टाइम में करें। आप 1950 पर Voter Helpline भी कॉल कर सकते हैं।' }
    ]
  },
  {
    slug: 'nota',
    title: 'NOTA — None of the Above',
    title_hi: 'NOTA — उपरोक्त में से कोई नहीं',
    description: 'How the NOTA option works on the EVM and what happens when it receives the most votes.',
    description_hi: 'ईवीएम पर NOTA विकल्प कैसे काम करता है और जब इसे सबसे अधिक वोट मिलते हैं तो क्या होता है।',
    icon: '🚫',
    steps: [
      { title: 'What is NOTA?', title_hi: 'NOTA क्या है?', content: 'NOTA (None of the Above) is a ballot option that allows voters to register a vote of rejection against all candidates. Introduced by the Supreme Court in 2013 (PUCL vs Union of India).', content_hi: 'NOTA एक मतपत्र विकल्प है जो मतदाताओं को सभी उम्मीदवारों को अस्वीकार करने का वोट दर्ज करने की अनुमति देता है। 2013 में सुप्रीम कोर्ट ने इसे शुरू किया।' },
      { title: 'How to Use NOTA', title_hi: 'NOTA कैसे इस्तेमाल करें', content: 'NOTA appears as the last option on the EVM Ballot Unit. Press the button next to the NOTA symbol to register your vote. It is counted as a valid vote.', content_hi: 'NOTA ईवीएम बैलट यूनिट पर अंतिम विकल्प के रूप में दिखाई देता है। अपना वोट दर्ज करने के लिए NOTA चिन्ह के बगल का बटन दबाएं।' },
      { title: 'Effect on Results', title_hi: 'परिणामों पर प्रभाव', content: 'Even if NOTA receives the highest votes, the candidate with the most votes among the contestants wins. NOTA votes do not invalidate the election. This has been confirmed by ECI guidelines.', content_hi: 'भले ही NOTA को सबसे अधिक वोट मिलें, प्रतियोगियों में सबसे अधिक वोट वाला उम्मीदवार जीतता है। NOTA वोट चुनाव को अमान्य नहीं करते।' }
    ]
  }
];
