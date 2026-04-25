export interface Question {
  text: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface Verse {
  sanskrit: string;
  transliteration: string;
  translation: string;
  explanation: string;
  reference: string;
  questions: Question[];
}

export const verses: Verse[] = [
  {
    sanskrit: "धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः | मामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय ||",
    transliteration: "dharmakṣetre kurukṣetre samavetā yuyutsavaḥ | māmakāḥ pāṇḍavāścaiva kimakurvata sañjaya ||",
    translation: "Dhritarashtra said: O Sanjaya, after my sons and the sons of Pandu assembled in the place of pilgrimage at Kurukshetra, desiring to fight, what did they do?",
    explanation: "This first verse sets the stage for the entire Bhagavad Gita, highlighting the conflict between the righteous Pandavas and the sons of Dhritarashtra on the holy field of Kurukshetra.",
    reference: "BG 1.1",
    questions: [
      { text: "Who spoke the first verse of the Bhagavad Gita?", options: ["Kṛṣṇa", "Arjuna", "Dhritarashtra", "Sanjaya"], answer: 2, explanation: "King Dhritarashtra asks Sanjaya what his sons and the sons of Pandu are doing at Kurukshetra." },
      { text: "Where is the holy field of Kurukshetra located?", options: ["Near Vrindavan", "In modern-day Haryana", "Near Dwarka", "In Sri Lanka"], answer: 1, explanation: "Kurukshetra is an ancient pilgrimage site located in Haryana, India." }
    ]
  },
  {
    sanskrit: "कार्पण्यदोषोपहतस्वभावः पृच्छामि त्वां धर्मसम्मूढचेताः | यच्छ्रेयः स्यान्निश्चितं ब्रूहि तन्मे शिष्यस्तेऽहं शाधि मां त्वां प्रपन्नम् ||",
    transliteration: "kārpaṇya-doṣopahata-svabhāvaḥ pṛcchāmi tvāṁ dharma-sammūḍha-cetāḥ | yac chreyaḥ syān niścitaṁ brūhi tan me śiṣyas te ’haṁ śādhi māṁ tvāṁ prapannam ||",
    translation: "Now I am confused about my duty and have lost all composure because of miserly weakness. In this condition I am asking You to tell me for certain what is best for me. Now I am Your disciple, and a soul surrendered unto You. Please instruct me.",
    explanation: "Arjuna reaches a point of total surrender, which is the necessary prerequisite for receiving divine knowledge. He accepts Krishna as his guru.",
    reference: "BG 2.7",
    questions: [
      { text: "Why did Arjuna surrender to Kṛṣṇa in verse 2.7?", options: ["He was tired", "He was confused about duty", "He wanted wealth", "He was angry"], answer: 1, explanation: "Arjuna admits he is 'dharma-sammudha-cetah' - confused about his religious duty." },
      { text: "What role does Arjuna accept in relation to Kṛṣṇa in this verse?", options: ["Friend", "Disciple", "Enemy", "Master"], answer: 1, explanation: "Arjuna says 'sisyas te ’ham' - I am Your disciple." }
    ]
  },
  {
    sanskrit: "न जायते म्रियते वा कदाचि न्नायं भूत्वा भविता वा न भूयः | अजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे ||",
    transliteration: "na jāyate mriyate vā kadācin nāyaṁ bhūtvā bhavitā vā na bhūyaḥ | ajo nityaḥ śāśvato ’yaṁ purāṇo na hanyate hanyamāne śarīre ||",
    translation: "For the soul there is neither birth nor death at any time. He has not come into being, does not come into being, and will not come into being. He is unborn, eternal, ever-existing and primeval. He is not slain when the body is slain.",
    explanation: "Krishna explains the nature of the soul as eternal and distinct from the temporary physical body.",
    reference: "BG 2.20",
    questions: [
      { text: "According to BG 2.20, what happens to the soul when the body is slain?", options: ["It dies", "It is not slain", "It becomes a ghost", "It is reborn instantly"], answer: 1, explanation: "The soul is eternal and 'na hanyate' - is not slain when the body is slain." },
      { text: "Which word describes the soul in this verse?", options: ["Temporary", "Unborn (Aja)", "Material", "Fragile"], answer: 1, explanation: "The verse describes the soul as 'ajo nityah' - unborn and eternal." }
    ]
  },
  {
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन | मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ||",
    transliteration: "karmaṇy evādhikāras te mā phaleṣu kadācana | mā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi ||",
    translation: "You have a right to perform your prescribed duty, but you are not entitled to the fruits of action. Never consider yourself the cause of the results of your activities, and never be attached to not doing your duty.",
    explanation: "The core principle of Karma Yoga: focus on the effort and duty itself, detaching from the anxiety over results.",
    reference: "BG 2.47",
    questions: [
      { text: "What does Kṛṣṇa say we have a right to?", options: ["Results", "Rewards", "Duty", "Inaction"], answer: 2, explanation: "Kṛṣṇa says 'karmaṇy evādhikāras te' - you have a right to perform your duty." },
      { text: "Should we be attached to inaction?", options: ["Yes", "No", "Only on Sundays", "Only if tired"], answer: 1, explanation: "Kṛṣṇa warns 'mā te saṅgo ’stv akarmaṇi' - never be attached to not doing your duty." }
    ]
  },
  {
    sanskrit: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत | अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ||",
    transliteration: "yadā yadā hi dharmasya glānir bhavati bhārata | abhyutthānam adharmasya tadātmānaṁ sṛjāmy aham ||",
    translation: "Whenever and wherever there is a decline in religious practice, O descendant of Bharata, and a predominant rise of irreligion—at that time I descend Myself.",
    explanation: "Krishna reveals His divine purpose for appearing in the material world: to restore balance and dharma.",
    reference: "BG 4.7",
    questions: [
      { text: "When does Kṛṣṇa descend to the material world?", options: ["Every 100 years", "When dharma declines", "During holidays", "Never"], answer: 1, explanation: "Kṛṣṇa appears whenever 'dharmasya glanir bhavati' - there is a decline in dharma." },
      { text: "What is the meaning of 'Adharma'?", options: ["Righteousness", "Irreligion", "Wealth", "Peace"], answer: 1, explanation: "Adharma refers to the opposite of dharma, or irreligion." }
    ]
  },
  {
    sanskrit: "परित्राणाय साधूनां विनाशाय च दुष्कृताम् | धर्मसंस्थापनार्थाय सम्भवामि युगे युगे ||",
    transliteration: "paritrāṇāya sādhūnāṁ vināśāya ca duṣkṛtām | dharma-saṁsthāpanārthāya sambhavāmi yuge yuge ||",
    translation: "To deliver the pious and to annihilate the miscreants, as well as to reestablish the principles of religion, I Myself appear, millennium after millennium.",
    explanation: "The continuation of Krishna's promise to protect the devotees and establish righteousness in every age.",
    reference: "BG 4.8",
    questions: [
      { text: "What is one of the three reasons Kṛṣṇa appears?", options: ["To enjoy", "To protect the pious", "To create new planets", "To test people"], answer: 1, explanation: "Kṛṣṇa appears 'paritrāṇāya sādhūnāṁ' - to deliver the pious." },
      { text: "How often does Kṛṣṇa appear according to this verse?", options: ["Once", "Every year", "Millennium after millennium", "Never"], answer: 2, explanation: "Kṛṣṇa says 'sambhavāmi yuge yuge' - appearing in every age/millennium." }
    ]
  },
  {
    sanskrit: "भोक्तारं यज्ञतपसां सर्वलोकमहेश्वरम् | सुहृदं सर्वभूतानां ज्ञात्वा मां शान्तिमृच्छति ||",
    transliteration: "bhoktāraṁ yajña-tapasāṁ sarva-loka-maheśvaram | suhṛdaṁ sarva-bhūtānāṁ jñātvā māṁ śāntim ṛcchati ||",
    translation: "A person in full consciousness of Me, knowing Me to be the ultimate beneficiary of all sacrifices and austerities, the Supreme Lord of all planets and demigods, and the benefactor and well-wisher of all living entities, attains peace from the pangs of material miseries.",
    explanation: "The peace formula: recognizing God as the owner, controller, and friend of all.",
    reference: "BG 5.29",
    questions: [
      { text: "Who is the 'ultimate beneficiary' according to BG 5.29?", options: ["The king", "The devotee", "Kṛṣṇa", "The priest"], answer: 2, explanation: "Kṛṣṇa is the 'bhoktā' - the ultimate enjoyer/beneficiary." },
      { text: "What is Kṛṣṇa's relationship to all living entities?", options: ["Judge", "Enemy", "Well-wishing friend (Suhrt)", "Stranger"], answer: 2, explanation: "Kṛṣṇa is 'suhṛdaṁ sarva-bhūtānāṁ' - the friend of all beings." }
    ]
  },
  {
    sanskrit: "मन्मना भव मद्‍भक्तो मद्याजी मां नमस्कुरु | मामेवैष्यसि युक्त्वैवमात्मानं मत्परायणः ||",
    transliteration: "man-manā bhava mad-bhakto mad-yājī māṁ namaskuru | mām evaiṣyasi yuk tvaivam ātmānaṁ mat-parāyaṇaḥ ||",
    translation: "Engage your mind always in thinking of Me, become My devotee, offer obeisances to Me and worship Me. Being completely absorbed in Me, surely you will come to Me.",
    explanation: "The ultimate instruction of the Gita: constant remembrance and devotion to the Supreme.",
    reference: "BG 9.34",
    questions: [
      { text: "Where should we engage our mind according to BG 9.34?", options: ["On work", "On Krishna", "On family", "On worries"], answer: 1, explanation: "Kṛṣṇa says 'man-manā bhava' - always think of Me." },
      { text: "What is the result of being absorbed in Kṛṣṇa?", options: ["Wealth", "Fame", "Returning to Kṛṣṇa", "Nothing"], answer: 2, explanation: "Kṛṣṇa promises 'mām evaiṣyasi' - you will surely come to Me." }
    ]
  },
  {
    sanskrit: "अहं सर्वस्य प्रभवो मत्तः सर्वं प्रवर्तते | इति मत्वा भजन्ते मां बुधा भावसमन्विताः ||",
    transliteration: "ahaṁ sarvasya prabhavo mattaḥ sarvaṁ pravartate | iti matvā bhajante māṁ budhā bhāva-samanvitāḥ ||",
    translation: "I am the source of all spiritual and material worlds. Everything emanates from Me. The wise who perfectly know this engage in My devotional service and worship Me with all their hearts.",
    explanation: "Krishna identifies Himself as the origin of all existence, inspiring deep devotion in those who understand this truth.",
    reference: "BG 10.8",
    questions: [
      { text: "What is the source of all spiritual and material worlds?", options: ["Nature", "Kṛṣṇa", "Time", "Karma"], answer: 1, explanation: "Kṛṣṇa says 'ahaṁ sarvasya prabhavo' - I am the source of everything." },
      { text: "How do the wise worship Kṛṣṇa according to this verse?", options: ["With fear", "With doubt", "With all their hearts", "Occasionally"], answer: 2, explanation: "The wise worship Kṛṣṇa 'bhāva-samanvitāḥ' - with great feeling and devotion." }
    ]
  },
  {
    sanskrit: "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज | अहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ||",
    transliteration: "sarva-dharmān parityajya mām ekaṁ śaraṇaṁ vraja | ahaṁ tvāṁ sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ ||",
    translation: "Abandon all varieties of religion and just surrender unto Me. I shall deliver you from all sinful reactions. Do not fear.",
    explanation: "The final conclusion of the Bhagavad Gita: total surrender to Krishna transcends all other duties and provides ultimate protection.",
    reference: "BG 18.66",
    questions: [
      { text: "What should one abandon to surrender to Kṛṣṇa?", options: ["All work", "All varieties of religion", "All food", "Family"], answer: 1, explanation: "Kṛṣṇa says 'sarva-dharmān parityajya' - abandon all varieties of dharma/religion." },
      { text: "What does Kṛṣṇa promise to deliver us from?", options: ["Our enemies", "Sinful reactions", "Hard work", "Taxes"], answer: 1, explanation: "Kṛṣṇa promises 'ahaṁ tvāṁ sarva-pāpebhyo mokṣayiṣyāmi' - I shall deliver you from all sins." }
    ]
  }
];

export const getDailyVerse = () => {
  // Use current date to pick a verse
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  return verses[dayOfYear % verses.length];
};
