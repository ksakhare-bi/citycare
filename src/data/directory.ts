import { FEATURED_DOCTORS, type Doctor } from './hospital';

export interface Campus {
  id: string;
  name: string;
  city: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  emergency: boolean;
  hours: string;
  specialties: string[];
  parking: string;
  image: string;
  imageAlt: string;
}

export interface DirectoryDoctor extends Doctor {
  role: string;
  campusIds: string[];
  expertise: string[];
  treatments: string[];
  education: string[];
  onlineAvailable: boolean;
}

export interface ProgrammeSubTab {
  id: string;
  label: string;
  summary: string;
  conditions: string[];
}

export interface SpecialtyDetail {
  id: string;
  name: string;
  heroSummary: string;
  bannerImage: string;
  bannerAlt: string;
  featureTitle: string;
  featureSummary: string;
  featureImage: string;
  stats: { value: string; label: string }[];
  programmeGroups: {
    id: string;
    label: string;
    tabs: ProgrammeSubTab[];
  }[];
  faqs: { question: string; answer: string }[];
}

export interface DetailedPackage {
  id: string;
  title: string;
  priceLabel: string;
  idealFor: string;
  fasting: string;
  reportTime: string;
  specialty: string;
  image: string;
  imageAlt: string;
  categories: { name: string; tests: string[] }[];
}

export const CAMPUSES: Campus[] = [
  {
    id: 'vijay-nagar',
    name: 'CityCare Hospital — Vijay Nagar',
    city: 'Indore',
    address: 'Plot 14, AB Road, Vijay Nagar, Indore, Madhya Pradesh 452010',
    phoneDisplay: '+91 731 472 0200',
    phoneHref: 'tel:+917314720200',
    emergency: true,
    hours: '24/7 Emergency, ICU & Pharmacy • OPD Mon–Sat, 8:00 am – 8:00 pm',
    specialties: [
      'Cardiology',
      'Orthopaedics',
      'Paediatrics',
      'Neurology',
      'Women & Maternity',
      'Oncology',
      'General Medicine',
      'Emergency & Trauma',
    ],
    parking: 'Covered parking at Gate 2, wheelchair ramp, dedicated ambulance bay at Gate 1.',
    image: '/images/hero-banner.jpg',
    imageAlt: 'CityCare Hospital Vijay Nagar Main Campus atrium in Indore',
  },
  {
    id: 'palasia',
    name: 'CityCare OPD Clinic — Palasia',
    city: 'Indore',
    address: '2nd Floor, Silver Arcade, Old Palasia, AB Road, Indore 452001',
    phoneDisplay: '+91 731 472 0240',
    phoneHref: 'tel:+917314720240',
    emergency: false,
    hours: 'OPD & Diagnostics: Mon–Sat, 9:00 am – 7:00 pm',
    specialties: ['Paediatrics', 'General Medicine', 'Women & Maternity', 'Cardiology'],
    parking: 'Basement visitor parking with lift access directly to reception.',
    image: '/images/hero-care.jpg',
    imageAlt: 'CityCare AB Road OPD Clinic consultation suite',
  },
  {
    id: 'bhawarkua',
    name: 'CityCare Care Centre — Bhawarkua',
    city: 'Indore',
    address: 'Near Bhawarkua Square, AB Road, Indore, Madhya Pradesh 452014',
    phoneDisplay: '+91 731 472 0280',
    phoneHref: 'tel:+917314720280',
    emergency: false,
    hours: 'Mon–Sat, 8:30 am – 6:30 pm',
    specialties: ['Orthopaedics', 'General Medicine', 'Paediatrics'],
    parking: 'Surface parking outside Gate A with step-free entrance.',
    image: '/images/pkg-wellness.jpg',
    imageAlt: 'Bright calm space inside CityCare Rau Care Centre',
  },
  {
    id: 'ujjain-road',
    name: 'CityCare Diagnostic Hub — Ujjain Road',
    city: 'Ujjain',
    address: 'Scheme 78 Extension, Indore–Ujjain Highway, Ujjain 456010',
    phoneDisplay: '+91 734 401 0300',
    phoneHref: 'tel:+917344010300',
    emergency: false,
    hours: 'Mon–Sun, 7:30 am – 6:00 pm (Sample collection from 7:30 am)',
    specialties: ['Cardiology', 'General Medicine', 'Oncology'],
    parking: 'Dedicated drop-off lane for senior citizens and lab visits.',
    image: '/images/pkg-women.jpg',
    imageAlt: 'Doctor reviewing diagnostic reports at CityCare Diagnostic Hub',
  },
];

export const ALL_DOCTORS: DirectoryDoctor[] = [
  {
    ...FEATURED_DOCTORS[0],
    role: 'Medical Director & Senior Consultant',
    campusIds: ['vijay-nagar', 'palasia'],
    expertise: ['Preventive Cardiology', 'Hypertension', 'Angiography', 'Echo Screening'],
    treatments: ['ECG & 2D Echo', 'Angiography & Stenting', 'Blood Pressure Plans', 'Heart Health Checks'],
    education: ['MBBS — MGM Medical College, Indore', 'MD (Medicine) — AIIMS', 'DM (Cardiology) — PGIMER'],
    onlineAvailable: true,
  },
  {
    ...FEATURED_DOCTORS[1],
    role: 'Senior Consultant Paediatrician',
    campusIds: ['vijay-nagar', 'palasia'],
    expertise: ['Newborn Care', 'Vaccinations', 'Childhood Asthma', 'Growth Monitoring'],
    treatments: ['Routine Immunizations', 'Fever & Infection Care', 'Allergy & Asthma Clinic', 'Nutrition Guidance'],
    education: ['MBBS — GMC Bhopal', 'MD (Paediatrics) — Seth GS Medical College', 'DCH — CPS Mumbai'],
    onlineAvailable: true,
  },
  {
    ...FEATURED_DOCTORS[2],
    role: 'Senior Orthopaedic Surgeon',
    campusIds: ['vijay-nagar', 'bhawarkua'],
    expertise: ['Knee Replacement', 'Sports Injuries', 'Spine Care', 'Fracture Trauma'],
    treatments: ['Joint Replacement', 'Arthroscopy', 'Back Pain Management', 'Physiotherapy Rehab'],
    education: ['MBBS — Kasturba Medical College', 'MS (Orthopaedics) — KEM Hospital', 'Fellowship in Joint Care'],
    onlineAvailable: true,
  },
  {
    id: 'dr-meera-sharma',
    name: 'Dr. Meera Sharma',
    credentials: 'MBBS, MS (OBG), Fellowship High-Risk Obstetrics',
    specialty: 'Women & Maternity',
    role: 'Lead Consultant, Women & Maternity',
    experienceYears: 16,
    languages: ['English', 'Hindi'],
    opdTimings: 'Mon–Sat, 10:00 am – 2:30 pm',
    location: 'Vijay Nagar Main Campus, Family Wing',
    campusIds: ['vijay-nagar', 'palasia'],
    rating: 4.9,
    reviewCount: 364,
    nextAvailable: 'Today, 1:15 pm',
    photo: '/images/doctor-paediatrics.jpg',
    photoAlt: 'Dr. Meera Sharma, Lead Consultant in Women and Maternity',
    bio: 'Guides expecting families through normal and high-risk pregnancies, PCOS management, and preventive well-woman check-ups with unhurried consultations.',
    insuranceAccepted: 'Cashless with 40+ TPAs & major insurers',
    expertise: ['Maternity Care', 'High-Risk Pregnancy', 'PCOS', 'Well-Woman Screening'],
    treatments: ['Antenatal Check-ups', 'Normal & Caesarean Delivery', 'PCOS Care', 'Postnatal Recovery'],
    education: ['MBBS — MGM Medical College, Indore', 'MS (Obstetrics & Gynaecology)'],
    onlineAvailable: true,
  },
  {
    id: 'dr-arjun-malhotra',
    name: 'Dr. Arjun Malhotra',
    credentials: 'MBBS, MD (Medicine), DM (Neurology)',
    specialty: 'Neurology',
    role: 'Consultant Neurologist',
    experienceYears: 12,
    languages: ['English', 'Hindi'],
    opdTimings: 'Mon–Fri, 11:00 am – 4:00 pm',
    location: 'Vijay Nagar Main Campus, Floor 4',
    campusIds: ['vijay-nagar'],
    rating: 4.8,
    reviewCount: 198,
    nextAvailable: 'Tomorrow, 11:30 am',
    photo: '/images/doctor-cardiology.jpg',
    photoAlt: 'Dr. Arjun Malhotra, Consultant Neurologist',
    bio: 'Treats chronic migraines, epilepsy, stroke recovery, and nerve pain using clear diagnostic plans and collaborative physiotherapy.',
    insuranceAccepted: 'Cashless with 40+ TPAs & major insurers',
    expertise: ['Migraine', 'Stroke Recovery', 'Epilepsy', 'Nerve Disorders'],
    treatments: ['EEG & Nerve Studies', 'Acute Stroke Care', 'Headache Clinic', 'Memory Evaluation'],
    education: ['MBBS — Maulana Azad Medical College', 'DM (Neurology) — NIMHANS'],
    onlineAvailable: true,
  },
  {
    id: 'dr-kavita-tiwari',
    name: 'Dr. Kavita Tiwari',
    credentials: 'MBBS, MD (Internal Medicine), DM (Medical Oncology)',
    specialty: 'Oncology',
    role: 'Consultant Medical Oncologist',
    experienceYears: 13,
    languages: ['English', 'Hindi'],
    opdTimings: 'Mon–Sat, 10:30 am – 3:00 pm',
    location: 'Vijay Nagar Main Campus, Oncology Wing',
    campusIds: ['vijay-nagar', 'ujjain-road'],
    rating: 4.9,
    reviewCount: 215,
    nextAvailable: 'Tomorrow, 10:45 am',
    photo: '/images/doctor-paediatrics.jpg',
    photoAlt: 'Dr. Kavita Tiwari, Consultant Medical Oncologist',
    bio: 'Focuses on early cancer screening, second opinions, day-care chemotherapy, and clear family counselling through every stage of care.',
    insuranceAccepted: 'Cashless with 40+ TPAs & major insurers',
    expertise: ['Cancer Screening', 'Second Opinions', 'Day-Care Chemo', 'Supportive Care'],
    treatments: ['Preventive Screening', 'Targeted Therapy', 'Immunotherapy', 'Family Counselling'],
    education: ['MBBS — AIIMS Bhopal', 'DM (Medical Oncology) — Tata Memorial'],
    onlineAvailable: true,
  },
  {
    id: 'dr-siddharth-verma',
    name: 'Dr. Siddharth Verma',
    credentials: 'MBBS, MD (General Medicine)',
    specialty: 'General Medicine',
    role: 'Senior Physician',
    experienceYears: 19,
    languages: ['English', 'Hindi'],
    opdTimings: 'Mon–Sun, 9:00 am – 1:00 pm',
    location: 'Vijay Nagar Main Campus, Ground Floor',
    campusIds: ['vijay-nagar', 'palasia', 'bhawarkua', 'ujjain-road'],
    rating: 4.8,
    reviewCount: 510,
    nextAvailable: 'Today, 11:00 am',
    photo: '/images/doctor-ortho.jpg',
    photoAlt: 'Dr. Siddharth Verma, Senior Physician at CityCare Hospital',
    bio: 'Primary care specialist helping adults manage diabetes, thyroid disorders, seasonal fevers, and preventive annual check-ups.',
    insuranceAccepted: 'Cashless with 40+ TPAs & major insurers',
    expertise: ['Diabetes', 'Thyroid', 'Annual Health Checks', 'Seasonal Infections'],
    treatments: ['Diabetes Care Plans', 'Hypertension Follow-up', 'Fever Clinic', 'Wellness 360 Review'],
    education: ['MBBS — MY Hospital, Indore', 'MD (Internal Medicine)'],
    onlineAvailable: true,
  },
  {
    id: 'dr-rohit-joshi',
    name: 'Dr. Rohit Joshi',
    credentials: 'MBBS, MD (Emergency Medicine)',
    specialty: 'Emergency & Trauma',
    role: 'Head of 24/7 Emergency Services',
    experienceYears: 11,
    languages: ['English', 'Hindi', 'Marathi'],
    opdTimings: '24/7 Rotating Emergency Shift',
    location: 'Vijay Nagar Main Campus, Gate 1 ER',
    campusIds: ['vijay-nagar'],
    rating: 4.9,
    reviewCount: 162,
    nextAvailable: 'Walk-in 24/7 (Immediate triage)',
    photo: '/images/doctor-cardiology.jpg',
    photoAlt: 'Dr. Rohit Joshi, Head of Emergency Medicine',
    bio: 'Leads rapid triage, cardiac resuscitation, trauma stabilization, and ambulance coordination around the clock in Indore.',
    insuranceAccepted: 'Cashless emergency admission with 40+ TPAs',
    expertise: ['Trauma Care', 'Cardiac Emergencies', 'Stroke Triage', 'Critical Stabilization'],
    treatments: ['Immediate ER Triage', 'Ambulance Stabilization', 'Fracture Immobilization', 'Acute Breathing Care'],
    education: ['MBBS — GMC Indore', 'MD (Emergency Medicine)'],
    onlineAvailable: false,
  },
  {
    id: 'dr-neha-patel',
    name: 'Dr. Neha Patel',
    credentials: 'MBBS, MS (Orthopaedics), Spine Fellowship',
    specialty: 'Orthopaedics',
    role: 'Consultant Spine & Joint Specialist',
    experienceYears: 10,
    languages: ['English', 'Hindi', 'Gujarati'],
    opdTimings: 'Mon–Fri, 2:00 pm – 6:00 pm',
    location: 'Bhawarkua Care Centre & Vijay Nagar',
    campusIds: ['bhawarkua', 'vijay-nagar'],
    rating: 4.7,
    reviewCount: 141,
    nextAvailable: 'Today, 3:30 pm',
    photo: '/images/doctor-paediatrics.jpg',
    photoAlt: 'Dr. Neha Patel, Spine and Joint Specialist',
    bio: 'Specializes in non-surgical back pain care, posture rehabilitation, and minimally invasive spine procedures.',
    insuranceAccepted: 'Cashless with 40+ TPAs & major insurers',
    expertise: ['Back Pain', 'Slip Disc', 'Posture Rehab', 'Joint Pain'],
    treatments: ['Spine Evaluation', 'Guided Physiotherapy', 'Disc Care', 'Ergonomic Counselling'],
    education: ['MBBS — BJ Medical College', 'MS (Orthopaedics)'],
    onlineAvailable: true,
  },
];

export const SPECIALTY_DETAILS: SpecialtyDetail[] = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    heroSummary:
      'Preventive heart screening, ECG/Echo testing, emergency cardiac care, and long-term blood pressure support by experienced cardiologists in Indore.',
    bannerImage: '/images/hero-banner.jpg',
    bannerAlt: 'CityCare Hospital Cardiology wing at twilight',
    featureTitle: 'Rapid Chest-Pain & Preventive Heart Programme',
    featureSummary:
      'Walk-in ECG and senior cardiologist triage designed to detect urgent heart risks early while guiding families in plain language.',
    featureImage: '/images/pkg-heart.jpg',
    stats: [
      { value: '48,000+', label: 'Heart consultations performed annually' },
      { value: '24/7', label: 'Cath-lab & emergency cardiac readiness' },
      { value: '< 5 min', label: 'Average triage time for chest discomfort' },
      { value: '40+', label: 'Cashless TPA & insurer tie-ups' },
    ],
    programmeGroups: [
      {
        id: 'adult',
        label: 'Adult Heart Care',
        tabs: [
          {
            id: 'preventive',
            label: 'Preventive Cardiology',
            summary:
              'Routine cholesterol, blood pressure, and ECG checks tailored to catch silent risk factors before symptoms appear.',
            conditions: ['High blood pressure', 'Family heart history', 'Annual ECG check'],
          },
          {
            id: 'interventional',
            label: 'Angiography & Procedures',
            summary:
              'Minimally invasive diagnostics and stent placement supported by dedicated cardiac ICU nursing teams.',
            conditions: ['Blocked arteries', 'Chest pain evaluation', 'Post-stent follow-up'],
          },
        ],
      },
      {
        id: 'emergency-heart',
        label: 'Diagnostics & Recovery',
        tabs: [
          {
            id: 'echo',
            label: 'Echo & Stress Testing',
            summary:
              'Same-day 2D echocardiography, TMT stress tests, and Holter monitoring with clear written summaries.',
            conditions: ['Shortness of breath', 'Irregular heartbeat', 'Dizziness'],
          },
          {
            id: 'rehab',
            label: 'Cardiac Rehab',
            summary:
              'Structured exercise, diet, and medication counselling to help patients return safely to daily life.',
            conditions: ['Post-bypass recovery', 'Heart failure monitoring', 'Lifestyle coaching'],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need to fast before a Healthy Heart Package?',
        answer: 'Yes—10 to 12 hours of overnight fasting is recommended for accurate cholesterol and fasting sugar readings. Plain water is allowed.',
      },
      {
        question: 'When should chest pain be treated as an emergency?',
        answer: 'If chest pressure spreads to the arm, jaw, or back, or comes with sweating or breathlessness, call +91 731 472 0108 or 108 immediately.',
      },
    ],
  },
  {
    id: 'orthopaedics',
    name: 'Orthopaedics',
    heroSummary:
      'Physiotherapy-first care for knee pain, back problems, sports injuries, fractures, and joint replacement at our Vijay Nagar and Rau centres.',
    bannerImage: '/images/hero-care.jpg',
    bannerAlt: 'Orthopaedic specialist discussing treatment options with a patient',
    featureTitle: 'Mobility & Joint Preservation First',
    featureSummary:
      'We prioritize conservative medication and guided physiotherapy before recommending joint replacement or spine surgery.',
    featureImage: '/images/doctor-ortho.jpg',
    stats: [
      { value: '32,000+', label: 'Joint and spine consultations annually' },
      { value: '96%', label: 'Patients returning to daily walks within weeks' },
      { value: 'On-site', label: 'Digital X-ray & physiotherapy unit' },
      { value: '24/7', label: 'Fracture and accident trauma team' },
    ],
    programmeGroups: [
      {
        id: 'joints',
        label: 'Joint & Sports Care',
        tabs: [
          {
            id: 'knee',
            label: 'Knee & Hip Care',
            summary:
              'Targeted relief for osteoarthritis, stiffness, and cartilage wear, including modern joint replacement when needed.',
            conditions: ['Knee arthritis', 'Hip pain', 'Difficulty climbing stairs'],
          },
          {
            id: 'sports',
            label: 'Sports Injuries',
            summary:
              'Diagnosis and arthroscopic recovery for ligament tears, sprains, and shoulder dislocations.',
            conditions: ['ACL tear', 'Shoulder pain', 'Ankle sprain'],
          },
        ],
      },
      {
        id: 'spine',
        label: 'Spine & Trauma',
        tabs: [
          {
            id: 'back',
            label: 'Back & Neck Care',
            summary:
              'Posture rehabilitation, ergonomic coaching, and gentle pain management for slip disc and sciatica.',
            conditions: ['Lower back pain', 'Sciatica', 'Neck stiffness'],
          },
          {
            id: 'trauma',
            label: 'Fracture Clinic',
            summary:
              'Rapid splinting, digital imaging, and follow-up rehab for childhood and adult bone injuries.',
            conditions: ['Wrist fracture', 'Fall injury', 'Cast follow-up'],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Does every knee pain case require surgery?',
        answer: 'No. Most patients improve with weight guidance, targeted physiotherapy, and short-term medication before surgery is ever discussed.',
      },
      {
        question: 'Are X-rays available during the same OPD visit?',
        answer: 'Yes, digital X-rays are performed on-site so your doctor can review them immediately.',
      },
    ],
  },
  {
    id: 'paediatrics',
    name: 'Paediatrics',
    heroSummary:
      'Calm, child-friendly care for newborns, vaccinations, childhood fevers, allergies, and growth check-ups across Indore.',
    bannerImage: '/images/doctor-paediatrics.jpg',
    bannerAlt: 'CityCare Hospital paediatrician smiling in the children clinic',
    featureTitle: 'Dedicated Family Wing & Quiet Waiting Area',
    featureSummary:
      'Separated well-baby immunization bays and urgent sick-child clinics reduce anxiety and waiting time for parents.',
    featureImage: '/images/pkg-wellness.jpg',
    stats: [
      { value: '26,000+', label: 'Child & newborn visits annually' },
      { value: '7 days', label: 'Daily paediatric OPD including Sundays' },
      { value: '100%', label: 'Cold-chain monitored vaccine storage' },
      { value: '24/7', label: 'On-call newborn & fever support' },
    ],
    programmeGroups: [
      {
        id: 'well-baby',
        label: 'Newborn & Preventive',
        tabs: [
          {
            id: 'vaccines',
            label: 'Vaccinations',
            summary:
              'National immunization schedule plus optional vaccines with SMS reminders so parents never miss a dose.',
            conditions: ['Birth vaccines', 'Flu shots', 'School boosters'],
          },
          {
            id: 'growth',
            label: 'Growth & Nutrition',
            summary:
              'Regular milestone checks, feeding advice, and gentle guidance for fussy eaters.',
            conditions: ['Weight check', 'Developmental review', 'Vitamin advice'],
          },
        ],
      },
      {
        id: 'acute-child',
        label: 'Illness & Allergies',
        tabs: [
          {
            id: 'fever',
            label: 'Fever & Infections',
            summary:
              'Same-day assessment for seasonal flu, ear infections, and persistent coughs without unnecessary antibiotics.',
            conditions: ['Child fever', 'Cold & cough', 'Stomach infection'],
          },
          {
            id: 'asthma',
            label: 'Allergy & Asthma',
            summary:
              'Practical action plans and inhaler training for recurring wheezing and seasonal allergies.',
            conditions: ['Childhood asthma', 'Dust allergy', 'Skin rashes'],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can we walk in for a vaccination on Sunday?',
        answer: 'Yes—well-baby immunization slots are available daily, and booking ahead keeps your wait under 15 minutes.',
      },
    ],
  },
  {
    id: 'neurology',
    name: 'Neurology',
    heroSummary:
      'Clear diagnosis and compassionate long-term care for migraines, stroke recovery, dizziness, epilepsy, and nerve conditions.',
    bannerImage: '/images/hero-banner.jpg',
    bannerAlt: 'Neurology specialists reviewing patient scans together',
    featureTitle: '24/7 Stroke-Ready Response Team',
    featureSummary:
      'Time-critical imaging and neurologist coordination help protect brain function during sudden weakness or speech changes.',
    featureImage: '/images/hero-care.jpg',
    stats: [
      { value: '18,500+', label: 'Neurology consultations annually' },
      { value: '24/7', label: 'Stroke imaging & emergency consults' },
      { value: 'On-site', label: 'EEG & nerve conduction diagnostics' },
      { value: 'Multi-team', label: 'Physio & speech rehab under one roof' },
    ],
    programmeGroups: [
      {
        id: 'headache',
        label: 'Outpatient Clinics',
        tabs: [
          {
            id: 'migraine',
            label: 'Migraine & Headaches',
            summary: 'Trigger tracking, preventive medication, and calm lifestyle plans to cut headache days.',
            conditions: ['Migraine', 'Tension headache', 'Vertigo'],
          },
          {
            id: 'nerves',
            label: 'Nerve & Memory Care',
            summary: 'Structured evaluation for tingling, numbness, balance issues, and memory changes.',
            conditions: ['Neuropathy', 'Memory loss', 'Tremors'],
          },
        ],
      },
      {
        id: 'stroke',
        label: 'Stroke & Rehab',
        tabs: [
          {
            id: 'acute-stroke',
            label: 'Emergency Stroke Care',
            summary: 'Immediate CT/MRI coordination and clot-busting readiness around the clock.',
            conditions: ['Sudden numbness', 'Slurred speech', 'Facial droop'],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'When should I bring previous MRI or CT films?',
        answer: 'Always carry earlier scans and reports—comparing them avoids repeat tests and speeds up your diagnosis.',
      },
    ],
  },
  {
    id: 'obstetrics',
    name: 'Women & Maternity',
    heroSummary:
      'Supportive antenatal guidance, private birthing rooms, postnatal recovery, and lifelong gynaecology care for women in Indore.',
    bannerImage: '/images/pkg-women.jpg',
    bannerAlt: 'Doctor reviewing health checklist warmly with a female patient',
    featureTitle: 'Private Suites & Mother-First Care',
    featureSummary:
      'Calm birthing suites paired with paediatricians on standby give expecting parents reassurance at every stage.',
    featureImage: '/images/hero-care.jpg',
    stats: [
      { value: '4,200+', label: 'Safe deliveries supported' },
      { value: 'Private', label: 'Family-friendly birthing suites' },
      { value: '24/7', label: 'Obstetric & newborn care backup' },
      { value: 'Cashless', label: 'Maternity TPA assistance desk' },
    ],
    programmeGroups: [
      {
        id: 'maternity',
        label: 'Maternity Care',
        tabs: [
          {
            id: 'pregnancy',
            label: 'Pregnancy & Delivery',
            summary: 'Trimester-by-trimester guidance, nutrition advice, birth-plan talks, and calm delivery support.',
            conditions: ['Antenatal visits', 'High-risk pregnancy', 'Postnatal care'],
          },
        ],
      },
      {
        id: 'wellness-women',
        label: 'Gynaecology',
        tabs: [
          {
            id: 'pcos',
            label: 'PCOS & Preventive Health',
            summary: 'Plain-language hormone evaluations, thyroid checks, and annual well-woman screening.',
            conditions: ['PCOS', 'Irregular periods', 'Menopause support'],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Does CityCare support cashless maternity insurance?',
        answer: 'Yes, our insurance desk guides you through policy sub-limits and pre-authorization ahead of your due date.',
      },
    ],
  },
  {
    id: 'oncology',
    name: 'Oncology',
    heroSummary:
      'Early cancer screening, calm second opinions, day-care chemotherapy, and compassionate counselling for patients and families.',
    bannerImage: '/images/hero-banner.jpg',
    bannerAlt: 'Oncology team collaborating inside the hospital atrium',
    featureTitle: 'Multidisciplinary Second-Opinion Board',
    featureSummary:
      'Specialists review complex reports together so families get clear, balanced guidance without rushed decisions.',
    featureImage: '/images/pkg-women.jpg',
    stats: [
      { value: '6,500+', label: 'Oncology care plans guided' },
      { value: 'Day-care', label: 'Comfortable monitored chemo lounge' },
      { value: 'NABL', label: 'Certified pathology & screening labs' },
      { value: 'Dedicated', label: 'Family counselling & insurance help' },
    ],
    programmeGroups: [
      {
        id: 'screening',
        label: 'Screening & Treatment',
        tabs: [
          {
            id: 'early',
            label: 'Early Screening',
            summary: 'Age-appropriate preventive checks designed to detect concerns when treatment is simplest.',
            conditions: ['Cancer screening', 'Family risk check', 'Second opinion'],
          },
          {
            id: 'chemo',
            label: 'Day-Care Oncology',
            summary: 'Monitored outpatient therapy rooms focused on comfort, safety, and clear side-effect support.',
            conditions: ['Chemotherapy', 'Targeted therapy', 'Follow-up care'],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I book an appointment solely for a second opinion?',
        answer: 'Yes—bring your biopsy, scan reports, and current prescriptions for an unhurried review.',
      },
    ],
  },
  {
    id: 'general-medicine',
    name: 'General Medicine',
    heroSummary:
      'Everyday primary care for diabetes, thyroid, blood pressure, seasonal fevers, and complete annual health check-ups.',
    bannerImage: '/images/hero-care.jpg',
    bannerAlt: 'Physician explaining lab results clearly to a patient',
    featureTitle: 'Same-Day Outpatient & Lab Coordination',
    featureSummary:
      'Complete blood work and physician review on the same visit so you leave with answers instead of extra trips.',
    featureImage: '/images/pkg-wellness.jpg',
    stats: [
      { value: '62,000+', label: 'Outpatient check-ups annually' },
      { value: 'Same-day', label: 'Most routine NABL lab reports' },
      { value: '7 days', label: 'Walk-in OPD slots every morning' },
      { value: 'All ages', label: 'Adult & senior preventive care' },
    ],
    programmeGroups: [
      {
        id: 'primary',
        label: 'Primary & Chronic Care',
        tabs: [
          {
            id: 'chronic',
            label: 'Diabetes & Thyroid',
            summary: 'Long-term tracking of HbA1c, thyroid balance, and energy with realistic diet support.',
            conditions: ['Type 2 diabetes', 'Hypothyroidism', 'Blood pressure'],
          },
          {
            id: 'fever-adult',
            label: 'Fever & Preventive Checks',
            summary: 'Fast diagnosis for seasonal illnesses plus full-body annual screenings.',
            conditions: ['Seasonal fever', 'Fatigue', 'Annual health check'],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I visit General Medicine without knowing which specialist I need?',
        answer: 'Absolutely—our physicians evaluate your concern first and refer you to a specialist only when truly needed.',
      },
    ],
  },
  {
    id: 'emergency',
    name: 'Emergency & Trauma',
    heroSummary:
      'Round-the-clock emergency doctors, trauma bays, cardiac stabilization, and GPS-equipped ambulances serving Indore 24/7.',
    bannerImage: '/images/hero-banner.jpg',
    bannerAlt: 'CityCare Hospital emergency wing lit cleanly at twilight',
    featureTitle: 'Treatment First, Paperwork Later',
    featureSummary:
      'Patients with chest pain, breathing distress, stroke signs, or injuries are triaged immediately at Gate 1.',
    featureImage: '/images/hero-banner.jpg',
    stats: [
      { value: '24/7', label: 'Emergency doctors & ICU on duty' },
      { value: '< 5 min', label: 'Target triage start on arrival' },
      { value: 'GPS', label: 'Tracked ambulance dispatch' },
      { value: 'Gate 1', label: 'Direct ambulance bay & trauma entry' },
    ],
    programmeGroups: [
      {
        id: 'er',
        label: 'Emergency Readiness',
        tabs: [
          {
            id: 'critical',
            label: 'Critical & Trauma Care',
            summary: 'Dedicated resuscitation bays for accidents, cardiac arrest, strokes, and acute breathing trouble.',
            conditions: ['Severe chest pain', 'Road accidents', 'Stroke symptoms', 'High fever emergency'],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'What number should I call for an emergency ambulance in Indore?',
        answer: 'Call our direct 24/7 Emergency desk at +91 731 472 0108 or national ambulance service 108.',
      },
    ],
  },
];

export const DETAILED_PACKAGES: DetailedPackage[] = [
  {
    id: 'healthy-heart',
    title: 'Healthy Heart Package',
    priceLabel: '₹2,499',
    idealFor: 'Adults 30+ or anyone with family history of BP or heart concerns',
    fasting: '10–12 hours fasting required',
    reportTime: 'Same-day reports',
    specialty: 'Cardiology',
    image: '/images/pkg-heart.jpg',
    imageAlt: 'Medical stethoscope beside a ceramic heart sculpture in a bright clinic',
    categories: [
      { name: 'Heart & Blood Pressure', tests: ['Resting ECG', 'Blood Pressure & Pulse', 'Lipid Profile (Cholesterol)'] },
      { name: 'Basic Blood & Diabetes', tests: ['Fasting Blood Sugar', 'HbA1c', 'CBC (Complete Blood Count)'] },
      { name: 'Doctor Review', tests: ['Cardiologist Consultation', 'Written Risk Summary'] },
    ],
  },
  {
    id: 'wellness-360',
    title: 'Wellness 360 Check',
    priceLabel: '₹3,999',
    idealFor: 'Complete annual preventive check for working adults',
    fasting: '10–12 hours fasting required',
    reportTime: 'Same-day reports',
    specialty: 'General Medicine',
    image: '/images/pkg-wellness.jpg',
    imageAlt: 'Smiling Indian couple practicing calm stretching at home',
    categories: [
      { name: 'Vital Organ Panels', tests: ['Liver Function Test (LFT)', 'Kidney Function Test (KFT)', 'Lipid Profile'] },
      { name: 'Energy & Metabolism', tests: ['Thyroid (TSH, T3, T4)', 'Vitamin D & B12', 'Fasting Sugar & HbA1c'] },
      { name: 'Routine & Review', tests: ['CBC & Urine Routine', 'Resting ECG', 'Senior Physician Consult'] },
    ],
  },
  {
    id: 'women-screening',
    title: 'Women & Family Screening',
    priceLabel: '₹2,999',
    idealFor: 'Women 25+ seeking preventive hormone, bone, and energy checks',
    fasting: '8–10 hours fasting recommended',
    reportTime: 'Within 24 hours',
    specialty: 'Women & Maternity',
    image: '/images/pkg-women.jpg',
    imageAlt: 'Doctor reviewing health checklist with a female patient',
    categories: [
      { name: 'Iron & Bone Health', tests: ['CBC & Ferritin', 'Calcium', 'Vitamin D'] },
      { name: 'Hormones & Metabolism', tests: ['Thyroid Profile', 'Fasting Blood Sugar', 'Lipid Profile'] },
      { name: 'Specialist Review', tests: ['Gynaecology Consultation', 'Preventive Checklist'] },
    ],
  },
  {
    id: 'senior-care',
    title: 'Senior Citizen Care Check',
    priceLabel: '₹4,499',
    idealFor: 'Adults 60+ tracking heart, kidney, bone, and sugar health',
    fasting: '10–12 hours fasting required',
    reportTime: 'Same-day priority reports',
    specialty: 'General Medicine',
    image: '/images/hero-care.jpg',
    imageAlt: 'CityCare doctor speaking warmly with a senior patient and daughter',
    categories: [
      { name: 'Heart & Organs', tests: ['ECG & BP Review', 'Lipid Profile', 'KFT & LFT Panels'] },
      { name: 'Bone & Blood', tests: ['Vitamin D & B12', 'Calcium & Uric Acid', 'CBC & HbA1c'] },
      { name: 'Priority Consultation', tests: ['Unhurried Senior Physician Review', 'Medication Reconciliation'] },
    ],
  },
];

export const CASHLESS_STEPS = [
  {
    step: '01',
    title: 'Carry Your Insurance e-Card & ID',
    description: 'Bring your health policy card (or app copy), Aadhaar/PAN photo ID, and doctor advice note to the TPA desk.',
  },
  {
    step: '02',
    title: 'Pre-Authorization Request',
    description: 'Our insurance team submits the treatment estimate directly to your insurer or TPA for approval.',
  },
  {
    step: '03',
    title: 'Transparent Updates',
    description: 'We explain any co-pay, room-rent cap, or non-payable consumables before admission proceeds.',
  },
  {
    step: '04',
    title: 'Smooth Discharge Settlement',
    description: 'Once final approval arrives from the insurer, you pay only non-covered items and receive digital bills.',
  },
];

export const PATIENT_FAQS = [
  {
    question: 'Do I need to create an account to book an OPD appointment?',
    answer: 'No. New and returning patients can request an appointment as a guest in under a minute using just name, mobile number, department, and preferred date.',
  },
  {
    question: 'What documents should I bring to my first visit?',
    answer: 'Please carry a government photo ID, past prescriptions, recent lab reports or scans, and your health insurance e-card if using cashless coverage.',
  },
  {
    question: 'How does cashless insurance work for emergency admissions?',
    answer: 'Emergency treatment starts immediately at Gate 1. A family member can submit the insurance e-card at our 24/7 TPA desk within 24 hours for approval.',
  },
  {
    question: 'Is parking available for senior citizens and wheelchairs?',
    answer: 'Yes. Gate 2 offers covered parking with step-free wheelchair ramps and dedicated drop-off right beside the main lift lobby.',
  },
  {
    question: 'Which languages do CityCare doctors speak?',
    answer: 'Most doctors consult comfortably in Hindi and English, and several specialists also speak Marathi, Gujarati, or Malayalam.',
  },
];
