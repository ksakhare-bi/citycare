export interface Specialty {
  id: string;
  name: string;
  shortDescription: string;
  annualStat: string;
  commonConditions: string[];
  icon:
    | 'heart'
    | 'bone'
    | 'baby'
    | 'brain'
    | 'stethoscope'
    | 'shield'
    | 'activity'
    | 'siren';
  opdDays: string;
  waitEstimate: string;
  image: string;
  imageAlt: string;
}

export interface Doctor {
  id: string;
  name: string;
  credentials: string;
  specialty: string;
  experienceYears: number;
  languages: string[];
  opdTimings: string;
  location: string;
  rating: number;
  reviewCount: number;
  nextAvailable: string;
  photo: string;
  photoAlt: string;
  bio: string;
  insuranceAccepted: string;
}

export interface HealthGuide {
  id: string;
  category: string;
  title: string;
  summary: string;
  readTime: string;
  reviewedBy: string;
}

export interface HealthPackage {
  id: string;
  title: string;
  summary: string;
  priceLabel: string;
  highlights: string;
  specialty: string;
  image: string;
  imageAlt: string;
}

export interface ExcellenceSlide {
  id: string;
  title: string;
  summary: string;
  category: string;
  reviewedBy: string;
  image: string;
  imageAlt: string;
}

export interface BentoItem {
  id: string;
  value: string;
  label: string;
  description: string;
  tone: 'primary' | 'blush' | 'charcoal' | 'soft' | 'crimson' | 'white';
  staggerClass: string;
}

export interface AZCondition {
  letter: string;
  term: string;
  specialty: string;
}

export const HOSPITAL_INFO = {
  name: 'CityCare Hospital',
  campusName: 'Vijay Nagar Main Campus',
  streetAddress: 'Plot 14, AB Road, Vijay Nagar',
  city: 'Indore',
  state: 'Madhya Pradesh',
  postalCode: '452010',
  emergencyPhoneDisplay: '+91 731 472 0108',
  emergencyPhoneHref: 'tel:+917314720108',
  ambulanceShort: '108',
  opdPhoneDisplay: '+91 731 472 0200',
  opdPhoneHref: 'tel:+917314720200',
  whatsappHref: 'https://wa.me/917314720200',
  email: 'care@citycarehospital.example',
  hours: 'Emergency & Pharmacy: Open 24/7 | OPD: Mon–Sat, 8:00 am – 8:00 pm',
  accreditation: 'NABH Accredited Hospital',
  /**
   * Drop an MP4 clip at public/videos/hero-hospital.mp4 and set this to
   * '/videos/hero-hospital.mp4' (or a verified HTTPS MP4 URL) to enable the hero video.
   * Falls back automatically to /images/hero-banner.jpg on error, mobile, or reduced motion.
   */
  heroVideoSrc: '/images/hero.mp4',
  parkingNote:
    'Covered patient parking at Gate 2 with wheelchair-friendly lobby access and dedicated ambulance bay at Gate 1.',
};

export const SPECIALTIES: Specialty[] = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    shortDescription:
      'Heart check-ups, ECG, echo tests, and treatment for blood pressure and chest pain.',
    annualStat: '48,000+ heart consultations annually',
    commonConditions: ['Chest pain', 'High blood pressure', 'Heart check-up', 'ECG'],
    icon: 'heart',
    opdDays: 'Mon – Sat',
    waitEstimate: 'Same-day ECG available',
    image: '/images/hero-banner.jpg',
    imageAlt: 'CityCare Hospital cardiology team consulting in the hospital wing',
  },
  {
    id: 'orthopaedics',
    name: 'Orthopaedics',
    shortDescription:
      'Care for joint pain, fractures, spine issues, sports injuries, and knee replacement.',
    annualStat: '32,000+ joint & spine visits annually',
    commonConditions: ['Knee pain', 'Fracture', 'Back pain', 'Joint replacement'],
    icon: 'bone',
    opdDays: 'Mon – Sat',
    waitEstimate: 'Digital X-ray on-site',
    image: '/images/hero-care.jpg',
    imageAlt: 'Orthopaedic specialist discussing recovery options with a patient',
  },
  {
    id: 'paediatrics',
    name: 'Paediatrics',
    shortDescription:
      'Child health, vaccinations, fever care, and newborn support in a calm clinic.',
    annualStat: '26,000+ child & newborn visits annually',
    commonConditions: ['Child fever', 'Vaccination', 'Newborn care', 'Asthma'],
    icon: 'baby',
    opdDays: 'Mon – Sun',
    waitEstimate: 'Dedicated child waiting area',
    image: '/images/doctor-paediatrics.jpg',
    imageAlt: 'CityCare Hospital paediatrician smiling in the children clinic',
  },
  {
    id: 'neurology',
    name: 'Neurology',
    shortDescription:
      'Evaluation and long-term care for migraines, stroke recovery, and nerve disorders.',
    annualStat: '18,500+ neurology consultations annually',
    commonConditions: ['Migraine', 'Stroke care', 'Dizziness', 'Memory concerns'],
    icon: 'brain',
    opdDays: 'Mon – Fri',
    waitEstimate: '24/7 stroke response team',
    image: '/images/hero-banner.jpg',
    imageAlt: 'Neurology specialists reviewing patient scans together',
  },
  {
    id: 'obstetrics',
    name: 'Women & Maternity',
    shortDescription:
      'Pregnancy guidance, safe delivery suites, postnatal care, and gynaecology check-ups.',
    annualStat: '4,200+ safe deliveries supported',
    commonConditions: ['Pregnancy care', 'Normal delivery', 'PCOS', 'Well-woman check'],
    icon: 'activity',
    opdDays: 'Mon – Sat',
    waitEstimate: 'Private birthing rooms',
    image: '/images/hero-care.jpg',
    imageAlt: 'Doctor speaking warmly with a family inside a private consultation room',
  },
  {
    id: 'oncology',
    name: 'Oncology',
    shortDescription:
      'Early cancer screening, medical oncology, day-care chemo, and family counselling.',
    annualStat: '6,500+ oncology care plans guided',
    commonConditions: ['Cancer screening', 'Second opinion', 'Chemotherapy'],
    icon: 'shield',
    opdDays: 'Mon – Sat',
    waitEstimate: 'Multidisciplinary review board',
    image: '/images/hero-banner.jpg',
    imageAlt: 'Oncology care team walking down the modern hospital corridor',
  },
  {
    id: 'general-medicine',
    name: 'General Medicine',
    shortDescription:
      'Primary care for diabetes, thyroid, seasonal infections, and preventive health plans.',
    annualStat: '62,000+ outpatient check-ups annually',
    commonConditions: ['Diabetes', 'Fever', 'Thyroid', 'Annual health check'],
    icon: 'stethoscope',
    opdDays: 'Mon – Sun',
    waitEstimate: 'Walk-in OPD slots daily',
    image: '/images/hero-care.jpg',
    imageAlt: 'Physician explaining lab results to a patient and family member',
  },
  {
    id: 'emergency',
    name: 'Emergency & Trauma',
    shortDescription:
      '24-hour triage, cardiac resuscitation, trauma bays, and GPS-equipped ambulances.',
    annualStat: 'Under 5-minute triage response 24/7',
    commonConditions: ['Severe chest pain', 'Accident', 'Breathing trouble', 'Stroke'],
    icon: 'siren',
    opdDays: 'Open 24/7',
    waitEstimate: 'Immediate triage on arrival',
    image: '/images/hero-banner.jpg',
    imageAlt: 'CityCare Hospital emergency wing lit cleanly at twilight',
  },
];

export const FEATURED_DOCTORS: Doctor[] = [
  {
    id: 'dr-rajesh-kulkarni',
    name: 'Dr. Rajesh Kulkarni',
    credentials: 'MBBS, MD (Medicine), DM (Cardiology)',
    specialty: 'Cardiology',
    experienceYears: 22,
    languages: ['English', 'Marathi', 'Hindi'],
    opdTimings: 'Mon–Fri, 10:00 am – 2:00 pm',
    location: 'Vijay Nagar Main Campus, Floor 2',
    rating: 4.9,
    reviewCount: 412,
    nextAvailable: 'Today, 12:30 pm',
    photo: '/images/doctor-cardiology.jpg',
    photoAlt: 'Dr. Rajesh Kulkarni, Senior Cardiologist at CityCare Hospital',
    bio: 'Focuses on preventive heart care, hypertension management, and minimally invasive angiography with a plain-language consultation approach.',
    insuranceAccepted: 'Cashless with 40+ TPAs & major insurers',
  },
  {
    id: 'dr-ananya-deshmukh',
    name: 'Dr. Ananya Deshmukh',
    credentials: 'MBBS, MD (Paediatrics), DCH',
    specialty: 'Paediatrics',
    experienceYears: 14,
    languages: ['English', 'Marathi', 'Hindi'],
    opdTimings: 'Mon–Sat, 9:30 am – 1:30 pm',
    location: 'Vijay Nagar Main Campus, Family Wing',
    rating: 4.8,
    reviewCount: 328,
    nextAvailable: 'Tomorrow, 9:45 am',
    photo: '/images/doctor-paediatrics.jpg',
    photoAlt: 'Dr. Ananya Deshmukh, Consultant Paediatrician at CityCare Hospital',
    bio: 'Supports newborns, children, and parents through routine immunizations, seasonal illnesses, allergy management, and developmental milestones.',
    insuranceAccepted: 'Cashless with 40+ TPAs & major insurers',
  },
  {
    id: 'dr-vikram-nair',
    name: 'Dr. Vikram Nair',
    credentials: 'MBBS, MS (Orthopaedics), Fellowship Joint Care',
    specialty: 'Orthopaedics',
    experienceYears: 17,
    languages: ['English', 'Hindi', 'Malayalam'],
    opdTimings: 'Mon–Sat, 4:00 pm – 7:30 pm',
    location: 'Vijay Nagar Main Campus, Floor 3',
    rating: 4.8,
    reviewCount: 276,
    nextAvailable: 'Today, 5:15 pm',
    photo: '/images/doctor-ortho.jpg',
    photoAlt: 'Dr. Vikram Nair, Orthopaedic Surgeon at CityCare Hospital',
    bio: 'Treats knee and hip arthritis, ligament injuries, and fracture recovery—prioritizing physiotherapy and conservative care before surgery.',
    insuranceAccepted: 'Cashless with 40+ TPAs & major insurers',
  },
];

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: 'healthy-heart',
    title: 'Healthy Heart Package',
    summary:
      'ECG, lipid profile, blood pressure check, and a consultation with our cardiology team.',
    priceLabel: '₹2,499',
    highlights: '18 tests + Cardiologist review',
    specialty: 'Cardiology',
    image: '/images/pkg-heart.jpg',
    imageAlt: 'Medical stethoscope beside a heart check-up display in a bright clinic',
  },
  {
    id: 'wellness-360',
    title: 'Wellness 360 Check',
    summary:
      'Complete blood count, diabetes, thyroid, liver, kidney panels, and physician guidance.',
    priceLabel: '₹3,999',
    highlights: '42 tests + Same-day reports',
    specialty: 'General Medicine',
    image: '/images/pkg-wellness.jpg',
    imageAlt: 'Healthy Indian couple stretching together in a bright sunlit home',
  },
  {
    id: 'women-screening',
    title: 'Women & Family Screening',
    summary:
      'Preventive iron, vitamin D, thyroid, bone health, and specialist screening tailored by age.',
    priceLabel: '₹2,999',
    highlights: '28 tests + Gynaecology consult',
    specialty: 'Women & Maternity',
    image: '/images/pkg-women.jpg',
    imageAlt: 'CityCare female doctor reviewing health checklist with a patient',
  },
];

export const WHY_CHOOSE_CARDS: BentoItem[] = [
  {
    id: 'nabh',
    value: 'NABH',
    label: 'Accredited Hospital',
    description: "Recognised Indian hospital safety and clinical quality protocols.",
    tone: 'primary',
    staggerClass: '',
  },
  {
    id: 'tpas',
    value: '40+',
    label: 'Cashless TPAs',
    description: 'Dedicated desk handling pre-authorization and insurance claims.',
    tone: 'blush',
    staggerClass: 'lg:mt-8',
  },
  {
    id: 'trauma',
    value: '24/7',
    label: 'Emergency & Trauma',
    description: 'Immediate triage, ICU readiness, and GPS-tracked ambulances.',
    tone: 'charcoal',
    staggerClass: 'lg:mt-14',
  },
  {
    id: 'nabl',
    value: 'NABL',
    label: 'Certified Lab',
    description: 'Accurate, quality-audited pathology and imaging reports.',
    tone: 'soft',
    staggerClass: 'lg:mt-4',
  },
  {
    id: 'years',
    value: '28+',
    label: 'Years Serving Indore',
    description: 'Established in 1998 as a calm, family-first multi-specialty centre.',
    tone: 'soft',
    staggerClass: '',
  },
  {
    id: 'rating',
    value: '4.8 / 5',
    label: 'Patient Satisfaction',
    description: 'Based on verified post-discharge feedback from families in 2026.',
    tone: 'white',
    staggerClass: 'lg:mt-8',
  },
  {
    id: 'team',
    value: '180+',
    label: 'Doctors & Nurses',
    description: 'Trained on standard treatment protocols and plain-language care.',
    tone: 'blush',
    staggerClass: 'lg:mt-14',
  },
  {
    id: 'procedures',
    value: '10,000+',
    label: 'Procedures Annually',
    description: 'Safe day-care, cardiac, orthopaedic, and maternity care every year.',
    tone: 'crimson',
    staggerClass: 'lg:mt-4',
  },
];

export const LEADERSHIP_QUOTE = {
  quote:
    'When a family walks into our hospital, clear answers should come before paperwork.',
  body:
    'Modern medicine works best when patients understand every test, every cost, and every next step in plain language. Across our departments in Indore, we combine evidence-based protocols with unhurried conversations so families never feel overwhelmed.',
  signOff: 'Take care,',
  name: 'Dr. Rajesh Kulkarni',
  role: 'Medical Director & Senior Cardiologist',
  photo: '/images/doctor-cardiology.jpg',
  photoAlt: 'Portrait of Dr. Rajesh Kulkarni, Medical Director at CityCare Hospital',
};

export const POPULAR_SEARCHES = [
  'Chest pain',
  'Knee pain',
  'Child fever',
  'Heart check-up',
];

export const AZ_CONDITIONS: AZCondition[] = [
  { letter: 'A', term: 'Annual health check', specialty: 'General Medicine' },
  { letter: 'A', term: 'Asthma care', specialty: 'Paediatrics' },
  { letter: 'B', term: 'Back pain', specialty: 'Orthopaedics' },
  { letter: 'B', term: 'Blood pressure', specialty: 'Cardiology' },
  { letter: 'C', term: 'Chest pain', specialty: 'Cardiology' },
  { letter: 'C', term: 'Cancer screening', specialty: 'Oncology' },
  { letter: 'C', term: 'Child fever', specialty: 'Paediatrics' },
  { letter: 'D', term: 'Diabetes management', specialty: 'General Medicine' },
  { letter: 'D', term: 'Dizziness', specialty: 'Neurology' },
  { letter: 'E', term: 'ECG & Echo testing', specialty: 'Cardiology' },
  { letter: 'F', term: 'Fracture care', specialty: 'Orthopaedics' },
  { letter: 'G', term: 'Gynaecology check-up', specialty: 'Women & Maternity' },
  { letter: 'H', term: 'Heart check-up', specialty: 'Cardiology' },
  { letter: 'I', term: 'Immunizations', specialty: 'Paediatrics' },
  { letter: 'J', term: 'Joint replacement', specialty: 'Orthopaedics' },
  { letter: 'K', term: 'Knee pain', specialty: 'Orthopaedics' },
  { letter: 'L', term: 'Lab & pathology', specialty: 'General Medicine' },
  { letter: 'M', term: 'Migraine clinic', specialty: 'Neurology' },
  { letter: 'M', term: 'Maternity suites', specialty: 'Women & Maternity' },
  { letter: 'N', term: 'Newborn care', specialty: 'Paediatrics' },
  { letter: 'O', term: 'Orthopaedic physio', specialty: 'Orthopaedics' },
  { letter: 'P', term: 'PCOS & hormones', specialty: 'Women & Maternity' },
  { letter: 'P', term: 'Pregnancy care', specialty: 'Women & Maternity' },
  { letter: 'R', term: 'Rehabilitation', specialty: 'Orthopaedics' },
  { letter: 'S', term: 'Stroke response', specialty: 'Neurology' },
  { letter: 'S', term: 'Second opinion', specialty: 'Oncology' },
  { letter: 'T', term: 'Thyroid clinic', specialty: 'General Medicine' },
  { letter: 'V', term: 'Vaccination drive', specialty: 'Paediatrics' },
  { letter: 'W', term: 'Well-woman check', specialty: 'Women & Maternity' },
];

export const EXCELLENCE_SLIDES: ExcellenceSlide[] = [
  {
    id: 'pre-visit-checklist',
    title: 'Before Your First Visit',
    category: 'Patient guidance',
    summary:
      'Carry past prescriptions, lab reports, photo ID, and your insurance e-card for a smooth check-in.',
    reviewedBy: 'Patient Care Desk',
    image: '/images/hero-care.jpg',
    imageAlt: 'Doctor explaining appointment details clearly to a patient and her family',
  },
  {
    id: 'quality-safety',
    title: 'Quality & Patient Safety',
    category: 'Clinical standards',
    summary:
      'Every department follows audited NABH protocols, infection-control rounds, and digital medication checks.',
    reviewedBy: 'Quality Assurance Team',
    image: '/images/hero-banner.jpg',
    imageAlt: 'CityCare Hospital specialists consulting together inside the glass atrium',
  },
  {
    id: 'cashless-admission',
    title: 'Cashless Admission Support',
    category: 'Insurance & billing',
    summary:
      'Our TPA helpdesk coordinates pre-authorization updates directly with 40+ insurers and families.',
    reviewedBy: 'Billing & Insurance Team',
    image: '/images/doctor-ortho.jpg',
    imageAlt: 'Senior orthopaedic surgeon smiling calmly in the hospital corridor',
  },
  {
    id: 'heart-awareness',
    title: 'Urgent Heart Warning Signs',
    category: 'Heart health',
    summary:
      'Learn when chest discomfort, arm pain, or breathlessness requires immediate 24/7 emergency care.',
    reviewedBy: 'Dr. Rajesh Kulkarni',
    image: '/images/doctor-cardiology.jpg',
    imageAlt: 'Dr. Rajesh Kulkarni in the cardiology department hallway',
  },
];

export const CASHLESS_PARTNERS = [
  'Star Health',
  'HDFC ERGO',
  'ICICI Lombard',
  'Niva Bupa',
  'Care Health',
  'Medi Assist TPA',
  'New India Assurance',
  'United India Insurance',
];

export const HEALTH_GUIDES: HealthGuide[] = [
  {
    id: 'prepare-opd-visit',
    category: 'Before your visit',
    title: 'What to bring for your first outpatient appointment',
    summary:
      'A quick checklist covering past prescriptions, lab reports, photo ID, and your health insurance e-card.',
    readTime: '3 min read',
    reviewedBy: 'Patient Care Desk',
  },
  {
    id: 'heart-warning-signs',
    category: 'Heart health',
    title: 'When chest discomfort needs emergency care right away',
    summary:
      'Learn the difference between routine acidity and urgent heart warning signs—and when to call 108 immediately.',
    readTime: '4 min read',
    reviewedBy: 'Dr. Rajesh Kulkarni',
  },
  {
    id: 'cashless-admission-steps',
    category: 'Insurance & billing',
    title: 'How cashless hospital admission works in 4 simple steps',
    summary:
      'Understand pre-authorization timelines, room-rent limits, and the documents needed at our TPA helpdesk.',
    readTime: '3 min read',
    reviewedBy: 'Billing & Insurance Team',
  },
];
