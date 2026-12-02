import React, { useState, useEffect, useRef } from 'react';
import AdvancedExperience from './AdvancedExperience';
import {
  GraduationCap,
  Globe,
  FileCheck,
  Compass,
  Building2,
  Briefcase,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  Phone,
  MapPin,
  MessageCircle,
  Menu,
  X,
  CheckCircle2,
  ShieldCheck,
  Users,
  BookOpen,
  Sparkles,
  Upload,
  Clock,
  FileText,
  Plane,
  Search,
  Send,
  AlertCircle,
  Handshake,
  ExternalLink,
  Navigation,
  Layers
} from 'lucide-react';

// ============================================================================
// VERIFIED BRAND CONFIGURATION (NO FABRICATED STATS, LOGOS, OR GUARANTEES)
// ============================================================================

const BRAND = {
  name: 'NORTHWAY EDUCATIONAL CONSULTANCY',
  shortName: 'NORTHWAY',
  primaryTagline: 'YOUR DREAM. OUR GUIDANCE. YOUR GLOBAL FUTURE.',
  secondaryTagline: 'Your Gateway to Global Opportunities.',
  address: 'Office 01, Khati Chowk, Gorakhpur, Fatehabad 125047, India',
  phoneDisplay: '+91 93508 40070',
  phoneHref: 'tel:+919350840070',
  whatsappHref: 'https://wa.me/919350840070',
  founderName: 'MR. SURAJ KATIRA',
  founderTitle: 'FOUNDER & DIRECTOR',
};

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Our Services' },
  { id: 'destinations', label: 'Study Destinations' },
  { id: 'process', label: 'Admission Process' },
  { id: 'founder', label: 'Founder' },
  { id: 'contact', label: 'Contact' },
];

// Curated High-Resolution Industry Photography
const MEDIA = {
  heroCampus: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2000&q=85',
  introLibrary: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
  introStudents: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80',
  parentSupport: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
  partnershipsHall: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80',
};

const SERVICES = [
  {
    num: '01',
    id: 'study-abroad',
    title: 'Study Abroad',
    icon: GraduationCap,
    bgImage: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=75',
    shortDesc: 'Explore international education opportunities, study destinations and academic pathways.',
    details: 'We assist students in evaluating global academic environments, understanding degree structures across countries, and aligning international study choices with long-term educational goals.',
    highlights: ['Destination comparison & academic fit', 'Undergraduate & postgraduate pathway guidance', 'Intake timelines & academic planning']
  },
  {
    num: '02',
    id: 'visa-guidance',
    title: 'Visa Guidance',
    icon: Globe,
    bgImage: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=75',
    shortDesc: 'Understand visa application requirements, documentation and relevant processes.',
    details: 'Navigating international student and work visa frameworks requires clarity and precision. We help applicants understand official documentation checklists, financial guidelines, and procedural timelines.',
    highlights: ['Document checklist orientation', 'Application form preparation guidance', 'Interview readiness & procedural awareness']
  },
  {
    num: '03',
    id: 'admission-assistance',
    title: 'Admission Assistance',
    icon: FileCheck,
    bgImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=75',
    shortDesc: 'Get guidance with admission requirements, application preparation and submission procedures.',
    details: 'From verifying academic eligibility to organizing transcripts and supporting statements, we provide structured assistance throughout the institutional admission cycle.',
    highlights: ['Eligibility & prerequisite review', 'Statement of purpose & resume structuring', 'Application tracking & follow-up guidance']
  },
  {
    num: '04',
    id: 'career-counselling',
    title: 'Career Counselling',
    icon: Compass,
    bgImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=75',
    shortDesc: 'Explore educational and professional pathways aligned with your interests and ambitions.',
    details: 'Making informed academic choices begins with understanding your strengths. Our personalised counselling sessions help students and parents evaluate courses in relation to evolving global industries.',
    highlights: ['One-on-one profile assessment', 'Course-to-career alignment', 'Guidance for students & parents']
  },
  {
    num: '05',
    id: 'university-applications',
    title: 'University Applications',
    icon: Building2,
    bgImage: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=900&q=75',
    shortDesc: 'Receive assistance with university research, course selection and application procedures.',
    details: 'We support students in researching accredited institutions, comparing curricula, and preparing thorough, well-organised university applications tailored to each institution’s standards.',
    highlights: ['Structured course & institution research', 'Application portal & deadline management', 'Offer letter review & next-step planning']
  },
  {
    num: '06',
    id: 'overseas-job',
    title: 'Overseas Job Consultancy',
    icon: Briefcase,
    bgImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=75',
    shortDesc: 'Explore international employment pathways and relevant recruitment and work-authorisation requirements.',
    details: 'For aspiring professionals looking beyond borders, we provide transparent guidance on international employment landscapes, documentation readiness, and applicable work-authorisation procedures.',
    highlights: ['International career pathway orientation', 'CV & professional profile alignment', 'Work-authorisation process awareness']
  }
];

const DESTINATIONS = [
  {
    id: 'uk',
    shortLabel: 'UK',
    name: 'United Kingdom',
    region: 'Europe & Commonwealth',
    mapCoords: { x: 472, y: 158 },
    tagline: 'Centuries of Academic Heritage & Research Excellence',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
    shortDesc: 'Home to historic institutions, focused degree durations, and globally recognised academic standards.',
    overview: 'The United Kingdom offers a distinguished higher education tradition combining classical scholarship with modern research-led teaching. Students from around the world explore the UK for its structured undergraduate and postgraduate programmes across business, engineering, law, humanities, and healthcare.',
    academicHighlights: [
      'Structured 3-year undergraduate and 1-year taught postgraduate degree frameworks in many disciplines.',
      'Emphasis on independent research, critical thinking, and academic mentorship.',
      'Multicultural campus environments across England, Scotland, Wales, and Northern Ireland.'
    ],
    admissionConsiderations: [
      'Academic transcripts, English language proficiency (such as IELTS/PTE where required), and a well-crafted personal statement.',
      'Understanding UCAS timelines for undergraduate courses and direct institutional portals for postgraduate study.',
      'Compliance with official UK student visa financial and documentation requirements.'
    ],
    northwaySupport: 'Northway assists students in researching suitable UK programmes, organizing academic documentation, preparing applications, and understanding the official UK student visa process transparently.'
  },
  {
    id: 'canada',
    shortLabel: 'CANADA',
    name: 'Canada',
    region: 'North America',
    mapCoords: { x: 245, y: 152 },
    tagline: 'Welcoming Campuses & Practical Academic Pathways',
    image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1200&q=80',
    shortDesc: 'Known for diverse public colleges, research universities, and safe, inclusive student cities.',
    overview: 'Canada is a prominent destination for international students seeking high academic standards paired with practical, career-oriented learning. Its public universities and colleges offer degrees, diplomas, and postgraduate certificates across technology, management, sciences, and skilled trades.',
    academicHighlights: [
      'Wide range of degree, diploma, and co-operative education options.',
      'Strong focus on applied research, laboratory training, and industry-relevant curricula.',
      'Inclusive, multicultural cities offering a supportive environment for international learners.'
    ],
    admissionConsiderations: [
      'Academic records, recognised language test scores, and programme-specific prerequisites.',
      'Early planning for major intakes (Fall, Winter, and Spring) to meet institutional deadlines.',
      'Thorough preparation of study permit documentation in accordance with current Canadian immigration guidelines.'
    ],
    northwaySupport: 'We guide students through comparing Canadian provinces and programmes, preparing complete admission files, and understanding official study permit documentation requirements.'
  },
  {
    id: 'australia',
    shortLabel: 'AUSTRALIA',
    name: 'Australia',
    region: 'Oceania',
    mapCoords: { x: 865, y: 392 },
    tagline: 'Innovation-Driven Education & Global Outlook',
    image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=80',
    shortDesc: 'Renowned for modern campuses, research innovation, and vibrant international student communities.',
    overview: 'Australia combines a globally respected higher education framework with a high standard of student support. Its universities and vocational institutions are recognised for strengths in engineering, health sciences, business, environmental studies, and information technology.',
    academicHighlights: [
      'Australian Qualifications Framework (AQF) ensuring consistent national educational standards.',
      'Modern campus infrastructure with strong emphasis on innovation and applied projects.',
      'Diverse student communities in cities such as Melbourne, Sydney, Brisbane, Perth, and Adelaide.'
    ],
    admissionConsiderations: [
      'Verification of academic equivalency, English language proficiency, and Genuine Student requirements.',
      'Understanding Confirmation of Enrolment (CoE) and Overseas Student Health Cover (OSHC) procedures.',
      'Careful organisation of financial and academic documentation for student visa assessment.'
    ],
    northwaySupport: 'Northway provides structured counselling on Australian course selection, application preparation, and transparent orientation on official student visa documentation.'
  },
  {
    id: 'usa',
    shortLabel: 'USA',
    name: 'United States',
    region: 'North America',
    mapCoords: { x: 225, y: 215 },
    tagline: 'Unmatched Academic Flexibility & Research Scale',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80',
    shortDesc: 'Expansive choice of research universities, liberal arts colleges, and interdisciplinary degrees.',
    overview: 'The United States hosts one of the largest and most diverse higher education ecosystems in the world. Students value the American system for its academic flexibility, interdisciplinary course structures, and extensive research facilities across STEM, business, arts, and social sciences.',
    academicHighlights: [
      'Flexible curriculum allowing students to explore electives, majors, and minors.',
      'Extensive research infrastructure and campus-based extracurricular ecosystems.',
      'Broad spectrum of public research universities, private institutions, and community colleges.'
    ],
    admissionConsiderations: [
      'Holistic application review including academic transcripts, essays, recommendations, and standardized tests where applicable.',
      'Understanding I-20 issuance, SEVIS registration, and F-1 student visa interview preparation.',
      'Planning well in advance for Fall and Spring admission cycles.'
    ],
    northwaySupport: 'We help students shortlist suitable US institutions, organize holistic application components, and prepare systematically for official F-1 visa procedures.'
  },
  {
    id: 'europe',
    shortLabel: 'EUROPE',
    name: 'Europe',
    region: 'Continental Europe',
    mapCoords: { x: 540, y: 175 },
    tagline: 'Rich Cultural Heritage & Diverse Academic Systems',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80',
    shortDesc: 'Access to historic European universities, English-taught programmes, and cross-cultural exposure.',
    overview: 'Europe encompasses a wide variety of higher education destinations—including Germany, Ireland, France, the Netherlands, Italy, and Nordic nations—offering both traditional and modern English-taught programmes across engineering, design, hospitality, and business.',
    academicHighlights: [
      'Bologna Process alignment supporting internationally recognised Bachelor’s and Master’s degrees.',
      'Growing availability of English-taught programmes alongside rich linguistic and cultural diversity.',
      'Strong traditions in engineering, applied sciences, arts, and international management.'
    ],
    admissionConsiderations: [
      'Country-specific academic recognition procedures, application portals, and language requirements.',
      'Understanding national student visa and residence permit documentation for each European state.',
      'Early planning for accommodation, health insurance, and blocked-account or financial guidelines where applicable.'
    ],
    northwaySupport: 'Northway helps students compare European study destinations, understand country-specific admission prerequisites, and navigate documentation requirements with clarity.'
  },
  {
    id: 'new-zealand',
    shortLabel: 'NEW ZEALAND',
    name: 'New Zealand',
    region: 'Oceania',
    mapCoords: { x: 965, y: 428 },
    tagline: 'Student-Centred Learning & Quality of Life',
    image: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&q=80',
    shortDesc: 'Focused academic support, practical research, and a peaceful, scenic study environment.',
    overview: 'New Zealand offers a student-focused education system modelled on high international standards. Known for personalised teaching, practical learning, and a safe environment, it attracts learners interested in agriculture, hospitality, business, IT, and environmental sciences.',
    academicHighlights: [
      'New Zealand Qualifications Framework (NZQF) maintaining strict academic quality assurance.',
      'Supportive faculty-to-student ratios encouraging interactive and practical learning.',
      'Safe, welcoming communities with an exceptional natural environment.'
    ],
    admissionConsiderations: [
      'Academic transcripts, English proficiency verification, and course-specific eligibility.',
      'Understanding Offer of Place procedures and official student visa financial guidelines.',
      'Organising medical, character, and tuition documentation in line with Immigration New Zealand requirements.'
    ],
    northwaySupport: 'We assist prospective students with programme research, application organisation, and clear guidance on New Zealand’s official student visa documentation process.'
  }
];


/* ============================================================================
   NORTHWAY COUNTRY DISCOVERY — VISUAL TRAVEL GUIDE DATA
   ============================================================================ */
const COUNTRY_EXPERIENCE = {
  uk: {
    flag:'🇬🇧', capital:'London', continent:'Europe', currency:'Pound sterling (GBP)',
    language:'English is predominant; Welsh, Scottish Gaelic and Irish also have official status in parts of the UK',
    population:'≈69M', timezone:'Multiple UK time zones', area:'≈243,000 km²', dial:'+44',
    landmark:'Big Ben & the Palace of Westminster',
    storyTitle:'AN ISLAND STORY WRITTEN IN STONE, SEA AND SCHOLARSHIP',
    story:'Britain’s story stretches from prehistoric monuments and Roman roads to medieval castles, industrial cities and a modern multicultural society. Its universities, museums and historic streets sit alongside a creative culture that continues to evolve. For a visitor, the magic is often in the contrast: centuries-old architecture beside contemporary neighbourhoods, royal heritage beside independent music and food scenes, and dramatic countryside within reach of major cities.',
    culture:['Royal and civic traditions','Literature, theatre and live music','Football and cricket culture','Historic pubs, markets and afternoon tea','Multicultural city life'],
    etiquette:['Queue politely and respect personal space.','Be punctual for appointments.','Use polite greetings in formal settings.','Follow local rules around photography and heritage sites.'],
    food:[['Fish & chips','Across the UK','A classic takeaway tradition associated with British coastal and urban life.'],['Sunday roast','Across the UK','A long-running family meal built around roasted meat or a vegetarian alternative, vegetables and gravy.'],['Cornish pasty','Cornwall','A portable pastry with deep roots in Cornish working culture.'],['Full English breakfast','Across England','A hearty breakfast tradition with many regional variations.']],
    history:[['Prehistory','Ancient Britain','Stonehenge and other prehistoric landscapes reveal sophisticated communities long before written records.'],['43 CE','Roman Britain','The Roman conquest transformed parts of Britain through roads, towns, forts and trade networks.'],['1066','Norman Conquest','The Norman victory reshaped England’s monarchy, castles, landholding and architecture.'],['1215','Magna Carta','The charter became a landmark in the long development of constitutional ideas and limits on royal power.'],['18th–19th centuries','Industrial Revolution','Britain became a centre of industrialisation, transforming cities, manufacturing, transport and global trade.'],['20th–21st centuries','Modern United Kingdom','The UK experienced two world wars, decolonisation, major social change and the growth of a highly diverse modern society.']],
    places:[['London','Capital & history','Westminster, Tower Bridge, museums and neighbourhood culture.'],['Edinburgh','History & festivals','Castle, Old Town and a celebrated cultural calendar.'],['Oxford','Academic heritage','Historic colleges, libraries and riverside scenery.'],['Bath','Roman & Georgian heritage','Roman Baths and elegant Georgian architecture.'],['York','Medieval history','City walls, York Minster and atmospheric historic streets.'],['Lake District','Nature','Lakes, mountains, villages and literary heritage.'],['Scottish Highlands','Adventure','Dramatic landscapes, lochs, castles and outdoor experiences.'],['Cornwall','Coast & culture','Cliffs, beaches, fishing villages and the Cornish landscape.'],['Liverpool','Music & maritime history','Waterfront heritage and the story of The Beatles.'],['Cambridge','Academic heritage','Historic colleges, river punting and university traditions.']],
    gallery:['https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1529655683826-8c5e0f8a1c3f?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&w=1400&q=82'],
    galleryLabels:['London skyline','Westminster','Historic architecture','English countryside','Coastal landscape','Lake District mood','Scottish Highlands','Ancient woodland','Sunset landscape','Historic city detail'],
    itinerary:['London — Westminster, museums & Thames','Oxford/Cambridge — academic heritage','Bath & Cotswolds — architecture and countryside','York — medieval centre','Edinburgh — Old Town & castle','Highlands — lochs and mountain scenery','Liverpool — maritime & music history']
  },
  canada: {
    flag:'🇨🇦', capital:'Ottawa', continent:'North America', currency:'Canadian dollar (CAD)',
    language:'English and French are the official languages of Canada', population:'≈41M', timezone:'Multiple time zones', area:'≈9.98M km²', dial:'+1',
    landmark:'Parliament Hill / Canadian Rockies',
    storyTitle:'A VAST COUNTRY WHERE CULTURE MEETS THE WILD',
    story:'Canada’s story begins with Indigenous nations whose societies, languages and relationships with the land long predate European settlement. French and British colonial histories, confederation, immigration and the growth of provinces and territories shaped the modern country. Today, visitors encounter historic cities, Indigenous cultural experiences, multicultural neighbourhoods, Atlantic coastlines, prairie landscapes and immense mountain wilderness.',
    culture:['First Nations, Inuit and Métis cultures','English-French bilingual heritage','Multicultural urban communities','Ice hockey and winter traditions','Outdoor and national-park culture'],
    etiquette:['Respect Indigenous cultural sites and community guidance.','Dress for rapidly changing weather in many regions.','Be considerate of wildlife and maintain distance.','Tipping is customary in many service settings.'],
    food:[['Poutine','Quebec','Fries, cheese curds and gravy became a beloved Canadian comfort food.'],['Butter tart','Ontario & beyond','A classic sweet pastry with many family and regional variations.'],['Nanaimo bar','British Columbia','A layered no-bake dessert associated with Nanaimo.'],['Atlantic seafood','Atlantic Canada','Coastal communities are celebrated for lobster, mussels and other seafood.']],
    history:[['Thousands of years ago','Indigenous civilizations','First Nations and Inuit societies developed distinct languages, governance, economies and cultural traditions across the land.'],['16th–17th centuries','French exploration & settlement','French exploration and settlement expanded through the St. Lawrence and Great Lakes regions.'],['1763','British rule expands','The Treaty of Paris transferred French territories in North America to Britain after the Seven Years’ War.'],['1867','Confederation','The Dominion of Canada was created with four founding provinces under the British North America Act.'],['1870–1905','Westward expansion','Manitoba, British Columbia, the territories, Saskatchewan and Alberta were incorporated into the developing federation.'],['1949–1999','Modern federation','Newfoundland joined in 1949 and Nunavut was created in 1999, completing major stages of Canada’s modern territorial story.']],
    places:[['Toronto','City & culture','Canada’s largest city, with diverse neighbourhoods, museums and waterfront views.'],['Vancouver','City & nature','A Pacific city framed by mountains and ocean.'],['Montreal','Culture & food','French-Canadian culture, festivals, architecture and a celebrated food scene.'],['Quebec City','Historic heritage','Old Québec, fortifications and distinctive French colonial architecture.'],['Ottawa','Capital & museums','Parliament Hill, national museums and the Rideau Canal.'],['Banff','Mountain wilderness','Rocky Mountain scenery, lakes and outdoor adventures.'],['Jasper','Nature','Wide mountain landscapes, wildlife and dark-sky experiences.'],['Niagara Falls','Natural attraction','One of North America’s most recognisable waterfalls.'],['Whistler','Adventure','Mountain sports, forests and year-round outdoor activities.'],['Prince Edward Island','Coastal escape','Red cliffs, beaches, seafood and literary heritage.']],
    gallery:['https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1519832979-6fa011b87667?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&w=1400&q=82'],
    galleryLabels:['Canadian cityscape','Toronto architecture','Rocky Mountains','Lake landscape','Mountain panorama','Banff region','Jasper region','Waterfall experience','Outdoor adventure','Coastal Canada'],
    itinerary:['Toronto — city & culture','Niagara — waterfall day','Ottawa — capital & museums','Montreal — food & culture','Quebec City — old town','Banff — Rockies','Jasper — wilderness','Vancouver — Pacific coast']
  },
  australia: {
    flag:'🇦🇺', capital:'Canberra', continent:'Oceania', currency:'Australian dollar (AUD)',
    language:'English is the predominant language', population:'≈27M', timezone:'Multiple Australian time zones', area:'≈7.69M km²', dial:'+61',
    landmark:'Sydney Opera House / Uluru',
    storyTitle:'AN ANCIENT CONTINENT WITH A MODERN, OCEAN-FACING SPIRIT',
    story:'Australia is shaped by one of the world’s oldest continuous cultures, extraordinary biodiversity, vast landscapes and a comparatively young modern state. First Nations peoples have cared for Country for tens of thousands of years. European colonisation, migration, gold-rush expansion and federation transformed the continent, while contemporary Australia has become one of the world’s most culturally diverse societies.',
    culture:['First Nations cultures and Country','Multicultural cities','Beach and outdoor lifestyle','Australian sport and arts','Strong café and food culture'],
    etiquette:['Respect Traditional Custodians and cultural protocols.','Do not enter restricted Indigenous sites without permission.','Take sun, heat and water safety seriously.','Protect wildlife and follow park rules.'],
    food:[['Meat pie','Across Australia','A classic savoury pastry found in bakeries, sporting grounds and cafés.'],['Barramundi','Northern Australia','A popular native fish often featured in contemporary Australian cuisine.'],['Pavlova','Australia & New Zealand','A meringue-based dessert central to a long-running trans-Tasman food debate.'],['Lamington','Australia','Sponge cake coated in chocolate and coconut, a familiar Australian sweet.']],
    history:[['65,000+ years ago','First Nations Australia','Traditional Owners developed deep cultural, ecological and spiritual relationships with Country across the continent.'],['1770','Cook’s voyage','James Cook charted the east coast and claimed it for Britain, within a much older Indigenous history.'],['1788','First Fleet & colony','The First Fleet established a British penal colony at Port Jackson in New South Wales.'],['1850s','Gold rush era','Gold discoveries accelerated migration, urban growth, infrastructure and economic change.'],['1901','Federation','The six colonies federated to form the Commonwealth of Australia.'],['20th–21st centuries','Modern multicultural Australia','War, migration, industrial growth, Indigenous recognition movements and global connections shaped contemporary Australia.']],
    places:[['Sydney','Harbour city','Opera House, Harbour Bridge, beaches and a major cultural scene.'],['Melbourne','Food & culture','Laneways, galleries, sport, coffee and contemporary arts.'],['Great Barrier Reef','Marine wonder','Coral ecosystems, islands and marine experiences.'],['Uluru','Sacred landscape','A globally recognised sandstone monolith with profound Anangu cultural significance.'],['Great Ocean Road','Coastal road trip','Cliffs, beaches, rainforest and the Twelve Apostles.'],['Tasmania','Wilderness','World Heritage landscapes, historic sites and distinctive wildlife.'],['Kakadu','Nature & culture','Wetlands, rock art and rich Aboriginal cultural heritage.'],['Perth','Western coast','Indian Ocean beaches, urban parks and access to Western Australian landscapes.'],['Brisbane','River city','Warm climate, arts, food and access to Queensland attractions.'],['Kangaroo Island','Wildlife','A major nature destination with distinctive Australian wildlife.']],
    gallery:['https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d4?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1545048702-79362596cdc9?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1494233892892-84542a694e72?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&w=1400&q=82'],
    galleryLabels:['Sydney harbour','Sydney skyline','Coastal Australia','Urban architecture','Australian culture','Natural landscape','Beach escape','Outback mood','National-park scenery','Wild landscape'],
    itinerary:['Sydney — harbour & beaches','Blue Mountains — nature','Melbourne — food & culture','Great Ocean Road — coastal drive','Uluru — Red Centre','Cairns — reef gateway','Great Barrier Reef — marine day','Brisbane/Gold Coast — Queensland']
  },
  usa: {
    flag:'🇺🇸', capital:'Washington, D.C.', continent:'North America', currency:'US dollar (USD)',
    language:'English is predominant; the United States has no single federally designated official language', population:'≈340M', timezone:'Multiple time zones', area:'≈9.83M km²', dial:'+1',
    landmark:'Statue of Liberty / Grand Canyon',
    storyTitle:'A CONTINENT-SIZED COLLECTION OF STORIES',
    story:'The United States contains an enormous range of landscapes and histories. Indigenous nations shaped the continent long before European colonisation. Colonial settlements, revolution, westward expansion, immigration, industrialisation, civil rights movements and technological innovation all contributed to the modern American story. For travellers, that history is visible in monuments and museums as well as in music, food, architecture and national parks.',
    culture:['Indigenous nations and cultures','Immigrant communities','Music traditions from jazz to hip-hop','Film, sports and popular culture','Regional food identities'],
    etiquette:['Tipping is customary in many service settings.','Respect personal space and local rules.','National parks have strict conservation guidance.','Cultural norms vary significantly by region.'],
    food:[['Barbecue','Regional','Distinct regional styles make barbecue a major part of American food culture.'],['New York pizza','New York','A globally recognised city food with a strong local identity.'],['Southern gumbo','Louisiana','A rich dish reflecting Louisiana’s layered cultural history.'],['Thanksgiving foods','Nationwide','A major family and cultural tradition with regional variations.']],
    history:[['Pre-contact','Indigenous nations','Hundreds of Indigenous nations developed diverse societies, economies, languages and political traditions.'],['1600s–1700s','Colonial America','European colonies developed along the Atlantic coast, with complex relationships and conflicts involving Indigenous peoples.'],['1776','Declaration of Independence','Thirteen colonies declared independence from Great Britain.'],['1787–1789','Constitutional era','The Constitution established the federal framework of the United States and the new government began operating.'],['1861–1865','Civil War','The Civil War transformed the Union and ended legal slavery, followed by a difficult Reconstruction era.'],['20th–21st centuries','Modern America','Industrialisation, world wars, civil rights, mass immigration, technological innovation and cultural change reshaped the nation.']],
    places:[['New York City','Urban icon','Museums, Broadway, neighbourhoods, skyline and the Statue of Liberty.'],['Washington, D.C.','History & government','National monuments, museums and the centre of federal government.'],['Grand Canyon','Natural wonder','A vast geological landscape carved by the Colorado River.'],['Los Angeles','Film & culture','Hollywood, beaches, museums and a huge creative economy.'],['San Francisco','Bay city','Golden Gate views, neighbourhood culture and Pacific scenery.'],['New Orleans','Music & food','Jazz heritage, Creole culture and distinctive architecture.'],['Yellowstone','National park','Geothermal features, wildlife and dramatic landscapes.'],['Las Vegas','Entertainment','Entertainment, design, hospitality and desert landscapes.'],['Chicago','Architecture & food','Lakefront skyline, architecture and deep cultural history.'],['Hawai‘i','Island culture & nature','Volcanic landscapes, ocean experiences and rich Native Hawaiian heritage.']],
    gallery:['https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=82'],
    galleryLabels:['New York','Urban America','City skyline','San Francisco','American landscape','Coastal America','Desert journey','Mountain landscape','National parks','Grand landscapes'],
    itinerary:['New York — iconic city','Washington — museums & monuments','Philadelphia — early American history','Chicago — architecture & food','New Orleans — music & culture','Grand Canyon — nature','Los Angeles — film & coast','San Francisco — Bay & culture']
  },
  europe: {
    flag:'🇪🇺', capital:'Brussels (EU institutions)', continent:'Europe', currency:'Euro in many countries; national currencies vary',
    language:'Hundreds of languages across Europe', population:'≈740M', timezone:'Multiple time zones', area:'≈10.2M km²', dial:'Varies by country',
    landmark:'European historic cities & heritage landscapes',
    storyTitle:'A CONTINENT WHERE EVERY BORDER OPENS ANOTHER STORY',
    story:'Europe is best understood as a collection of distinct countries rather than a single culture. Ancient civilisations, Roman networks, medieval kingdoms, Renaissance cities, scientific revolutions, industrialisation and modern European integration left layers of history across the continent. A short journey can move from one language, cuisine and architectural tradition to another, making Europe uniquely rich for cultural discovery.',
    culture:['Deep regional diversity','Museums and performing arts','Historic city centres','Distinct culinary traditions','European festivals and public squares'],
    etiquette:['Check country-specific customs before travelling.','Public transport etiquette varies by city.','Respect religious and historic sites.','Carry appropriate identification and follow local regulations.'],
    food:[['Italian regional cuisine','Italy','Regional recipes and local ingredients define Italian culinary identity.'],['French pastries','France','Baking and pastry traditions are deeply woven into French food culture.'],['Paella','Spain','A rice dish strongly associated with Valencia and Spanish culinary identity.'],['German breads & sausages','Germany','Regional bread and sausage traditions vary widely across Germany.']],
    history:[['Ancient era','Greece, Rome & many cultures','Classical Greek, Roman, Celtic, Germanic and other societies shaped European languages, law, philosophy and institutions.'],['Medieval period','Kingdoms & cities','Christian kingdoms, Islamic Iberia, Byzantine influence and expanding trade cities shaped medieval Europe.'],['14th–17th centuries','Renaissance & scientific change','Art, printing, exploration and new scientific ideas transformed European intellectual life.'],['18th–19th centuries','Revolutions & industrialisation','Political revolutions and industrialisation changed states, cities, economies and social structures.'],['1914–1945','World wars','Two world wars transformed borders, societies and global power relationships.'],['1945–today','European integration','Post-war reconstruction led to new forms of cooperation, including the European Union, alongside continued national identities.']],
    places:[['Paris','Art & architecture','Museums, boulevards, cuisine and iconic landmarks.'],['Rome','Ancient history','Colosseum, Roman Forum, Vatican heritage and layered city history.'],['Barcelona','Architecture & culture','Gaudí, Mediterranean life and distinctive Catalan culture.'],['Amsterdam','Canals & museums','Canals, cycling culture and world-class art collections.'],['Prague','Historic city','Old Town, castle views and Central European architecture.'],['Swiss Alps','Mountain escape','Lakes, villages and dramatic Alpine scenery.'],['Santorini','Island landscape','Caldera views, villages and Aegean scenery.'],['Vienna','Music & imperial heritage','Palaces, classical music and cafés.'],['Iceland','Nature & adventure','Volcanic landscapes, waterfalls and geothermal experiences.'],['Scotland','Heritage & wilderness','Castles, highlands, islands and literary history.']],
    gallery:['https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=82'],
    galleryLabels:['Paris','European city','Architecture','Historic Europe','Rome','Mediterranean','European culture','Alpine mood','Mountain scenery','Countryside'],
    itinerary:['Paris — art & history','Amsterdam — canals & museums','Rome — ancient world','Florence — Renaissance','Barcelona — architecture','Swiss Alps — mountains','Vienna — music & palaces','Prague — old city']
  },
  'new-zealand': {
    flag:'🇳🇿', capital:'Wellington', continent:'Oceania', currency:'New Zealand dollar (NZD)',
    language:'English, Māori and New Zealand Sign Language have official status', population:'≈5.3M', timezone:'New Zealand Time', area:'≈268,000 km²', dial:'+64',
    landmark:'Milford Sound / Aoraki Mount Cook',
    storyTitle:'ISLANDS OF MOUNTAINS, OCEANS AND LIVING MĀORI HERITAGE',
    story:'New Zealand’s identity is inseparable from its Māori heritage, dramatic geography and relatively recent waves of migration. Polynesian settlement established deep cultural roots, followed by European contact, the Treaty of Waitangi and the development of a modern nation. Today the country is celebrated for outdoor landscapes, adventure travel, film locations, food and a strong connection to nature.',
    culture:['Māori language and traditions','Whānau and community values','Outdoor adventure culture','Pacific and European influences','Rugby and sporting traditions'],
    etiquette:['Learn and pronounce Māori place names respectfully.','Follow conservation rules and leave natural areas as you found them.','Respect marae and cultural spaces.','Weather can change quickly; plan outdoor activities carefully.'],
    food:[['Hāngi','Māori tradition','Food cooked using heated earth ovens, representing an important cultural food experience.'],['Pavlova','Trans-Tasman tradition','A meringue dessert strongly associated with both Australia and New Zealand.'],['Green-lipped mussels','Coastal cuisine','A well-known New Zealand seafood product.'],['Meat pie','Everyday food','A popular savoury pastry found throughout the country.']],
    history:[['13th–14th centuries','Polynesian settlement','Māori ancestors settled Aotearoa and developed distinct iwi, hapū, language and cultural traditions.'],['1642','European contact','Abel Tasman recorded European contact with Aotearoa, though sustained settlement came later.'],['1840','Treaty of Waitangi','The Treaty became a foundational document in the relationship between Māori and the British Crown, with enduring historical significance.'],['19th century','Colonisation & settlement','European settlement expanded alongside conflict, land pressures and major social and economic change.'],['20th century','Nation-building','New Zealand developed a distinctive national identity through political reform, migration, war service and social policy.'],['Modern era','Bicultural & multicultural identity','Māori cultural revitalisation, Pacific communities and global migration continue to shape contemporary New Zealand.']],
    places:[['Auckland','Harbour city','Volcanic landscapes, islands, food and a major multicultural population centre.'],['Wellington','Capital & culture','Museums, waterfront, creative industries and political history.'],['Queenstown','Adventure','Mountains, lakes and a huge range of outdoor activities.'],['Milford Sound','Fiordland','Waterfalls, cliffs and one of the country’s most famous scenic journeys.'],['Rotorua','Māori culture & geothermal','Geothermal landscapes and important cultural experiences.'],['Aoraki / Mount Cook','Alpine landscape','Glaciers, mountains and some of New Zealand’s clearest skies.'],['Christchurch','Garden city','Rebuilding, gardens and a gateway to the South Island.'],['Waiheke Island','Island escape','Beaches, vineyards and coastal scenery near Auckland.'],['Abel Tasman','Coastal nature','Golden beaches, forest and walking/kayaking experiences.'],['Dunedin','Heritage & wildlife','Scottish-influenced heritage, wildlife and dramatic southern coastline.']],
    gallery:['https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=82','https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&w=1400&q=82'],
    galleryLabels:['New Zealand coast','Alpine scenery','Island landscape','Adventure landscape','Lake country','Southern Alps','Mountain wilderness','Green landscapes','Forest','Coastal escape'],
    itinerary:['Auckland — city & islands','Rotorua — geothermal & culture','Wellington — museums & waterfront','Christchurch — gardens','Queenstown — adventure','Aoraki/Mount Cook — mountains','Milford Sound — fiordland','Abel Tasman — coast']
  }
};


/* ============================================================================
   NORTHWAY VERIFIED VISA PATHWAYS — country-specific, source-linked
   Key discovery pathways only; always verify current rules with the official authority.
*/
const VISA_OPTIONS = {
  uk: {
    officialSource: 'https://www.gov.uk/browse/visas-immigration',
    note: 'UK immigration routes are purpose-specific. Always check the current GOV.UK route before applying.',
    visas: [
      { name:'Student visa', category:'Study', icon:'🎓', description:'For eligible further or higher education courses with a licensed student sponsor.', source:'https://www.gov.uk/student-visa' },
      { name:'Child Student visa', category:'Study', icon:'🎒', description:'For eligible children studying at an independent school in the UK.', source:'https://www.gov.uk/child-student-visa' },
      { name:'Short-term study visa', category:'Study', icon:'📚', description:'For eligible English-language study for a limited period.', source:'https://www.gov.uk/study-visit-visa' },
      { name:'Standard Visitor', category:'Tourism', icon:'✈️', description:'For tourism, visiting family or friends, eligible business activities and permitted short study.', source:'https://www.gov.uk/standard-visitor' },
      { name:'Skilled Worker visa', category:'Work', icon:'💼', description:'For eligible jobs with an approved UK employer and the required sponsorship and eligibility.', source:'https://www.gov.uk/skilled-worker-visa' },
      { name:'Health and Care Worker visa', category:'Work', icon:'🩺', description:'A work route for eligible health and social care professionals and qualifying roles.', source:'https://www.gov.uk/health-care-worker-visa' },
      { name:'Graduate visa', category:'Work', icon:'🎓', description:'For eligible graduates who have successfully completed an eligible UK course.', source:'https://www.gov.uk/graduate-visa' },
      { name:'Global Talent visa', category:'Work', icon:'⭐', description:'For eligible leaders or potential leaders in academia/research, arts and culture, or digital technology.', source:'https://www.gov.uk/global-talent' },
      { name:'Family visa', category:'Family', icon:'👨‍👩‍👧', description:'For eligible people who want to live with a qualifying family member in the UK for more than 6 months.', source:'https://www.gov.uk/uk-family-visa' },
      { name:'UK Ancestry visa', category:'Work', icon:'🌳', description:'A route for eligible Commonwealth and certain other applicants with qualifying UK ancestry.', source:'https://www.gov.uk/ancestry-visa' }
    ]
  },
  canada: {
    officialSource: 'https://www.canada.ca/en/immigration-refugees-citizenship/services.html',
    note: 'Canada distinguishes permits from entry documents; a study or work permit is not itself a visa for entry in every case.',
    visas: [
      { name:'Study permit', category:'Study', icon:'🎓', description:'For eligible international students studying in Canada; approval may also result in the required visitor visa or eTA depending on the passport.', source:'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html' },
      { name:'Visitor visa (TRV)', category:'Tourism', icon:'✈️', description:'A temporary resident visa used by many travellers to visit Canada; eligibility depends on nationality and travel circumstances.', source:'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/visitor-visa.html' },
      { name:'eTA', category:'Tourism', icon:'🛫', description:'Electronic travel authorization for eligible visa-exempt travellers flying to Canada.', source:'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta.html' },
      { name:'Transit visa', category:'Transit', icon:'🚉', description:'For eligible travellers who need a visa to transit through a Canadian airport.', source:'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/transit-visa.html' },
      { name:'Super Visa', category:'Family', icon:'👪', description:'For eligible parents and grandparents of Canadian citizens or permanent residents.', source:'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/super-visa.html' },
      { name:'Work permit', category:'Work', icon:'💼', description:'Temporary work authorization, including employer-specific and open work permit pathways where eligible.', source:'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada.html' },
      { name:'Post-Graduation Work Permit', category:'Work', icon:'🚀', description:'A work-permit pathway for eligible graduates of eligible Canadian programs.', source:'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work-after-graduation.html' },
      { name:'Express Entry', category:'Residency', icon:'🏠', description:'A system used to manage applications for certain economic permanent-residence programs.', source:'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html' },
      { name:'Provincial Nominee Program', category:'Residency', icon:'📍', description:'Provincial and territorial nomination pathways for eligible permanent-residence applicants.', source:'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/provincial-nominees.html' },
      { name:'Family sponsorship', category:'Family', icon:'🤝', description:'Permanent-residence pathways for eligible family members sponsored by Canadian citizens or permanent residents.', source:'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/family-sponsorship.html' }
    ]
  },
  australia: {
    officialSource: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing',
    note: 'Australia uses visa subclasses and streams. Eligibility and conditions vary by passport, purpose and circumstances.',
    visas: [
      { name:'Student visa (subclass 500)', category:'Study', icon:'🎓', description:'For eligible courses of study in Australia, subject to current student-visa requirements.', source:'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500' },
      { name:'Visitor (subclass 600)', category:'Tourism', icon:'✈️', description:'For eligible tourism, family visits and certain other visitor purposes.', source:'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600' },
      { name:'Electronic Travel Authority (subclass 601)', category:'Tourism', icon:'🛫', description:'An electronic visitor authorization available to eligible passport holders.', source:'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601' },
      { name:'eVisitor (subclass 651)', category:'Tourism', icon:'🌏', description:'An electronic visitor visa for eligible passport holders.', source:'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651' },
      { name:'Transit visa (subclass 771)', category:'Transit', icon:'🚉', description:'For eligible travellers transiting through Australia.', source:'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771' },
      { name:'Skills in Demand visa (subclass 482)', category:'Work', icon:'💼', description:'A temporary sponsored work visa for suitably skilled workers nominated by an approved sponsor.', source:'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skills-in-demand-visa-subclass-482' },
      { name:'Employer Nomination Scheme (subclass 186)', category:'Residency', icon:'🏠', description:'A permanent work visa for eligible skilled workers nominated by an Australian employer.', source:'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/employer-nomination-scheme-186' },
      { name:'Training visa (subclass 407)', category:'Work', icon:'📚', description:'For eligible workplace-based occupational training and professional development.', source:'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/training-407' },
      { name:'Student Guardian visa (subclass 590)', category:'Family', icon:'👨‍👩‍👧', description:'For eligible guardians accompanying certain student visa holders.', source:'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-guardian-590' },
      { name:'Skilled Employer Sponsored Regional (subclass 494)', category:'Work', icon:'📍', description:'A regional employer-sponsored pathway for eligible skilled workers.', source:'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-employer-sponsored-regional-494' }
    ]
  },
  usa: {
    officialSource: 'https://travel.state.gov/content/travel/en/us-visas.html',
    note: 'U.S. visa classification depends on the purpose of travel and the applicant’s circumstances. Visa issuance does not itself guarantee admission.',
    visas: [
      { name:'F-1 Academic Student', category:'Study', icon:'🎓', description:'For academic study at a university, college, school or other qualifying academic institution.', source:'https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html' },
      { name:'M-1 Vocational Student', category:'Study', icon:'🛠️', description:'For qualifying vocational or other recognized nonacademic study.', source:'https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html' },
      { name:'J-1 Exchange Visitor', category:'Study', icon:'🌐', description:'For approved exchange visitor programs including students, scholars, interns and other categories.', source:'https://travel.state.gov/content/travel/en/us-visas/study/exchange.html' },
      { name:'B-1 Business Visitor', category:'Business', icon:'💼', description:'For qualifying temporary business activities.', source:'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html' },
      { name:'B-2 / B1-B2 Visitor', category:'Tourism', icon:'✈️', description:'For tourism, visiting family or friends and other qualifying temporary visitor purposes.', source:'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html' },
      { name:'H visas — Temporary Workers', category:'Work', icon:'👷', description:'A family of temporary employment visa categories, subject to the requirements of the specific classification.', source:'https://travel.state.gov/content/travel/en/us-visas/employment/temporary-worker-visas.html' },
      { name:'L — Intracompany Transferee', category:'Work', icon:'🏢', description:'For qualifying intracompany transferees.', source:'https://travel.state.gov/content/travel/en/us-visas/employment/temporary-worker-visas.html' },
      { name:'O — Extraordinary Ability', category:'Work', icon:'⭐', description:'For qualifying individuals with extraordinary ability in specified fields.', source:'https://travel.state.gov/content/travel/en/us-visas/employment/temporary-worker-visas.html' },
      { name:'E — Treaty Trader / Investor', category:'Business', icon:'📈', description:'For qualifying treaty traders, treaty investors and certain specialty occupations where applicable.', source:'https://travel.state.gov/content/travel/en/us-visas/employment/treaty-trader-investor-visa.html' },
      { name:'Immigrant visas / permanent residence', category:'Residency', icon:'🏠', description:'Immigrant visa categories support permanent immigration where an applicant qualifies under U.S. immigration law.', source:'https://travel.state.gov/content/travel/en/us-visas/immigrate.html' }
    ]
  },
  europe: {
    officialSource: 'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas_en',
    note: 'Europe is not one immigration system. Short-stay Schengen rules are shared in the Schengen area, while stays over 90 days and many study/work/residence routes are handled by national authorities.',
    visas: [
      { name:'Schengen short-stay visa', category:'Tourism', icon:'✈️', description:'Common short-stay visa framework for eligible non-EU nationals visiting the Schengen area for up to 90 days in a 180-day period.', source:'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas_en' },
      { name:'Airport transit visa', category:'Transit', icon:'🛫', description:'Required for certain nationalities and airport-transit circumstances under Schengen rules.', source:'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas_en' },
      { name:'National long-stay visa', category:'Residency', icon:'🏠', description:'For stays exceeding 90 days, with the exact route determined by the individual European country.', source:'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas_en' },
      { name:'Study / student residence route', category:'Study', icon:'🎓', description:'Study immigration routes are generally administered by the destination country’s national authorities.', source:'https://europa.eu/youreurope/citizens/education/study-abroad/index_en.htm' },
      { name:'Work / employment residence route', category:'Work', icon:'💼', description:'Work and employment permits are generally country-specific and must be checked with the relevant national authority.', source:'https://europa.eu/youreurope/citizens/work/index_en.htm' },
      { name:'Family reunification route', category:'Family', icon:'👨‍👩‍👧', description:'Family residence rules vary by destination country and personal circumstances.', source:'https://europa.eu/youreurope/citizens/residence/family-residence-rights/index_en.htm' }
    ]
  },
  'new-zealand': {
    officialSource: 'https://www.immigration.govt.nz/visas/',
    note: 'New Zealand visa names and eligibility depend on purpose, passport, job, study and family circumstances.',
    visas: [
      { name:'Visitor Visa', category:'Tourism', icon:'✈️', description:'For eligible visitors travelling for holidays, family visits and other qualifying visitor purposes.', source:'https://www.immigration.govt.nz/visas/visitor-visa/' },
      { name:'NZeTA', category:'Tourism', icon:'🛫', description:'Electronic travel authority available to eligible travellers and certain transit passengers.', source:'https://www.immigration.govt.nz/visas/nzeta/' },
      { name:'Business Visitor Visa', category:'Business', icon:'💼', description:'For eligible short business visits to New Zealand.', source:'https://www.immigration.govt.nz/visas/business-visitor-visa/' },
      { name:'Fee Paying Student Visa', category:'Study', icon:'🎓', description:'For eligible full-time study with an approved education provider.', source:'https://www.immigration.govt.nz/visas/fee-paying-student-visa/' },
      { name:'Pathway Student Visa', category:'Study', icon:'📚', description:'Allows eligible students to study up to three consecutive courses under an approved pathway.', source:'https://www.immigration.govt.nz/visas/pathway-student-visa/' },
      { name:'Post Study Work Visa', category:'Work', icon:'🚀', description:'For eligible graduates who want to work in New Zealand after completing qualifying study.', source:'https://www.immigration.govt.nz/visas/post-study-work-visa/' },
      { name:'Accredited Employer Work Visa', category:'Work', icon:'💼', description:'For eligible applicants with a full-time job offer from an accredited New Zealand employer.', source:'https://www.immigration.govt.nz/visas/accredited-employer-work-visa/' },
      { name:'Skilled Migrant Category Resident Visa', category:'Residency', icon:'🏠', description:'A skilled residence pathway for eligible applicants meeting the current requirements.', source:'https://www.immigration.govt.nz/visas/skilled-migrant-category-resident-visa/' },
      { name:'Straight to Residence Visa', category:'Residency', icon:'⭐', description:'A residence pathway for eligible workers in qualifying roles on the Green List.', source:'https://www.immigration.govt.nz/visas/straight-to-residence-visa/' },
      { name:'Partner of a Worker Work Visa', category:'Family', icon:'👨‍👩‍👧', description:'Allows eligible partners of qualifying work-visa holders to work in New Zealand.', source:'https://www.immigration.govt.nz/visas/partner-of-a-worker-work-visa/' }
    ]
  }
};

const CountryExperience = ({ dest }) => {
  const data = COUNTRY_EXPERIENCE[dest.id];
  const [lightbox, setLightbox] = useState(null);
  const [visaFilter, setVisaFilter] = useState('All');
  const visaData = VISA_OPTIONS[dest.id];
  if (!data) return null;

  return (
    <div className="space-y-16 country-experience-shell">
      <section className="relative overflow-hidden rounded-2xl border border-[#26B868]/30 bg-gradient-to-br from-[#11224D] via-[#09132B] to-[#0b1735] p-6 sm:p-8 lg:p-10 shadow-2xl">
        <div className="relative grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-5"><div className="text-5xl sm:text-6xl">{data.flag}</div><div><p className="text-[10px] tracking-[0.28em] uppercase text-[#26B868] font-bold">Country Discovery</p><h2 className="font-serif text-3xl sm:text-4xl text-white">{dest.name}</h2></div></div>
            <p className="font-serif text-xl text-[#26B868] italic mb-6">{data.storyTitle}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[['Capital',data.capital],['Continent',data.continent],['Currency',data.currency],['Language',data.language]].map(([label,value])=><div key={label} className="rounded-xl border border-white/10 bg-white/[0.04] p-3"><p className="text-[9px] uppercase tracking-[0.2em] text-[#26B868] mb-1">{label}</p><p className="text-xs text-white/85 leading-snug">{value}</p></div>)}
            </div>
          </div>
          <div className="lg:col-span-5"><div className="grid grid-cols-2 gap-3">{[['Population',data.population],['Time zone',data.timezone],['Area',data.area],['Dial code',data.dial]].map(([label,value])=><div key={label} className="rounded-xl bg-[#09132B]/80 border border-[#26B868]/20 p-5 hover:border-[#26B868]/60 transition-colors"><p className="text-[9px] uppercase tracking-[0.18em] text-white/50 mb-2">{label}</p><p className="text-sm font-semibold text-[#26B868]">{value}</p></div>)}</div></div>
        </div>
      </section>


      {visaData && (
        <section id="country-visas" className="relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.025] p-6 sm:p-8 lg:p-10">
          <div className="absolute -right-28 -top-28 w-80 h-80 rounded-full bg-[#2563EB]/10 blur-3xl pointer-events-none" />
          <div className="absolute -left-20 bottom-0 w-64 h-64 rounded-full bg-[#29D98A]/10 blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#29D98A] font-bold">Country-specific immigration pathways</p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white mt-2">🛂 VISA OPTIONS FOR {dest.name.toUpperCase()}</h2>
                <p className="text-sm text-white/60 max-w-2xl mt-3">Explore key study, work, visitor, family, business, transit and residence pathways relevant to this destination. This is an orientation layer—not legal advice.</p>
              </div>
              <a href={visaData.officialSource} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/[0.04] text-xs text-white/75 hover:text-white hover:border-[#29D98A]/50 transition-colors shrink-0">
                Official immigration source <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="flex flex-wrap gap-2 mb-7">
              {['All','Study','Work','Tourism','Family','Business','Residency','Transit'].map((filter) => (
                <button key={filter} onClick={() => setVisaFilter(filter)} className={visaFilter===filter ? 'px-4 py-2 rounded-full text-[10px] uppercase tracking-[0.16em] font-semibold border bg-gradient-to-r from-[#16A765] to-[#29D98A] text-[#04111f] border-transparent shadow-[0_10px_30px_rgba(41,217,138,.18)]' : 'px-4 py-2 rounded-full text-[10px] uppercase tracking-[0.16em] font-semibold border border-white/10 bg-white/[0.035] text-white/65 hover:text-white hover:border-[#35C7FF]/35'}
                >
                  {filter}
                </button>
              ))}
            </div>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              {visaData.visas.filter((visa) => visaFilter === 'All' || visa.category === visaFilter).map((visa) => (
                <article key={visa.name} className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.018] p-5 min-h-[220px] hover:-translate-y-1.5 hover:border-[#29D98A]/35 transition-all duration-500">
                  <div className="absolute -right-10 -top-10 w-28 h-28 rounded-full bg-[#35C7FF]/[0.06] group-hover:bg-[#29D98A]/[0.10] transition-colors" />
                  <div className="flex items-start justify-between gap-4 relative">
                    <div className="w-11 h-11 rounded-2xl border border-white/10 bg-black/20 flex items-center justify-center text-xl shadow-inner">{visa.icon}</div>
                    <span className="px-2.5 py-1 rounded-full text-[9px] uppercase tracking-[0.16em] text-[#29D98A] bg-[#29D98A]/[0.08] border border-[#29D98A]/20">{visa.category}</span>
                  </div>
                  <h3 className="font-serif text-xl text-white mt-5">{visa.name}</h3>
                  <p className="text-xs leading-relaxed text-white/58 mt-2">{visa.description}</p>
                  <a href={visa.source} target="_blank" rel="noopener noreferrer" className="absolute left-5 bottom-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] font-semibold text-[#35C7FF] hover:text-[#29D98A] transition-colors">
                    Verify official route <ExternalLink className="w-3 h-3" />
                  </a>
                </article>
              ))}
            </div>
            <div className="mt-7 rounded-2xl border border-[#D8B56A]/20 bg-[#D8B56A]/[0.045] p-4 flex gap-3 items-start">
              <AlertCircle className="w-4 h-4 text-[#D8B56A] mt-0.5 shrink-0" />
              <p className="text-[11px] leading-relaxed text-white/60">{visaData.note} Visa requirements, fees, processing times and eligibility criteria may change. Always verify current requirements with the relevant official government authority before applying. Northway provides guidance and documentation support; final decisions are made by the relevant government authority.</p>
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7"><div><p className="text-[10px] uppercase tracking-[0.28em] text-[#26B868] font-bold">10 Cinematic Views</p><h2 className="font-serif text-3xl sm:text-4xl text-white">SEE {dest.name.toUpperCase()} BEFORE YOU GO</h2></div><p className="text-xs text-white/55 max-w-md">Curated visual references for landmarks, landscapes, architecture and travel atmosphere.</p></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {data.gallery.map((src,i)=><button key={src} onClick={()=>setLightbox(i)} className={"group relative overflow-hidden rounded-xl border border-white/10 bg-[#11224D] text-left "+(i===0?'md:col-span-2 md:row-span-2 ':'')+(i===3?'md:col-span-2':'')}><SafeImage src={src} alt={dest.name+' — '+data.galleryLabels[i]} className="w-full h-44 md:h-52 object-cover group-hover:scale-110 transition-transform duration-700"/><div className="absolute inset-0 bg-gradient-to-t from-[#09132B]/90 via-transparent to-transparent opacity-80"/><div className="absolute left-3 right-3 bottom-3"><p className="text-[10px] uppercase tracking-[0.16em] text-[#26B868] font-semibold">{String(i+1).padStart(2,'0')}</p><p className="text-sm font-medium text-white">{data.galleryLabels[i]}</p></div></button>)}
        </div>
      </section>

      <section className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 rounded-2xl bg-[#11224D]/75 border border-[#26B868]/20 p-7 sm:p-9"><p className="text-[10px] uppercase tracking-[0.28em] text-[#26B868] font-bold mb-3">The Story Behind {dest.name}</p><h2 className="font-serif text-3xl text-white mb-5">{data.storyTitle}</h2><p className="text-white/80 leading-8 text-base">{data.story}</p></div>
        <div className="lg:col-span-4 rounded-2xl bg-gradient-to-br from-[#169C53]/20 to-[#11224D] border border-[#26B868]/25 p-7"><p className="text-[10px] uppercase tracking-[0.28em] text-[#26B868] font-bold mb-4">Visitor Essentials</p><p className="text-sm text-white/80 mb-3"><strong className="text-white">Famous landmark:</strong> {data.landmark}</p><p className="text-sm text-white/80 mb-3"><strong className="text-white">Dial code:</strong> {data.dial}</p><p className="text-sm text-white/70">Build your route around the cities, landscapes and experiences that match your travel style.</p></div>
      </section>

      <section><p className="text-[10px] uppercase tracking-[0.28em] text-[#26B868] font-bold mb-3">Visual History</p><h2 className="font-serif text-3xl sm:text-4xl text-white mb-8">HOW THE COUNTRY BECAME WHAT IT IS</h2><div className="relative pl-6 sm:pl-10"><div className="absolute left-2.5 sm:left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#26B868] via-[#26B868]/40 to-transparent"/><div className="space-y-6">{data.history.map(([date,title,story],i)=><Reveal key={date+title} delay={i*50}><article className="relative rounded-2xl bg-[#11224D]/70 border border-white/10 p-5 sm:p-7 hover:border-[#26B868]/50 transition-all"><span className="absolute -left-[1.15rem] sm:-left-[1.65rem] top-7 w-4 h-4 rounded-full bg-[#E11D2E] border-2 border-[#09132B]"/><div className="flex flex-col sm:flex-row gap-3 sm:gap-7"><div className="sm:w-28 shrink-0 text-[#26B868] font-bold text-sm">{date}</div><div><h3 className="font-serif text-xl text-white mb-1">{title}</h3><p className="text-sm text-white/70 leading-relaxed">{story}</p></div></div></article></Reveal>)}</div></div></section>

      <section className="grid lg:grid-cols-2 gap-8">
        <div className="rounded-2xl bg-[#11224D]/70 border border-white/10 p-7"><p className="text-[10px] uppercase tracking-[0.28em] text-[#26B868] font-bold mb-3">Culture & People</p><h2 className="font-serif text-3xl text-white mb-6">WHAT MAKES IT FEEL LIKE HOME?</h2><div className="grid sm:grid-cols-2 gap-3 mb-7">{data.culture.map(item=><div key={item} className="p-4 rounded-xl bg-[#09132B]/70 border border-white/10 text-sm text-white/80">{item}</div>)}</div><h3 className="font-serif text-xl text-[#26B868] mb-3">Things Visitors Should Know</h3><ul className="space-y-2">{data.etiquette.map(x=><li key={x} className="flex gap-2 text-sm text-white/70"><CheckCircle2 className="w-4 h-4 text-[#26B868] shrink-0 mt-0.5"/>{x}</li>)}</ul></div>
        <div className="rounded-2xl bg-gradient-to-br from-[#11224D] to-[#09132B] border border-[#26B868]/20 p-7"><p className="text-[10px] uppercase tracking-[0.28em] text-[#26B868] font-bold mb-3">Food & Cuisine</p><h2 className="font-serif text-3xl text-white mb-6">TASTE THE STORY</h2><div className="space-y-3">{data.food.map(([dish,region,story])=><div key={dish} className="p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#26B868]/40 transition-colors"><div className="flex items-start justify-between gap-3"><h3 className="font-semibold text-white">{dish}</h3><span className="text-[9px] uppercase tracking-[0.16em] text-[#26B868]">{region}</span></div><p className="text-xs text-white/65 mt-1.5 leading-relaxed">{story}</p></div>)}</div></div>
      </section>

      <section><div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"><div><p className="text-[10px] uppercase tracking-[0.28em] text-[#26B868] font-bold">Tourism Guide</p><h2 className="font-serif text-3xl sm:text-4xl text-white">TOP 10 PLACES TO EXPERIENCE</h2></div><p className="text-xs text-white/55 max-w-md">A starting shortlist. Always check official opening hours, seasonal access and local travel advisories before visiting.</p></div><div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">{data.places.map(([name,category,desc],i)=><article key={name} className="group rounded-2xl overflow-hidden border border-white/10 bg-[#11224D]/70 hover:border-[#26B868]/60 hover:-translate-y-1 transition-all"><div className="relative h-36 overflow-hidden"><SafeImage src={data.gallery[i]} alt={name+' travel destination'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"/><span className="absolute top-2 left-2 px-2 py-1 bg-[#09132B]/80 backdrop-blur rounded text-[9px] text-[#26B868] font-bold">#{String(i+1).padStart(2,'0')}</span></div><div className="p-4"><p className="text-[9px] uppercase tracking-[0.14em] text-[#26B868] mb-1">{category}</p><h3 className="font-serif text-lg text-white">{name}</h3><p className="text-xs text-white/60 leading-relaxed mt-2">{desc}</p></div></article>)}</div></section>

      <section className="rounded-2xl overflow-hidden border border-[#26B868]/30 bg-gradient-to-br from-[#11224D] via-[#09132B] to-[#11224D]"><div className="p-7 sm:p-10"><p className="text-[10px] uppercase tracking-[0.28em] text-[#26B868] font-bold mb-3">Fantastic Tourist Stories</p><h2 className="font-serif text-3xl sm:text-4xl text-white mb-8">DON'T JUST VISIT. KNOW THE STORY.</h2><div className="grid md:grid-cols-2 gap-5">{data.places.slice(0,4).map(([name,category,desc],i)=><article key={name} className="p-6 rounded-2xl bg-black/20 border border-white/10 hover:border-[#26B868]/50 transition-colors"><div className="flex items-center gap-3 mb-4"><span className="text-2xl">{['📖','✨','🧭','🎬'][i]}</span><div><p className="text-[9px] uppercase tracking-[0.16em] text-[#26B868]">{category}</p><h3 className="font-serif text-xl text-white">{name}</h3></div></div><p className="text-sm text-white/70 leading-relaxed">Imagine arriving here with no checklist—only curiosity. {desc} The destination becomes more memorable when you understand the people, history and landscape behind what you see. Take time to walk, listen, taste something local and let the place reveal its character rather than rushing through it.</p><div className="mt-4 flex flex-wrap gap-2 text-[9px] uppercase tracking-[0.12em] text-white/50"><span>📸 Scenic viewpoint</span><span>•</span><span>🕐 Check seasonal access</span></div></article>)}</div></div></section>

      <section><p className="text-[10px] uppercase tracking-[0.28em] text-[#26B868] font-bold mb-3">Journey Planner</p><h2 className="font-serif text-3xl sm:text-4xl text-white mb-7">BUILD YOUR PERFECT ITINERARY</h2><div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">{[['3 DAYS','Fast highlights',data.itinerary.slice(0,3)],['7 DAYS','Classic experience',data.itinerary.slice(0,7)],['10 DAYS','Deep exploration',data.itinerary.slice(0,8)],['14 DAYS','Slow travel',data.itinerary]].map(([days,label,items])=><div key={days} className="rounded-2xl bg-[#11224D]/70 border border-white/10 p-5"><div className="flex items-end justify-between mb-4"><h3 className="font-serif text-2xl text-white">{days}</h3><span className="text-[9px] uppercase tracking-[0.14em] text-[#26B868]">{label}</span></div><ol className="space-y-2">{items.map((item,i)=><li key={item} className="text-xs text-white/70 flex gap-2"><span className="text-[#26B868] font-bold">{i+1}.</span>{item}</li>)}</ol></div>)}</div></section>

      <section className="relative overflow-hidden rounded-2xl border border-[#26B868]/35 bg-gradient-to-r from-[#169C53]/15 via-[#11224D] to-[#09132B] p-7 sm:p-10"><div className="relative z-10 max-w-3xl"><p className="text-[10px] uppercase tracking-[0.28em] text-[#26B868] font-bold mb-3">From Inspiration to Action</p><h2 className="font-serif text-3xl sm:text-4xl text-white mb-4">READY TO EXPERIENCE {dest.name.toUpperCase()}?</h2><p className="text-sm sm:text-base text-white/70 leading-relaxed mb-7">Explore the country, then speak with Northway about study, career or visa guidance. Visa rules and entry requirements can change, so final decisions should always be based on current official information.</p><div className="flex flex-wrap gap-3"><button onClick={()=>navigateTo('contact',{destinationName:dest.name,service:'Study Abroad'})} className="px-5 py-3 bg-[#169C53] hover:bg-[#26B868] rounded-xl text-xs font-bold tracking-[0.16em] uppercase transition-colors">Explore Visa Options</button><a href={BRAND.whatsappHref} target="_blank" rel="noopener noreferrer" className="px-5 py-3 border border-[#26B868]/60 text-[#26B868] hover:bg-[#169C53]/15 rounded-xl text-xs font-bold tracking-[0.16em] uppercase transition-colors">Talk to Northway</a><button onClick={()=>navigateTo('contact',{destinationName:dest.name,service:'Travel / Consultation'})} className="px-5 py-3 border border-white/15 text-white hover:border-[#26B868] rounded-xl text-xs font-bold tracking-[0.16em] uppercase transition-colors">Plan Your Journey</button></div></div></section>

      {lightbox !== null && <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4" onClick={()=>setLightbox(null)}><button onClick={()=>setLightbox(null)} className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 text-white text-xl">×</button><div className="max-w-5xl w-full" onClick={e=>e.stopPropagation()}><SafeImage src={data.gallery[lightbox]} alt={data.galleryLabels[lightbox]} className="w-full max-h-[78vh] object-contain rounded-xl"/><div className="flex items-center justify-between mt-3"><button onClick={()=>setLightbox((lightbox-1+data.gallery.length)%data.gallery.length)} className="px-4 py-2 bg-white/10 rounded-lg text-white">← Previous</button><p className="text-sm text-white/75">{data.galleryLabels[lightbox]}</p><button onClick={()=>setLightbox((lightbox+1)%data.gallery.length)} className="px-4 py-2 bg-white/10 rounded-lg text-white">Next →</button></div></div></div>}
    </div>
  );
};


const WHY_CHOOSE_PILLARS = [
  { icon: Users, title: 'Personalised Counselling', desc: 'Tailored one-on-one sessions focused on your academic background and individual goals.' },
  { icon: GraduationCap, title: 'Student-Focused Guidance', desc: 'Advice centred strictly on the student’s long-term academic and career interests.' },
  { icon: Globe, title: 'Multiple International Destinations', desc: 'Comprehensive orientation across the UK, Canada, Australia, USA, Europe, and New Zealand.' },
  { icon: FileCheck, title: 'Admission Application Assistance', desc: 'Structured support for compiling, reviewing, and submitting institutional applications.' },
  { icon: ShieldCheck, title: 'Visa Process Guidance', desc: 'Clear orientation on official visa checklists, documentation, and procedural steps.' },
  { icon: Compass, title: 'Career Counselling', desc: 'Thoughtful alignment of study choices with evolving global professional pathways.' },
  { icon: MessageCircle, title: 'Transparent Communication', desc: 'Honest, realistic expectations with zero false promises or hidden assurances.' },
  { icon: Briefcase, title: 'Professional Approach', desc: 'Organised, ethical, and accountable consultancy standards at every stage.' },
];

const ADMISSION_STEPS = [
  {
    step: '01',
    icon: MessageCircle,
    title: 'Initial Consultation',
    desc: 'Discuss your aspirations, preferred destinations, and broad academic or career objectives.',
    checklist: ['Understand academic & career vision', 'Clarify preferred countries & intakes', 'Answer parent & student questions']
  },
  {
    step: '02',
    icon: Search,
    title: 'Student Profile Assessment',
    desc: 'Evaluate academic history, qualifications, language readiness, and financial planning.',
    checklist: ['Review transcripts & credentials', 'Assess English proficiency readiness', 'Map realistic entry pathways']
  },
  {
    step: '03',
    icon: Globe,
    title: 'Country & Course Selection',
    desc: 'Identify destinations and academic disciplines aligned with your profile and goals.',
    checklist: ['Compare global education systems', 'Align curricula with career interests', 'Review duration & intake calendars']
  },
  {
    step: '04',
    icon: Building2,
    title: 'University Selection',
    desc: 'Shortlist suitable institutions based on entry criteria, curriculum, and intake timelines.',
    checklist: ['Research accredited institutions', 'Verify programme prerequisites', 'Build a balanced application shortlist']
  },
  {
    step: '05',
    icon: FileText,
    title: 'Application Preparation',
    desc: 'Organise transcripts, statements, resumes, and supporting documents methodically.',
    checklist: ['Structure Statement of Purpose & CV', 'Verify academic & identity documents', 'Format references & portfolios']
  },
  {
    step: '06',
    icon: Send,
    title: 'Application Submission',
    desc: 'Submit complete applications accurately within institutional deadlines and track updates.',
    checklist: ['Ensure error-free portal submission', 'Monitor institutional correspondence', 'Review conditional & unconditional offers']
  },
  {
    step: '07',
    icon: ShieldCheck,
    title: 'Visa Guidance',
    desc: 'Review official visa documentation requirements, forms, and interview preparation.',
    checklist: ['Official document checklist review', 'Financial & sponsorship orientation', 'Visa interview readiness guidance']
  },
  {
    step: '08',
    icon: Plane,
    title: 'Pre-Departure Preparation',
    desc: 'Final orientation covering travel readiness, accommodation awareness, and arrival checklists.',
    checklist: ['Travel & essential document folder', 'Accommodation & campus orientation', 'Cultural & academic transition tips']
  },
];

const FAQS = [
  {
    q: 'Which countries does Northway cover?',
    a: 'Northway Educational Consultancy provides guidance for major international study destinations including the United Kingdom, Canada, Australia, the United States of America, Europe, and New Zealand.'
  },
  {
    q: 'Does Northway provide admission assistance?',
    a: 'Yes. We assist students in understanding institutional admission requirements, preparing academic documentation, structuring supporting statements, and navigating application submission procedures.'
  },
  {
    q: 'Does Northway provide visa guidance?',
    a: 'Yes. We offer structured visa guidance to help applicants understand official documentation checklists, financial requirements, application forms, and relevant procedural steps for their chosen destination.'
  },
  {
    q: 'Can students receive career counselling?',
    a: 'Yes. Personalised career counselling is a core part of our approach. We help students and parents evaluate academic programmes in alignment with individual strengths and long-term professional aspirations.'
  },
  {
    q: 'Does Northway assist with overseas employment?',
    a: 'Yes. Through our Overseas Job Consultancy service, we guide aspiring professionals in exploring international employment pathways and understanding relevant recruitment and work-authorisation requirements.'
  },
  {
    q: 'How can I contact Northway?',
    a: 'You can visit our office at Office 01, Khati Chowk, Gorakhpur, Fatehabad 125047, India, call or message us on WhatsApp at +91 93508 40070, or submit an enquiry directly through the Contact form on this website.'
  },
  {
    q: 'Does Northway guarantee admission or visas?',
    a: 'No. Northway Educational Consultancy does not guarantee university admissions, visas, or overseas employment. All admission and visa decisions are made exclusively by the respective universities, institutions, and government immigration authorities. Our role is to provide structured guidance, documentation support, and transparent counselling.'
  }
];

// ============================================================================
// OFFICIAL NWC LOGO COMPONENT (FAITHFUL TO UPLOADED LOGO DESIGN)
// ============================================================================

/**
 * High-precision SVG recreation of the official Northway Educational Consultancy NWC Logo:
 * - "N" with upward-curving Emerald growth arrow on the right stem
 * - "W" overlaid on an Emerald globe with crisp white gridlines above an open Deep Navy book
 * - "C" encircling a 4-point compass star with Compass Crimson (#E11D2E) NE needle & Deep Navy SW needle
 * - Smooth vertical Deep Royal Navy (#11224D) to Emerald Growth Green (#26B868) gradient with crisp bevel stroke
 */
const NorthwayLogo = ({ variant = 'dark', showSubtitle = true }) => {
  const isLight = variant === 'light';
  const isCompact = variant === 'compact';
  const uid = useRef(`nwc-${Math.random().toString(36).slice(2, 8)}`).current;

  return (
    <div className="inline-flex items-center gap-3 select-none group">
      {/* Official NWC Monogram SVG */}
      <svg
        viewBox="0 0 216 96"
        className={`${isCompact ? 'h-9 w-auto' : 'h-11 sm:h-12 w-auto'} drop-shadow-[0_2px_6px_rgba(9,19,43,0.45)] transition-transform duration-300 group-hover:scale-[1.03]`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          {/* Signature NWC Vertical Navy-to-Emerald Gradient */}
          <linearGradient id={`${uid}-nwcGrad`} x1="0" y1="88" x2="0" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#11224D" />
            <stop offset="48%" stopColor="#124A6B" />
            <stop offset="82%" stopColor="#169C53" />
            <stop offset="100%" stopColor="#26B868" />
          </linearGradient>

          {/* Emerald Globe Gradient */}
          <radialGradient id={`${uid}-globeGrad`} cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#26B868" />
            <stop offset="60%" stopColor="#169C53" />
            <stop offset="100%" stopColor="#0D6E3B" />
          </radialGradient>

          {/* Clip Path for Globe Gridlines */}
          <clipPath id={`${uid}-globeClip`}>
            <circle cx="109" cy="49" r="32" />
          </clipPath>
        </defs>

        {/* === CENTER GLOBE (Behind W) === */}
        <g clipPath={`url(#${uid}-globeClip)`}>
          <circle cx="109" cy="49" r="32" fill={`url(#${uid}-globeGrad)`} />
          {/* Crisp White Latitude & Longitude Gridlines */}
          <g stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="1.6" fill="none">
            <line x1="109" y1="16" x2="109" y2="82" />
            <ellipse cx="109" cy="49" rx="14" ry="32" />
            <ellipse cx="109" cy="49" rx="25" ry="32" />
            <path d="M77 35 Q109 44 141 35" />
            <path d="M77 49 Q109 57 141 49" />
            <path d="M77 63 Q109 70 141 63" />
          </g>
        </g>
        <circle cx="109" cy="49" r="32" stroke="#E5ECF6" strokeWidth="1.3" strokeOpacity="0.85" />

        {/* === STYLIZED "N" WITH UPWARD EMERALD ARROW === */}
        <g stroke="#E5ECF6" strokeWidth="1.15" strokeLinejoin="round">
          {/* Left stem & curved diagonal ascending into right arrow stem */}
          <path
            d="M10 82 V24 H21 L44 58 C49 65 53 63 53 53 V24 H45 L58.5 5 L72 24 H64 V82 H53 L28 46 C23 39 20 42 20 51 V82 Z"
            fill={`url(#${uid}-nwcGrad)`}
          />
          {/* Inner white dynamic swoosh highlight inside N */}
          <path
            d="M21 49 C22 40 27 38 33 46 L48 66 C52 71 57 68 57 59 V22"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
          />
        </g>

        {/* === STYLIZED "W" OVERLAID ON GLOBE === */}
        <path
          d="M72 24 H84 L94 60 L105 28 H113 L124 60 L134 24 H146 L130 78 H119 L109 47 L99 78 H88 Z"
          fill={`url(#${uid}-nwcGrad)`}
          stroke="#E5ECF6"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />

        {/* === OPEN DEEP NAVY BOOK AT BASE OF W & GLOBE === */}
        <g stroke="#E5ECF6" strokeWidth="1" strokeLinejoin="round">
          {/* Upper book pages */}
          <path d="M76 74 Q94 74 109 84 Q124 74 142 74 L139 80 Q123 80 109 88 Q95 80 79 80 Z" fill="#11224D" />
          {/* Lower book cover */}
          <path d="M73 82 Q93 81 109 90 Q125 81 145 82 L143 87 Q124 86 109 93 Q94 86 75 87 Z" fill="#09132B" />
        </g>

        {/* === STYLIZED "C" WRAPPING AROUND COMPASS === */}
        <path
          d="M204 33 C196 24 185 20 174 21 C156 23 144 37 145 54 C146 71 159 83 176 83 C188 83 198 78 205 69 L196 62 C191 68 184 72 176 72 C164 72 156 64 156 52 C156 40 164 32 176 32 C184 32 190 35 195 41 Z"
          fill={`url(#${uid}-nwcGrad)`}
          stroke="#E5ECF6"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* === 4-POINT COMPASS STAR & CRIMSON NE NEEDLE INSIDE "C" === */}
        <g transform="translate(178, 52)">
          {/* Subtle 4-point compass cross */}
          <polygon points="0,-16 2.3,-2.3 16,0 2.3,2.3 0,16 -2.3,2.3 -16,0 -2.3,-2.3" fill="#1B3168" stroke="#E5ECF6" strokeWidth="0.6" />
          {/* Compass Crimson North-East Needle */}
          <polygon points="15,-14 3.5,0 0,-3.5" fill="#E11D2E" stroke="#FFFFFF" strokeWidth="0.5" />
          {/* Deep Navy South-West Needle */}
          <polygon points="-15,14 -3.5,0 0,3.5" fill="#11224D" stroke="#E5ECF6" strokeWidth="0.5" />
          {/* Center Pivot Ring */}
          <circle cx="0" cy="0" r="2.8" fill="#FFFFFF" stroke="#11224D" strokeWidth="1" />
        </g>
      </svg>

      {/* Wordmark Lockup */}
      {!isCompact && (
        <div className="flex flex-col text-left">
          <span
            className={`font-sans text-lg sm:text-xl tracking-[0.16em] font-extrabold leading-none ${
              isLight ? 'text-[#11224D]' : 'text-white'
            }`}
          >
            NORTHWAY
          </span>
          {showSubtitle && (
            <span
              className={`text-[9px] sm:text-[10px] tracking-[0.24em] uppercase mt-1 font-semibold ${
                isLight ? 'text-[#169C53]' : 'text-[#26B868]'
              }`}
            >
              Educational Consultancy
            </span>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// UTILITY COMPONENTS
// ============================================================================

/**
 * Reliable Image component with lazy loading and Navy-Emerald gradient fallback
 */
const SafeImage = ({ src, alt, className = '', fallbackGradient = 'from-[#11224D] via-[#09132B] to-[#169C53]/40' }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br ${fallbackGradient} ${className}`}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

/**
 * Scroll-triggered reveal wrapper respecting prefers-reduced-motion
 */
const Reveal = ({ children, className = '', delay = 0 }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * Editorial Section Header
 */
const SectionHeader = ({ eyebrow, title, subtitle, align = 'center', light = false }) => (
  <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'} mb-14`}>
    {eyebrow && (
      <div className={`inline-flex items-center gap-3 mb-4 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="h-[2px] w-8 bg-[#169C53]" />
        <span className={`text-xs font-bold tracking-[0.25em] uppercase ${light ? 'text-[#169C53]' : 'text-[#26B868]'}`}>
          {eyebrow}
        </span>
        {align === 'center' && <span className="h-[2px] w-8 bg-[#169C53]" />}
      </div>
    )}
    <h2 className={`font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.16] tracking-tight ${light ? 'text-[#09132B]' : 'text-white'}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`mt-5 text-base sm:text-lg leading-relaxed ${light ? 'text-[#11224D]/80' : 'text-[#E5ECF6]/80'}`}>
        {subtitle}
      </p>
    )}
  </div>
);

/**
 * Interactive SVG Global Flight-Path Map connecting India to all 6 Destinations
 * Styled with Emerald Green flight arcs and Compass Crimson (#E11D2E) precision beacons
 */
const InteractiveGlobalMap = ({ activeDestId, onHoverDest, onSelectDest }) => {
  const origin = { x: 695, y: 248 }; // India Hub

  const getCurvePath = (target) => {
    const midX = (origin.x + target.x) / 2;
    const dist = Math.hypot(target.x - origin.x, target.y - origin.y);
    const arcLift = Math.min(130, dist * 0.32);
    const midY = Math.min(origin.y, target.y) - arcLift;
    return `M ${origin.x} ${origin.y} Q ${midX} ${midY} ${target.x} ${target.y}`;
  };

  const activeDest = DESTINATIONS.find((d) => d.id === activeDestId) || DESTINATIONS[0];

  return (
    <div className="relative bg-[#11224D]/75 border border-[#26B868]/30 rounded-sm p-4 sm:p-6 lg:p-8 mb-12 shadow-2xl overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 relative z-10">
        <div>
          <p className="text-[11px] tracking-[0.25em] uppercase text-[#26B868] font-semibold flex items-center gap-2">
            <Navigation className="w-3.5 h-3.5 text-[#E11D2E]" />
            Interactive Global Network
          </p>
          <p className="text-xs sm:text-sm text-[#E5ECF6]/75 mt-1">
            Hover or click any Compass Crimson pin to preview its pathway from India.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              onMouseEnter={() => onHoverDest(dest.id)}
              onClick={() => onSelectDest(dest.id)}
              className={`px-2.5 py-1 text-[10px] tracking-[0.18em] uppercase rounded-sm border transition-all ${
                activeDestId === dest.id
                  ? 'bg-[#169C53] text-white border-[#26B868] font-semibold shadow-[0_0_12px_rgba(38,184,104,0.35)]'
                  : 'bg-[#09132B]/80 text-[#E5ECF6]/75 border-[#1B3168] hover:border-[#26B868]'
              }`}
            >
              {dest.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* SVG World Map + Emerald Flight Arcs + Crimson Beacons */}
      <div className="relative w-full aspect-[16/8] min-h-[240px]">
        <svg viewBox="0 0 1100 500" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Latitude / Longitude Graticule */}
          <g stroke="#26B868" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="3 4">
            <line x1="40" y1="125" x2="1060" y2="125" />
            <line x1="40" y1="250" x2="1060" y2="250" />
            <line x1="40" y1="375" x2="1060" y2="375" />
            <line x1="275" y1="30" x2="275" y2="470" />
            <line x1="550" y1="30" x2="550" y2="470" />
            <line x1="825" y1="30" x2="825" y2="470" />
          </g>

          {/* Stylized Architectural Continent Silhouettes */}
          <g fill="#1B3168" stroke="#26B868" strokeOpacity="0.3" strokeWidth="1">
            <path d="M110 95 L260 75 L340 120 L315 190 L255 235 L205 255 L175 215 L140 165 Z" />
            <path d="M275 280 L345 305 L360 375 L315 445 L280 410 L265 335 Z" />
            <path d="M455 110 L575 95 L615 145 L580 195 L495 198 L455 165 Z" />
            <path d="M475 220 L575 225 L615 295 L565 405 L505 385 L465 295 Z" />
            <path d="M615 95 L835 105 L885 185 L815 265 L735 285 L675 275 L625 220 Z" />
            <path d="M800 345 L910 340 L930 410 L860 435 L795 405 Z" />
            <path d="M950 410 L982 422 L972 452 L944 438 Z" />
          </g>

          {/* Animated Emerald Flight Arcs from India to each Destination */}
          {DESTINATIONS.map((dest) => {
            const isActive = activeDestId === dest.id;
            const pathD = getCurvePath(dest.mapCoords);
            return (
              <g key={dest.id}>
                <path
                  d={pathD}
                  stroke={isActive ? '#26B868' : '#169C53'}
                  strokeOpacity={isActive ? 1 : 0.35}
                  strokeWidth={isActive ? 2.6 : 1.2}
                  strokeDasharray={isActive ? '6 4' : '4 5'}
                  className={isActive ? 'animate-flight-dash' : ''}
                />
              </g>
            );
          })}

          {/* India Origin Hub Pin (Emerald Pulse) */}
          <g>
            <circle cx={origin.x} cy={origin.y} r="14" fill="#26B868" fillOpacity="0.22" className="animate-ping-slow" />
            <circle cx={origin.x} cy={origin.y} r="5.5" fill="#26B868" stroke="#FFFFFF" strokeWidth="1.8" />
            <text
              x={origin.x}
              y={origin.y + 20}
              textAnchor="middle"
              fill="#26B868"
              fontSize="10"
              fontWeight="700"
              letterSpacing="2"
            >
              NORTHWAY (INDIA)
            </text>
          </g>

          {/* Interactive Destination Pins with Compass Crimson (#E11D2E) Beacons */}
          {DESTINATIONS.map((dest) => {
            const isActive = activeDestId === dest.id;
            const { x, y } = dest.mapCoords;
            return (
              <g
                key={dest.id}
                className="cursor-pointer"
                onMouseEnter={() => onHoverDest(dest.id)}
                onClick={() => onSelectDest(dest.id)}
              >
                {isActive && (
                  <circle cx={x} cy={y} r="16" fill="#E11D2E" fillOpacity="0.25" className="animate-ping-slow" />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 7 : 5}
                  fill={isActive ? '#E11D2E' : '#26B868'}
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
                <text
                  x={x}
                  y={y - 13}
                  textAnchor="middle"
                  fill={isActive ? '#FFFFFF' : '#E5ECF6'}
                  fillOpacity={isActive ? 1 : 0.8}
                  fontSize={isActive ? '12' : '10'}
                  fontWeight={isActive ? '700' : '500'}
                  letterSpacing="1.6"
                >
                  {dest.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Highlight Strip for Active Map Pin */}
      <div className="mt-4 pt-4 border-t border-[#26B868]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-sm overflow-hidden border border-[#26B868]/60 shrink-0">
            <SafeImage src={activeDest.image} alt={activeDest.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="font-serif text-lg text-white leading-tight flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E11D2E] inline-block" />
              {activeDest.name}
            </p>
            <p className="text-xs text-[#E5ECF6]/75 line-clamp-1">{activeDest.tagline}</p>
          </div>
        </div>
        <button
          onClick={() => onSelectDest(activeDest.id)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#169C53] text-white font-semibold text-xs tracking-[0.18em] uppercase rounded-sm hover:bg-[#26B868] transition-colors shrink-0"
        >
          <span>Explore {activeDest.shortLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedDestId, setSelectedDestId] = useState('uk');
  const [activeMapDestId, setActiveMapDestId] = useState('uk');
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeLegalModal, setActiveLegalModal] = useState(null);
  const [founderPhoto, setFounderPhoto] = useState(null);
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedDestination, setPreselectedDestination] = useState('');

  // Hero Quick Pathway Explorer state
  const [quickService, setQuickService] = useState('Study Abroad');
  const [quickDestId, setQuickDestId] = useState('uk');
  const [heroParallax, setHeroParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const revealTargets = document.querySelectorAll('section, .service-card-3d');
    revealTargets.forEach((el) => el.classList.add('nw-reveal'));
    if (!('IntersectionObserver' in window)) {
      revealTargets.forEach((el) => el.classList.add('nw-inview'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('nw-inview');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentView]);

  useEffect(() => {
    const root = document.documentElement;
    const updatePointer = (e) => {
      root.style.setProperty('--nw-pointer-x', `${e.clientX}px`);
      root.style.setProperty('--nw-pointer-y', `${e.clientY}px`);
    };
    window.addEventListener('pointermove', updatePointer, { passive: true });
    return () => window.removeEventListener('pointermove', updatePointer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 40);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const handleHeroMouseMove = (e) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 16;
    const y = (e.clientY / window.innerHeight - 0.5) * 12;
    setHeroParallax({ x, y });
  };

  const navigateTo = (view, options = {}) => {
    if (options.destinationId) setSelectedDestId(options.destinationId);
    if (options.service) setPreselectedService(options.service);
    if (options.destinationName) setPreselectedDestination(options.destinationName);
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDestination = (destId) => {
    setSelectedDestId(destId);
    setCurrentView('destination-detail');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickExplore = (mode) => {
    const destObj = DESTINATIONS.find((d) => d.id === quickDestId) || DESTINATIONS[0];
    if (mode === 'destination') {
      openDestination(destObj.id);
    } else {
      navigateTo('contact', { service: quickService, destinationName: destObj.name });
    }
  };

  const handleFounderPhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) setFounderPhoto(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  // ============================================================================
  // SECTION RENDERERS
  // ============================================================================

  const renderHero = () => {
    const words = ['YOUR', 'DREAMS', 'HAVE', 'NO', 'BORDERS.'];
    return (
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#09132B] pt-28 pb-8"
      >
        {/* Cinematic Background with Ken Burns Zoom + Subtle Mouse Parallax */}
        <div
          className="absolute inset-0 overflow-hidden transition-transform duration-300 ease-out"
          style={{ transform: `translate3d(${-heroParallax.x}px, ${-heroParallax.y}px, 0) scale(1.05)` }}
        >
          <SafeImage
            src={MEDIA.heroCampus}
            alt="International university campus architecture"
            className="w-full h-full object-cover animate-hero-zoom opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09132B]/85 via-[#09132B]/70 to-[#09132B]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(38,184,104,0.22),transparent_58%)]" />
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-center py-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 mb-5 animate-fade-in">
              <span className="h-[2px] w-10 bg-[#26B868]" />
              <span className="w-2 h-2 rounded-full bg-[#E11D2E]" />
              <span className="text-xs sm:text-sm tracking-[0.26em] uppercase text-[#26B868] font-semibold">
                {BRAND.primaryTagline}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[74px] text-white leading-[1.06] tracking-tight mb-5">
              {words.map((word, idx) => (
                <span
                  key={word}
                  style={{ animationDelay: `${idx * 110}ms` }}
                  className={`inline-block mr-3 sm:mr-5 animate-word-reveal ${
                    idx >= 3 ? 'text-[#26B868]' : 'text-white'
                  }`}
                >
                  {word}
                </span>
              ))}
            </h1>

            <p className="font-serif text-xl sm:text-2xl text-[#F4F7FB] leading-snug mb-4 max-w-3xl animate-fade-up-delay-1">
              Explore Global Education. Discover New Possibilities. Build Your Future With Northway.
            </p>

            <p className="text-base sm:text-lg text-[#E5ECF6]/80 leading-relaxed max-w-2xl mb-8 animate-fade-up-delay-2">
              Your trusted guidance partner for international education, university admissions, visa guidance and global career opportunities.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 animate-fade-up-delay-3">
              <button
                onClick={() => navigateTo('destinations')}
                className="px-8 py-4 bg-gradient-to-r from-[#11224D] via-[#169C53] to-[#26B868] text-white font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase rounded-sm hover:shadow-[0_0_32px_rgba(38,184,104,0.45)] transition-all duration-300 flex items-center justify-center gap-3 group"
              >
                <span>Explore Opportunities</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => navigateTo('contact')}
                className="px-8 py-4 border border-[#26B868]/70 bg-white/5 backdrop-blur-sm text-white font-medium text-xs sm:text-sm tracking-[0.2em] uppercase rounded-sm hover:bg-[#169C53]/20 hover:border-[#26B868] transition-all duration-300 text-center"
              >
                Book a Consultation
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Quick Pathway Explorer Bar */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 mt-4">
          <div className="bg-[#09132B]/85 backdrop-blur-md border border-[#26B868]/35 rounded-sm p-4 sm:p-5 shadow-2xl">
            <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
              <div className="lg:col-span-4">
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#26B868] mb-1.5 font-semibold">
                  1. Select Service
                </label>
                <select
                  value={quickService}
                  onChange={(e) => setQuickService(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#11224D] border border-[#1B3168] text-white text-sm rounded-sm focus:outline-none focus:border-[#26B868]"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-4">
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#26B868] mb-1.5 font-semibold">
                  2. Preferred Destination
                </label>
                <select
                  value={quickDestId}
                  onChange={(e) => setQuickDestId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#11224D] border border-[#1B3168] text-white text-sm rounded-sm focus:outline-none focus:border-[#26B868]"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 lg:col-span-4 flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={() => handleQuickExplore('destination')}
                  className="flex-1 px-4 py-2.5 border border-[#26B868]/70 text-[#26B868] hover:bg-[#169C53]/15 text-xs tracking-[0.16em] uppercase font-semibold rounded-sm transition-colors"
                >
                  View Country
                </button>
                <button
                  onClick={() => handleQuickExplore('enquire')}
                  className="flex-1 px-4 py-2.5 bg-[#169C53] hover:bg-[#26B868] text-white text-xs tracking-[0.16em] uppercase font-semibold rounded-sm transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Destination Bar */}
          <div className="flex flex-wrap items-center justify-center lg:justify-between gap-4 pt-5 text-xs tracking-[0.22em] text-[#E5ECF6]/80">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
              {DESTINATIONS.map((dest, idx) => (
                <React.Fragment key={dest.id}>
                  <button
                    onClick={() => openDestination(dest.id)}
                    className="hover:text-[#26B868] transition-colors py-0.5 uppercase font-medium"
                  >
                    {dest.shortLabel}
                  </button>
                  {idx < DESTINATIONS.length - 1 && <span className="text-[#26B868]/45">|</span>}
                </React.Fragment>
              ))}
            </div>
            <div className="hidden lg:flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#26B868]">
              <span>Scroll to Explore</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </div>
          </div>
        </div>
      </section>
    );
  };

  const renderIntroduction = () => (
    <section className="py-20 lg:py-28 bg-[#F4F7FB] text-[#09132B] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#169C53]" />
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#169C53]">
                Welcome to Northway
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.16] text-[#09132B] mb-6">
              YOUR JOURNEY TO A GLOBAL FUTURE STARTS HERE.
            </h2>
            <div className="space-y-4 text-[#11224D]/85 text-base sm:text-lg leading-relaxed mb-8">
              <p>
                At Northway Educational Consultancy, we believe that every ambition deserves the right direction.
              </p>
              <p>
                We help students, parents and aspiring professionals explore international education and career pathways through personalised counselling, structured application guidance and transparent communication.
              </p>
              <p>
                From choosing the right destination to understanding university applications and visa requirements, we aim to make your journey more organised and informed.
              </p>
            </div>
            <button
              onClick={() => navigateTo('about')}
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#11224D] text-white text-xs tracking-[0.2em] uppercase font-semibold rounded-sm hover:bg-[#169C53] transition-all duration-300 group shadow-lg"
            >
              <span>Discover Northway</span>
              <ArrowRight className="w-4 h-4 text-[#26B868] group-hover:text-white group-hover:translate-x-1 transition-all" />
            </button>
          </Reveal>

          {/* Editorial Layered Photo Collage + Emerald & Compass Accents */}
          <Reveal delay={150} className="lg:col-span-6">
            <div className="relative pt-4 pb-12 sm:pb-16 pl-0 sm:pl-6">
              {/* Decorative Compass Watermark */}
              <div className="absolute -top-4 -right-4 w-32 h-32 border border-[#169C53]/30 rounded-full flex items-center justify-center pointer-events-none">
                <Compass className="w-12 h-12 text-[#169C53]/25" />
              </div>

              {/* Primary University Library Photo */}
              <div className="relative w-full sm:w-[88%] ml-auto rounded-sm overflow-hidden shadow-2xl border-2 border-[#169C53]/30">
                <SafeImage
                  src={MEDIA.introLibrary}
                  alt="Modern international university library"
                  className="w-full h-[340px] sm:h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09132B]/70 via-transparent to-transparent" />
              </div>

              {/* Secondary Overlapping Student Collaboration Photo */}
              <div className="relative sm:absolute -mt-12 sm:mt-0 sm:bottom-2 sm:left-0 w-[85%] sm:w-[56%] mx-auto sm:mx-0 rounded-sm overflow-hidden shadow-2xl border-2 border-white">
                <SafeImage
                  src={MEDIA.introStudents}
                  alt="Students planning international education"
                  className="w-full h-[180px] sm:h-[200px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09132B]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#E11D2E] shrink-0" />
                  <p className="font-serif text-sm sm:text-base text-[#26B868] italic">
                    “{BRAND.secondaryTagline}”
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );

  const renderAboutSection = (isStandalone = false) => (
    <section className={`py-20 lg:py-28 bg-[#09132B] text-white ${isStandalone ? 'pt-32' : ''}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            eyebrow="About Northway"
            title="MORE THAN CONSULTANCY. A PARTNER IN YOUR JOURNEY."
            subtitle="Based in Gorakhpur, Fatehabad, India, Northway Educational Consultancy is dedicated to guiding students, parents, and aspiring professionals through international education and overseas career pathways with clarity and responsibility."
          />
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Reveal delay={100}>
            <div className="h-full p-8 sm:p-10 bg-[#11224D]/80 border border-[#26B868]/30 rounded-sm hover:border-[#26B868] transition-colors">
              <div className="w-12 h-12 rounded-sm bg-[#169C53]/20 border border-[#26B868]/50 flex items-center justify-center mb-6">
                <Compass className="w-6 h-6 text-[#26B868]" />
              </div>
              <h3 className="font-serif text-2xl text-[#26B868] mb-4">Our Vision</h3>
              <p className="text-[#E5ECF6]/90 leading-relaxed text-base sm:text-lg">
                To become a trusted name in education and career consultancy by helping individuals discover opportunities beyond geographical boundaries.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="h-full p-8 sm:p-10 bg-[#11224D]/80 border border-[#26B868]/30 rounded-sm hover:border-[#26B868] transition-colors">
              <div className="w-12 h-12 rounded-sm bg-[#169C53]/20 border border-[#26B868]/50 flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6 text-[#26B868]" />
              </div>
              <h3 className="font-serif text-2xl text-[#26B868] mb-4">Our Mission</h3>
              <p className="text-[#E5ECF6]/90 leading-relaxed text-base sm:text-lg">
                To provide accessible, personalised and responsible guidance that helps students make informed decisions about their education and careers.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={250}>
          <div className="grid md:grid-cols-3 gap-6 pt-6 border-t border-[#26B868]/20">
            <div className="p-6 bg-[#11224D]/45 rounded-sm border border-white/5 hover:border-[#26B868]/40 transition-colors">
              <h4 className="font-serif text-xl text-white mb-2">Integrity & Transparency</h4>
              <p className="text-sm text-[#E5ECF6]/75 leading-relaxed">
                We communicate eligibility, timelines, and official requirements honestly—never making unrealistic assurances.
              </p>
            </div>
            <div className="p-6 bg-[#11224D]/45 rounded-sm border border-white/5 hover:border-[#26B868]/40 transition-colors">
              <h4 className="font-serif text-xl text-white mb-2">Structured Methodology</h4>
              <p className="text-sm text-[#E5ECF6]/75 leading-relaxed">
                Every student receives a clear step-by-step roadmap from initial assessment through pre-departure orientation.
              </p>
            </div>
            <div className="p-6 bg-[#11224D]/45 rounded-sm border border-white/5 hover:border-[#26B868]/40 transition-colors">
              <h4 className="font-serif text-xl text-white mb-2">Family-Inclusive Support</h4>
              <p className="text-sm text-[#E5ECF6]/75 leading-relaxed">
                We keep both students and parents informed at every milestone so decisions are made with confidence.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );

  const renderServicesSection = (isStandalone = false) => (
    <section className={`py-20 lg:py-28 bg-[#11224D] text-white ${isStandalone ? 'pt-32' : ''}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            eyebrow="Our Services"
            title="OUR EXPERTISE. YOUR OPPORTUNITIES."
            subtitle="Hover over any service to explore our structured approach across international education, admissions, visa guidance, and global careers."
          />
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delay={idx * 70}>
                <div className="service-card-3d group relative h-full min-h-[330px] flex flex-col justify-between p-8 bg-[#09132B] border border-[#26B868]/25 rounded-sm transition-all duration-500 hover:border-[#26B868] hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)] overflow-hidden">
                  {/* Subtle Industry Background Photo that illuminates on hover */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <SafeImage
                      src={service.bgImage}
                      alt={service.title}
                      className="w-full h-full object-cover opacity-15 group-hover:opacity-35 group-hover:scale-110 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09132B] via-[#09132B]/85 to-[#11224D]/65" />
                  </div>

                  {/* Top Signature Navy-to-Emerald Reveal Bar */}
                  <div className="absolute top-0 left-0 w-0 h-[3px] bg-gradient-to-r from-[#11224D] via-[#169C53] to-[#26B868] group-hover:w-full transition-all duration-500 z-10" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <div className="relative p-3 rounded-sm bg-[#11224D]/90 border border-[#26B868]/45 text-[#26B868] group-hover:bg-[#169C53] group-hover:text-white transition-all duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-serif text-3xl text-[#26B868]/30 group-hover:text-[#26B868]/75 transition-colors">
                        {service.num}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl text-white mb-3 group-hover:text-[#26B868] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-[#E5ECF6]/80 text-sm sm:text-base leading-relaxed mb-5">
                      {service.shortDesc}
                    </p>

                    {isStandalone && (
                      <div className="pt-4 border-t border-[#26B868]/25 space-y-2 mb-6">
                        <p className="text-xs text-[#E5ECF6]/75 leading-relaxed mb-3">{service.details}</p>
                        {service.highlights.map((item) => (
                          <div key={item} className="flex items-start gap-2 text-xs text-[#26B868]">
                            <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => navigateTo('contact', { service: service.title })}
                    className="relative z-10 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#26B868] font-semibold pt-4 border-t border-white/10 group-hover:gap-3 transition-all"
                  >
                    <span>Enquire About This Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );

  const renderDestinationsSection = (isStandalone = false) => (
    <section className={`relative py-20 lg:py-28 bg-[#09132B] text-white overflow-hidden ${isStandalone ? 'pt-32' : ''}`}>
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            eyebrow="Study Destinations"
            title="THE WORLD IS YOUR CLASSROOM."
            subtitle="Explore leading international study destinations via our interactive global map or select any country below to view academic highlights and admission considerations."
          />
        </Reveal>

        {/* Interactive SVG Flight-Path Global Map */}
        <Reveal delay={80}>
          <InteractiveGlobalMap
            activeDestId={activeMapDestId}
            onHoverDest={setActiveMapDestId}
            onSelectDest={openDestination}
          />
        </Reveal>

        {/* Photographic Destination Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {DESTINATIONS.map((dest, idx) => (
            <Reveal key={dest.id} delay={idx * 70}>
              <div
                onClick={() => openDestination(dest.id)}
                onMouseEnter={() => setActiveMapDestId(dest.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && openDestination(dest.id)}
                className={`group cursor-pointer relative h-[380px] rounded-sm overflow-hidden border transition-all duration-500 shadow-xl ${
                  activeMapDestId === dest.id
                    ? 'border-[#26B868] shadow-[0_16px_45px_rgba(38,184,104,0.2)]'
                    : 'border-[#1B3168] hover:border-[#26B868]'
                }`}
              >
                <SafeImage
                  src={dest.image}
                  alt={`${dest.name} study destination`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09132B] via-[#09132B]/65 to-transparent" />

                <div className="absolute top-5 left-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#09132B]/85 backdrop-blur-sm border border-[#26B868]/45 text-[10px] tracking-[0.22em] uppercase text-[#26B868] rounded-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E11D2E]" />
                    {dest.region}
                  </span>
                </div>

                <div className="absolute inset-0 p-7 flex flex-col justify-end">
                  <h3 className="font-serif text-2xl sm:text-3xl text-white mb-2 group-hover:text-[#26B868] transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-sm text-[#E5ECF6]/80 leading-relaxed mb-5 line-clamp-2">
                    {dest.shortDesc}
                  </p>
                  <div className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#26B868] font-semibold">
                    <span>Explore Destination</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );

  const renderDestinationDetail = () => {
    const dest = DESTINATIONS.find((d) => d.id === selectedDestId) || DESTINATIONS[0];
    return (
      <div className="bg-[#09132B] text-white min-h-screen pt-20">
        <div className="relative min-h-[500px] sm:min-h-[580px] flex items-end overflow-hidden border-b border-[#26B868]/30">
          <SafeImage src={dest.image} alt={dest.name} className="absolute inset-0 w-full h-full object-cover opacity-55 animate-hero-zoom" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09132B] via-[#09132B]/72 to-[#09132B]/25" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(38,184,104,.18),transparent_35%)]" />
          <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 pb-14">
            <button onClick={() => navigateTo('destinations')} className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#26B868] hover:text-white mb-7 transition-colors"><ArrowLeft className="w-4 h-4" /><span>All Study Destinations</span></button>
            <div className="flex items-end gap-5"><span className="text-5xl sm:text-7xl">{COUNTRY_EXPERIENCE[dest.id]?.flag || '🌍'}</span><div><p className="text-[10px] tracking-[0.28em] uppercase text-[#26B868] font-bold mb-2">Northway Country Guide</p><h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white mb-3">Study in {dest.name}</h1><p className="font-serif text-lg sm:text-xl text-[#26B868] italic">{dest.tagline}</p></div></div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
          <div className="mb-12 grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8"><p className="text-[10px] uppercase tracking-[0.28em] text-[#26B868] font-bold mb-3">Study + Tourism + History</p><h2 className="font-serif text-3xl sm:text-4xl text-white mb-5">YOUR NORTHWAY GUIDE TO {dest.name.toUpperCase()}</h2><p className="text-white/75 text-base sm:text-lg leading-relaxed">{dest.overview}</p></div>
            <div className="lg:col-span-4 rounded-2xl bg-[#11224D]/80 border border-[#26B868]/25 p-6"><p className="text-[10px] uppercase tracking-[0.22em] text-[#26B868] font-bold mb-4">Quick Actions</p><div className="grid gap-2.5"><button onClick={() => navigateTo('contact',{destinationName:dest.name,service:'Study Abroad'})} className="py-3 bg-[#169C53] hover:bg-[#26B868] rounded-xl text-xs font-bold tracking-[0.15em] uppercase">Visa Information</button><button onClick={() => navigateTo('contact',{destinationName:dest.name,service:'Travel / Consultation'})} className="py-3 border border-[#26B868]/55 text-[#26B868] hover:bg-[#169C53]/15 rounded-xl text-xs font-bold tracking-[0.15em] uppercase">Plan Your Journey</button></div></div>
          </div>

          <CountryExperience dest={dest} />

          <div className="mt-16 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              <div className="p-8 bg-[#11224D]/75 border border-[#26B868]/25 rounded-2xl"><h3 className="font-serif text-2xl text-white mb-5">Academic System Highlights</h3><ul className="space-y-4">{dest.academicHighlights.map((item,i)=><li key={i} className="flex items-start gap-3 text-white/80"><CheckCircle2 className="w-5 h-5 text-[#26B868] shrink-0 mt-0.5"/><span>{item}</span></li>)}</ul></div>
              <div className="p-8 bg-[#11224D]/75 border border-[#26B868]/25 rounded-2xl"><h3 className="font-serif text-2xl text-white mb-5">General Admission & Documentation Considerations</h3><ul className="space-y-4">{dest.admissionConsiderations.map((item,i)=><li key={i} className="flex items-start gap-3 text-white/80"><FileCheck className="w-5 h-5 text-[#26B868] shrink-0 mt-0.5"/><span>{item}</span></li>)}</ul></div>
              <div className="p-6 bg-[#169C53]/10 border-l-2 border-[#26B868] rounded-r-xl"><h4 className="font-serif text-xl text-[#26B868] mb-2">How Northway Assists</h4><p className="text-white/80 leading-relaxed mb-3">{dest.northwaySupport}</p><p className="text-xs text-white/50 italic">Admission and visa decisions are made by the respective educational institutions and government immigration authorities.</p></div>
            </div>
            <div className="lg:col-span-4"><div className="p-7 bg-[#11224D] border border-[#26B868]/35 rounded-2xl sticky top-28 shadow-2xl"><p className="text-[10px] uppercase tracking-[0.22em] text-[#26B868] font-bold mb-3">Northway Consultation</p><h3 className="font-serif text-2xl text-white mb-3">Planning for {dest.name}?</h3><p className="text-sm text-white/70 leading-relaxed mb-6">Discuss study options, admissions, documentation and the official visa process with Northway.</p><button onClick={() => navigateTo('contact',{destinationName:dest.name,service:'Study Abroad'})} className="w-full py-4 bg-gradient-to-r from-[#169C53] to-[#26B868] text-white font-bold text-xs tracking-[0.2em] uppercase rounded-xl">Book a Consultation</button><a href={BRAND.whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-3 w-full py-3.5 border border-[#26B868]/60 text-[#26B868] text-xs tracking-[0.2em] uppercase font-medium rounded-xl flex items-center justify-center gap-2"><MessageCircle className="w-4 h-4"/>WhatsApp Guidance</a></div></div>
          </div>
        </div>
      </div>
    );
  };

  const renderWhyChoose = () => (
    <section className="relative py-20 lg:py-28 bg-[#11224D] text-white border-y border-[#26B868]/25 overflow-hidden">
      {/* Subtle Compass-Rose & Globe Wireframe SVG Background */}
      <svg
        viewBox="0 0 1200 600"
        className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="1050" cy="120" r="240" stroke="#26B868" strokeWidth="1" />
        <circle cx="1050" cy="120" r="160" stroke="#26B868" strokeWidth="1" strokeDasharray="4 4" />
        <ellipse cx="1050" cy="120" rx="85" ry="240" stroke="#26B868" strokeWidth="1" />
        <line x1="0" y1="480" x2="1200" y2="480" stroke="#26B868" strokeWidth="1" />
        <polygon points="160,120 172,228 280,240 172,252 160,360 148,252 40,240 148,228" stroke="#26B868" strokeWidth="1" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            eyebrow="Why Choose Northway"
            title="YOUR AMBITIONS DESERVE THE RIGHT SUPPORT."
            subtitle="Built on ethical counselling, transparent communication, and personalised attention for every student and family."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 55}>
                <div className="group h-full p-7 bg-[#09132B]/80 backdrop-blur-sm border border-[#26B868]/25 rounded-sm hover:border-[#26B868] hover:-translate-y-1 transition-all duration-300">
                  <div className="w-11 h-11 rounded-sm bg-[#11224D] border border-[#26B868]/35 flex items-center justify-center mb-5 group-hover:bg-[#169C53]/25 transition-colors">
                    <Icon className="w-5 h-5 text-[#26B868] stroke-[1.7]" />
                  </div>
                  <h3 className="font-serif text-xl text-white mb-2.5 group-hover:text-[#26B868] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#E5ECF6]/75 leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );

  const renderFounderSection = (isStandalone = false) => (
    <section className={`py-20 lg:py-28 bg-[#09132B] text-white ${isStandalone ? 'pt-32' : ''}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative p-3 sm:p-4 max-w-md mx-auto">
              <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#26B868]" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#26B868]" />

              <div className="relative aspect-[4/5] bg-gradient-to-b from-[#11224D] to-[#09132B] border border-[#26B868]/40 rounded-sm overflow-hidden flex flex-col items-center justify-center p-8 text-center shadow-2xl">
                {founderPhoto ? (
                  <img
                    src={founderPhoto}
                    alt="Mr. Suraj Katira — Founder & Director, Northway Educational Consultancy"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 flex items-center justify-center opacity-15 pointer-events-none">
                      <div className="w-64 h-64 rounded-full border border-[#26B868] flex items-center justify-center">
                        <div className="w-48 h-48 rounded-full border border-dashed border-[#26B868]" />
                      </div>
                    </div>
                    <div className="relative z-10 w-28 h-28 rounded-full border-2 border-[#26B868] bg-[#09132B]/90 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(38,184,104,0.22)]">
                      <span className="font-serif text-4xl tracking-widest text-[#26B868]">SK</span>
                    </div>
                    <p className="relative z-10 text-xs tracking-[0.28em] uppercase text-[#26B868] mb-2">
                      Official Portrait
                    </p>
                    <p className="relative z-10 font-serif text-2xl text-white mb-1">{BRAND.founderName}</p>
                    <p className="relative z-10 text-xs tracking-[0.2em] uppercase text-[#E5ECF6]/65">
                      {BRAND.founderTitle}
                    </p>
                  </>
                )}

                <label className="absolute bottom-4 right-4 z-20 cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 bg-[#09132B]/90 backdrop-blur-md border border-[#26B868]/70 text-[11px] tracking-[0.15em] uppercase text-[#26B868] rounded-sm hover:bg-[#169C53] hover:text-white transition-colors shadow-lg">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{founderPhoto ? 'Change Portrait' : 'Upload Founder Portrait'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFounderPhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#169C53]" />
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#26B868]">
                Leadership
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] text-white mb-6">
              LEADERSHIP WITH A GLOBAL VISION.
            </h2>

            <div className="h-[2px] w-24 bg-gradient-to-r from-[#26B868] to-transparent mb-8" />

            <p className="text-base sm:text-lg text-[#E5ECF6]/90 leading-relaxed mb-6">
              Northway Educational Consultancy is led by its Founder and Director, <strong className="text-white font-semibold">Mr. Suraj Katira</strong>. The consultancy focuses on helping students, parents and aspiring professionals explore international education and career opportunities through responsible guidance and personalised support.
            </p>
            <p className="text-base text-[#E5ECF6]/75 leading-relaxed mb-8">
              With a commitment to transparent communication and structured planning, Northway strives to make global academic and career exploration accessible, ethical, and well-informed for every individual who walks through our doors.
            </p>

            <div className="pt-6 border-t border-[#26B868]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="font-serif text-2xl tracking-wide text-[#26B868]">{BRAND.founderName}</p>
                <p className="text-xs tracking-[0.22em] uppercase text-white/80 mt-1">
                  {BRAND.founderTitle} — {BRAND.name}
                </p>
              </div>
              <button
                onClick={() => navigateTo('contact')}
                className="px-6 py-3.5 border border-[#26B868]/70 text-[#26B868] text-xs tracking-[0.2em] uppercase font-semibold rounded-sm hover:bg-[#169C53] hover:text-white transition-colors self-start sm:self-auto"
              >
                Schedule a Meeting
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );

  const renderProcessSection = (isStandalone = false) => {
    const activeStep = ADMISSION_STEPS[activeProcessStep];
    const ActiveIcon = activeStep.icon;
    const progressPercent = ((activeProcessStep + 1) / ADMISSION_STEPS.length) * 100;

    return (
      <section className={`py-20 lg:py-28 bg-[#F4F7FB] text-[#09132B] ${isStandalone ? 'pt-32' : ''}`}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeader
              eyebrow="Admission Process"
              title="FROM YOUR FIRST DREAM TO YOUR NEXT DESTINATION."
              subtitle="Click any stage below to explore our structured eight-step roadmap designed for students and parents."
              light
            />
          </Reveal>

          {/* Interactive Progress Track + Clickable Step Nodes */}
          <div className="mb-10">
            <div className="relative h-2 bg-[#E5ECF6] rounded-full overflow-hidden mb-6">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#11224D] via-[#169C53] to-[#26B868] transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {ADMISSION_STEPS.map((item, idx) => {
                const isActive = idx === activeProcessStep;
                const isPast = idx < activeProcessStep;
                return (
                  <button
                    key={item.step}
                    onClick={() => setActiveProcessStep(idx)}
                    className={`relative p-3.5 rounded-sm text-left border transition-all duration-300 ${
                      isActive
                        ? 'bg-[#11224D] text-white border-[#11224D] shadow-lg -translate-y-0.5'
                        : isPast
                        ? 'bg-white text-[#09132B] border-[#169C53]/60'
                        : 'bg-white/80 text-[#11224D]/75 border-[#E5ECF6] hover:border-[#169C53]'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#E11D2E]" />
                    )}
                    <span className={`font-serif text-lg font-semibold block mb-1 ${isActive ? 'text-[#26B868]' : 'text-[#169C53]'}`}>
                      {item.step}
                    </span>
                    <span className="text-[11px] font-medium leading-tight block">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Active-Step Spotlight Card */}
          <Reveal>
            <div className="bg-[#09132B] text-white border border-[#26B868]/40 rounded-sm p-8 sm:p-10 lg:p-12 shadow-2xl">
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-sm bg-[#169C53]/20 border border-[#26B868]/60 flex items-center justify-center text-[#26B868]">
                      <ActiveIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs tracking-[0.25em] uppercase text-[#26B868] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E11D2E]" />
                        Stage {activeStep.step} of 08
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl text-white">
                        {activeStep.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-[#E5ECF6]/85 text-base sm:text-lg leading-relaxed mb-6">
                    {activeStep.desc}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setActiveProcessStep((prev) => (prev > 0 ? prev - 1 : ADMISSION_STEPS.length - 1))}
                      className="px-4 py-2.5 border border-[#1B3168] text-xs tracking-[0.18em] uppercase text-[#E5ECF6]/80 hover:border-[#26B868] hover:text-[#26B868] rounded-sm transition-colors"
                    >
                      Previous Step
                    </button>
                    <button
                      onClick={() => setActiveProcessStep((prev) => (prev + 1) % ADMISSION_STEPS.length)}
                      className="px-5 py-2.5 bg-[#169C53] text-white font-semibold text-xs tracking-[0.18em] uppercase rounded-sm hover:bg-[#26B868] transition-colors inline-flex items-center gap-2"
                    >
                      <span>Next Step</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#11224D]/85 border border-[#26B868]/25 rounded-sm p-6">
                  <p className="text-xs tracking-[0.22em] uppercase text-[#26B868] font-semibold mb-4 flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    Key Focus Areas
                  </p>
                  <ul className="space-y-3">
                    {activeStep.checklist.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#E5ECF6]/90">
                        <CheckCircle2 className="w-4 h-4 text-[#26B868] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  };

  const renderParentSupport = () => (
    <section className="py-20 lg:py-28 bg-[#11224D] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative p-3">
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#26B868]" />
              <div className="relative overflow-hidden rounded-sm border border-[#26B868]/35 shadow-2xl">
                <SafeImage
                  src={MEDIA.parentSupport}
                  alt="International students collaborating on campus"
                  className="w-full h-[360px] sm:h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#09132B]/75 via-transparent to-transparent" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#169C53]" />
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#26B868]">
                Parent & Student Support
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white leading-[1.18] mb-6">
              EVERY JOURNEY DESERVES PERSONAL ATTENTION.
            </h2>
            <p className="text-[#E5ECF6]/85 text-base sm:text-lg leading-relaxed mb-6">
              Choosing an international education pathway is an important decision for both students and their families. At Northway, we prioritise clear communication, organised planning, and responsible guidance so parents have complete visibility into academic options, timelines, and documentation requirements.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 bg-[#09132B]/75 border border-[#26B868]/30 rounded-sm">
                <h4 className="font-serif text-lg text-[#26B868] mb-1.5">For Students</h4>
                <p className="text-xs text-[#E5ECF6]/75 leading-relaxed">
                  Clarity on course fit, application preparation, and readiness for international academic life.
                </p>
              </div>
              <div className="p-5 bg-[#09132B]/75 border border-[#26B868]/30 rounded-sm">
                <h4 className="font-serif text-lg text-[#26B868] mb-1.5">For Parents</h4>
                <p className="text-xs text-[#E5ECF6]/75 leading-relaxed">
                  Transparent updates, structured planning, and honest answers to every question.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );

  const renderPartnerships = (isStandalone = false) => (
    <section className={`relative py-20 lg:py-28 bg-[#09132B] text-white border-y border-[#26B868]/25 overflow-hidden ${isStandalone ? 'pt-32 min-h-[75vh] flex items-center' : ''}`}>
      <div className="absolute inset-0">
        <SafeImage
          src={MEDIA.partnershipsHall}
          alt="Modern international institutional hall"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09132B]/90 via-[#09132B]/80 to-[#09132B]/95" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="p-8 sm:p-14 bg-[#11224D]/75 backdrop-blur-md border border-[#26B868]/40 rounded-sm text-center shadow-2xl">
            <div className="w-14 h-14 mx-auto rounded-sm bg-[#169C53]/20 border border-[#26B868]/50 flex items-center justify-center mb-6">
              <Handshake className="w-7 h-7 text-[#26B868]" />
            </div>
            <p className="text-xs tracking-[0.28em] uppercase text-[#26B868] font-semibold mb-3">
              Institutional Partnerships
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-white mb-6">
              BUILDING CONNECTIONS BEYOND BORDERS.
            </h2>
            <p className="text-base sm:text-lg text-[#E5ECF6]/85 leading-relaxed max-w-2xl mx-auto mb-10">
              Northway welcomes professional enquiries from universities, colleges, educational representatives and relevant organisations interested in developing meaningful professional relationships.
            </p>
            <button
              onClick={() => navigateTo('contact', { service: 'Institutional Partnership Enquiry' })}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#169C53] to-[#26B868] text-white font-semibold text-xs tracking-[0.2em] uppercase rounded-sm hover:shadow-[0_0_30px_rgba(38,184,104,0.4)] transition-all"
            >
              <span>Discuss a Partnership</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );

  const renderExperiences = () => (
    <section className="py-20 lg:py-24 bg-[#F4F7FB] text-[#09132B]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="p-8 sm:p-14 bg-white border border-[#E5ECF6] rounded-sm shadow-lg text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#11224D] via-[#169C53] to-[#26B868]" />
            <Sparkles className="w-7 h-7 text-[#169C53] mx-auto mb-4" />
            <p className="text-xs tracking-[0.26em] uppercase text-[#169C53] font-bold mb-3">
              Student Experiences
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#09132B] mb-5">
              REAL EXPERIENCES. PERSONAL JOURNEYS.
            </h2>
            <p className="text-[#11224D]/80 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
              At Northway Educational Consultancy, we believe in authenticity. Rather than publishing unverified quotes or fabricated reviews, we invite you to experience the clarity, ethics, and personal attention of our counselling directly.
            </p>
            <button
              onClick={() => navigateTo('contact')}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#11224D] text-white text-xs tracking-[0.2em] uppercase font-semibold rounded-sm hover:bg-[#169C53] transition-colors"
            >
              <span>Book Your First Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#26B868]" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );

  const FAQAccordion = () => {
    const [openIndex, setOpenIndex] = useState(0);
    return (
      <section className="py-20 lg:py-28 bg-[#09132B] text-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeader
              eyebrow="Frequently Asked Questions"
              title="CLEAR ANSWERS. TRANSPARENT GUIDANCE."
              subtitle="Find straightforward answers to common questions about our services, destinations, and counselling approach."
            />
          </Reveal>

          <div className="space-y-4">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`border rounded-sm transition-colors duration-300 ${
                    isOpen ? 'border-[#26B868] bg-[#11224D]/90' : 'border-[#1B3168] bg-[#11224D]/40 hover:border-[#26B868]/60'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-lg sm:text-xl text-white">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#26B868] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#E5ECF6]/80 leading-relaxed border-t border-white/5">
                      {item.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  };

  const ContactSection = ({ isStandalone = false }) => {
    const [formData, setFormData] = useState({
      fullName: '',
      phone: '',
      email: '',
      service: preselectedService || 'Study Abroad',
      destination: preselectedDestination || 'United Kingdom',
      qualification: '',
      course: '',
      message: '',
      websiteHoneypot: ''
    });
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');

    useEffect(() => {
      if (preselectedService) setFormData((prev) => ({ ...prev, service: preselectedService }));
      if (preselectedDestination) setFormData((prev) => ({ ...prev, destination: preselectedDestination }));
    }, [preselectedService, preselectedDestination]);

    const validate = () => {
      const newErrors = {};
      if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
        newErrors.fullName = 'Please enter your full name.';
      }
      const digitsOnly = formData.phone.replace(/\D/g, '');
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        newErrors.phone = 'Please enter a valid 10 to 15 digit phone number.';
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address.';
      }
      if (!formData.message.trim() || formData.message.trim().length < 10) {
        newErrors.message = 'Please share a brief message (at least 10 characters).';
      }
      return newErrors;
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      if (formData.websiteHoneypot) return;

      const validationErrors = validate();
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      setErrors({});
      setStatus('submitting');
      setTimeout(() => setStatus('success'), 850);
    };

    return (
      <section className={`py-20 lg:py-28 bg-[#11224D] text-white ${isStandalone ? 'pt-32' : ''}`}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeader
              eyebrow="Contact & Enquiry"
              title="LET'S PLAN YOUR NEXT STEP."
              subtitle="Connect with Northway Educational Consultancy for personalised counselling, admission guidance, or institutional enquiries."
            />
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="p-8 bg-[#09132B] border border-[#26B868]/35 rounded-sm space-y-7 shadow-xl">
                <div>
                  <p className="text-xs tracking-[0.25em] uppercase text-[#26B868] mb-2 font-semibold">
                    Office Address
                  </p>
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#E11D2E] shrink-0 mt-1" />
                    <div>
                      <p className="font-serif text-lg text-white mb-1">{BRAND.name}</p>
                      <p className="text-sm text-[#E5ECF6]/75 leading-relaxed">
                        {BRAND.address}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <p className="text-xs tracking-[0.25em] uppercase text-[#26B868] mb-3 font-semibold">
                    Direct Phone & WhatsApp
                  </p>
                  <div className="space-y-3">
                    <a
                      href={BRAND.phoneHref}
                      className="flex items-center gap-3.5 text-[#F4F7FB] hover:text-[#26B868] transition-colors"
                    >
                      <Phone className="w-5 h-5 text-[#26B868]" />
                      <span className="text-base font-medium">{BRAND.phoneDisplay}</span>
                    </a>
                    <a
                      href={BRAND.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#169C53]/20 border border-[#26B868]/60 text-white hover:bg-[#169C53]/35 rounded-sm text-xs tracking-[0.18em] uppercase font-semibold transition-colors w-full justify-center"
                    >
                      <MessageCircle className="w-4 h-4 text-[#26B868]" />
                      <span>Chat on WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </a>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <div className="flex items-start gap-3 text-xs text-[#E5ECF6]/65 leading-relaxed">
                    <Clock className="w-4 h-4 text-[#26B868] shrink-0 mt-0.5" />
                    <span>
                      Personalised in-office and telephonic consultations available by appointment. Reach out via phone, WhatsApp, or the enquiry form.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-8 sm:p-10 bg-[#09132B] border border-[#26B868]/35 rounded-sm shadow-xl">
                {status === 'success' ? (
                  <div className="py-12 text-center space-y-5">
                    <div className="w-16 h-16 mx-auto rounded-full bg-[#169C53]/20 border border-[#26B868] flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-[#26B868]" />
                    </div>
                    <h3 className="font-serif text-3xl text-white">Enquiry Received</h3>
                    <p className="text-[#E5ECF6]/80 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-white">{formData.fullName}</strong>. Your enquiry has been recorded. Our team at Northway Educational Consultancy will contact you shortly.
                    </p>
                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                      <button
                        onClick={() => {
                          setStatus('idle');
                          setFormData({
                            fullName: '',
                            phone: '',
                            email: '',
                            service: 'Study Abroad',
                            destination: 'United Kingdom',
                            qualification: '',
                            course: '',
                            message: '',
                            websiteHoneypot: ''
                          });
                        }}
                        className="px-6 py-3 border border-[#26B868]/70 text-[#26B868] text-xs tracking-[0.2em] uppercase rounded-sm hover:bg-[#169C53]/15"
                      >
                        Submit Another Enquiry
                      </button>
                      <a
                        href={BRAND.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-[#169C53] text-white font-semibold text-xs tracking-[0.2em] uppercase rounded-sm"
                      >
                        Message on WhatsApp
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <input
                      type="text"
                      name="websiteHoneypot"
                      value={formData.websiteHoneypot}
                      onChange={(e) => setFormData({ ...formData, websiteHoneypot: e.target.value })}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-[#26B868] mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="Enter your full name"
                          className="w-full px-4 py-3 bg-[#11224D] border border-[#1B3168] rounded-sm text-white placeholder-white/35 focus:outline-none focus:border-[#26B868] text-sm"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-[#E11D2E] flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-[#26B868] mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 bg-[#11224D] border border-[#1B3168] rounded-sm text-white placeholder-white/35 focus:outline-none focus:border-[#26B868] text-sm"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-[#E11D2E] flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-[#26B868] mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@example.com"
                          className="w-full px-4 py-3 bg-[#11224D] border border-[#1B3168] rounded-sm text-white placeholder-white/35 focus:outline-none focus:border-[#26B868] text-sm"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-[#E11D2E] flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-[#26B868] mb-2">
                          Interested Service
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-4 py-3 bg-[#11224D] border border-[#1B3168] rounded-sm text-white focus:outline-none focus:border-[#26B868] text-sm"
                        >
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.title}>{s.title}</option>
                          ))}
                          <option value="Institutional Partnership Enquiry">Institutional Partnership Enquiry</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-5">
                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-[#26B868] mb-2">
                          Preferred Destination
                        </label>
                        <select
                          value={formData.destination}
                          onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                          className="w-full px-4 py-3 bg-[#11224D] border border-[#1B3168] rounded-sm text-white focus:outline-none focus:border-[#26B868] text-sm"
                        >
                          {DESTINATIONS.map((d) => (
                            <option key={d.id} value={d.name}>{d.name}</option>
                          ))}
                          <option value="Undecided / Open to Guidance">Open to Guidance</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-[#26B868] mb-2">
                          Highest Qualification
                        </label>
                        <input
                          type="text"
                          value={formData.qualification}
                          onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                          placeholder="e.g., 12th / Bachelor's"
                          className="w-full px-4 py-3 bg-[#11224D] border border-[#1B3168] rounded-sm text-white placeholder-white/35 focus:outline-none focus:border-[#26B868] text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-[#26B868] mb-2">
                          Preferred Course
                        </label>
                        <input
                          type="text"
                          value={formData.course}
                          onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                          placeholder="e.g., Business / CS"
                          className="w-full px-4 py-3 bg-[#11224D] border border-[#1B3168] rounded-sm text-white placeholder-white/35 focus:outline-none focus:border-[#26B868] text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs tracking-[0.15em] uppercase text-[#26B868] mb-2">
                        Message *
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your educational goals, preferred intake, or questions..."
                        className="w-full px-4 py-3 bg-[#11224D] border border-[#1B3168] rounded-sm text-white placeholder-white/35 focus:outline-none focus:border-[#26B868] text-sm resize-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-[#E11D2E] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full py-4 bg-gradient-to-r from-[#169C53] to-[#26B868] text-white font-semibold text-xs tracking-[0.22em] uppercase rounded-sm hover:shadow-[0_0_25px_rgba(38,184,104,0.4)] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                      {status === 'submitting' ? (
                        <span>Submitting Enquiry...</span>
                      ) : (
                        <>
                          <span>Submit Your Enquiry</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  };

  // ============================================================================
  // LEGAL MODALS
  // ============================================================================
  const renderLegalModal = () => {
    if (!activeLegalModal) return null;

    const modalContent = {
      privacy: {
        title: 'Privacy Policy',
        body: [
          'Northway Educational Consultancy respects your privacy and is committed to protecting the personal information you share with us through our website, phone, WhatsApp, or in-office consultations.',
          'Information collected through our enquiry forms (such as your name, phone number, email address, academic background, and study preferences) is used solely to provide educational counselling, admission guidance, and respond to your enquiries.',
          'We do not sell or rent your personal data to third parties. For any privacy-related requests, please contact us at +91 93508 40070 or visit our office in Gorakhpur, Fatehabad.'
        ]
      },
      terms: {
        title: 'Terms & Conditions',
        body: [
          'By accessing this website, you agree to use its content for lawful informational and enquiry purposes related to international education and career guidance.',
          'Northway Educational Consultancy provides advisory, documentation orientation, and application support services. Final decisions regarding admissions, scholarships, visas, and employment rest solely with the respective institutions, employers, and government authorities.',
          'Applicants are responsible for providing accurate, authentic academic and personal documentation at all stages of their application.'
        ]
      },
      disclaimer: {
        title: 'Disclaimer',
        body: [
          'The information provided on this website is for general informational purposes regarding international education destinations and consultancy services.',
          'Northway Educational Consultancy does not guarantee university admission, visa approval, or overseas employment. Immigration rules, university entry criteria, and tuition policies are subject to change by respective authorities without prior notice.',
          'Prospective students and parents are encouraged to verify official institutional and government requirements during their counselling sessions.'
        ]
      }
    }[activeLegalModal];

    return (
      <div
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={() => setActiveLegalModal(null)}
      >
        <div
          className="bg-[#09132B] border border-[#26B868]/50 rounded-sm max-w-xl w-full p-7 sm:p-9 text-white shadow-2xl relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => setActiveLegalModal(null)}
            className="absolute top-5 right-5 text-[#E5ECF6]/60 hover:text-[#26B868]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#26B868] mb-5">
            {modalContent.title}
          </h3>
          <div className="space-y-4 text-sm text-[#E5ECF6]/85 leading-relaxed">
            {modalContent.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
          <div className="mt-8 text-right">
            <button
              onClick={() => setActiveLegalModal(null)}
              className="px-6 py-2.5 bg-[#169C53] text-white text-xs tracking-[0.2em] uppercase font-semibold rounded-sm hover:bg-[#26B868]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // MULTI-PAGE ROUTER
  // ============================================================================
  const renderMainContent = () => {
    switch (currentView) {
      case 'about':
        return (
          <>
            {renderAboutSection(true)}
            {renderWhyChoose()}
            {renderParentSupport()}
            {renderFounderSection(false)}
          </>
        );
      case 'services':
        return (
          <>
            {renderServicesSection(true)}
            {renderProcessSection(false)}
            <ContactSection />
          </>
        );
      case 'destinations':
        return (
          <>
            {renderDestinationsSection(true)}
            {renderProcessSection(false)}
          </>
        );
      case 'destination-detail':
        return renderDestinationDetail();
      case 'process':
        return (
          <>
            {renderProcessSection(true)}
            {renderParentSupport()}
            <FAQAccordion />
          </>
        );
      case 'founder':
        return (
          <>
            {renderFounderSection(true)}
            {renderAboutSection(false)}
          </>
        );
      case 'partnerships':
        return (
          <>
            {renderPartnerships(true)}
            <ContactSection />
          </>
        );
      case 'contact':
        return (
          <>
            <ContactSection isStandalone />
            <FAQAccordion />
          </>
        );
      case 'home':
      default:
        return (
          <>
            {renderHero()}
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20"><AdvancedExperience destinations={DESTINATIONS} countryExperience={COUNTRY_EXPERIENCE} visaOptions={VISA_OPTIONS} onOpenCountry={openDestination} onContact={() => navigateTo('contact')} /></div>
            {renderIntroduction()}
            {renderAboutSection(false)}
            {renderServicesSection(false)}
            {renderDestinationsSection(false)}
            {renderWhyChoose()}
            {renderFounderSection(false)}
            {renderProcessSection(false)}
            {renderParentSupport()}
            {renderPartnerships(false)}
            {renderExperiences()}
            <FAQAccordion />
            <ContactSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#09132B] text-white font-sans antialiased selection:bg-[#169C53] selection:text-white overflow-x-hidden northway-app-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        
        body {
          font-family: 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background-color: #09132B;
        }
        .font-serif {
          font-family: 'Playfair Display', Georgia, serif;
        }
        @keyframes heroZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.09); }
        }
        .animate-hero-zoom {
          animation: heroZoom 22s ease-out forwards;
        }
        @keyframes wordReveal {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-word-reveal {
          opacity: 0;
          animation: wordReveal 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeUp 0.7s ease-out forwards; }
        .animate-fade-up-delay-1 { opacity: 0; animation: fadeUp 0.8s ease-out 0.4s forwards; }
        .animate-fade-up-delay-2 { opacity: 0; animation: fadeUp 0.8s ease-out 0.55s forwards; }
        .animate-fade-up-delay-3 { opacity: 0; animation: fadeUp 0.8s ease-out 0.7s forwards; }

        @keyframes flightDash {
          to { stroke-dashoffset: -40; }
        }
        .animate-flight-dash {
          animation: flightDash 2.2s linear infinite;
        }
        @keyframes pingSlow {
          0%, 100% { transform: scale(1); opacity: 0.38; }
          50% { transform: scale(1.48); opacity: 0.08; }
        }
        .animate-ping-slow {
          transform-box: fill-box;
          transform-origin: center;
          animation: pingSlow 2.6s ease-in-out infinite;
        }
        .service-card-3d:hover {
          transform: translateY(-6px) perspective(900px) rotateX(1.5deg);
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-hero-zoom, .animate-word-reveal, .animate-fade-in,
          .animate-fade-up-delay-1, .animate-fade-up-delay-2, .animate-fade-up-delay-3,
          .animate-flight-dash, .animate-ping-slow {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
          .service-card-3d:hover {
            transform: none !important;
          }
        }
      `}</style>

      {/* Top Emerald-to-Crimson Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-[#169C53] via-[#26B868] to-[#E11D2E] z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Sticky Corporate Navigation Header */}
      
      {/* Premium Global Side Navigation */}
      <aside className={sidebarCollapsed ? 'hidden lg:flex fixed inset-y-0 left-0 z-50 flex-col w-[82px]' : 'hidden lg:flex fixed inset-y-0 left-0 z-50 flex-col w-[286px]'} style={{background:'linear-gradient(180deg,rgba(5,11,29,.96),rgba(8,19,43,.88))',backdropFilter:'blur(24px)',borderRight:'1px solid rgba(255,255,255,.10)',boxShadow:'20px 0 80px rgba(0,0,0,.28)',transition:'width .5s cubic-bezier(.16,1,.3,1)',overflow:'hidden'}}>
        <div className="absolute inset-0 pointer-events-none opacity-30 bg-[radial-gradient(circle_at_20%_12%,rgba(53,199,255,.12),transparent_28%),radial-gradient(circle_at_80%_60%,rgba(41,217,138,.10),transparent_30%)]" />
        <div className="relative z-10 flex items-center justify-between p-5 border-b border-white/10 min-h-[92px]">
          <button onClick={() => navigateTo('home')} aria-label="Northway Home" className="shrink-0"><NorthwayLogo variant={sidebarCollapsed ? 'compact' : 'dark'} /></button>
          <button onClick={() => setSidebarCollapsed(v => !v)} className="w-9 h-9 rounded-xl border border-white/10 bg-white/[0.04] text-white/65 hover:text-[#29D98A] hover:border-[#29D98A]/40 transition-all flex items-center justify-center" aria-label={sidebarCollapsed ? 'Expand navigation' : 'Collapse navigation'}>
            {sidebarCollapsed ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
          </button>
        </div>
        <div className="relative z-10 flex-1 overflow-y-auto px-3 py-4">
          <p className={sidebarCollapsed ? 'opacity-0 h-0 overflow-hidden' : 'px-3 mb-2 text-[9px] uppercase tracking-[0.25em] text-white/35'}>Navigate</p>
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentView === item.id || (item.id === 'destinations' && currentView === 'destination-detail');
              const Icon = {home:Compass,about:BookOpen,services:Layers,destinations:Globe,process:FileText,founder:Users,contact:Phone}[item.id] || Compass;
              return (
                <button key={item.id} onClick={() => navigateTo(item.id)} title={sidebarCollapsed ? item.label : undefined} className={isActive ? 'group relative w-full flex items-center gap-3 rounded-2xl px-3 py-3 text-left bg-gradient-to-r from-[#16A765]/20 to-[#2563EB]/10 text-white border border-[#29D98A]/20 shadow-[0_10px_35px_rgba(41,217,138,.08)]' : 'group relative w-full flex items-center gap-3 rounded-2xl px-3 py-3 text-left text-white/60 hover:text-white hover:bg-white/[0.045] border border-transparent'}>
                  <span className={isActive ? 'w-9 h-9 shrink-0 rounded-xl flex items-center justify-center border border-[#29D98A]/35 bg-[#29D98A]/10 text-[#29D98A]' : 'w-9 h-9 shrink-0 rounded-xl flex items-center justify-center border border-white/10 bg-white/[0.025] text-white/55 group-hover:text-[#35C7FF]'}><Icon className="w-4 h-4" /></span>
                  <span className={sidebarCollapsed ? 'hidden' : 'text-[12px] font-semibold tracking-wide whitespace-nowrap'}>{item.label}</span>
                  {isActive && <span className="absolute right-2 w-1.5 h-8 rounded-full bg-gradient-to-b from-[#35C7FF] to-[#29D98A] shadow-[0_0_14px_rgba(41,217,138,.6)]" />}
                </button>
              );
            })}
          </nav>
          <button onClick={() => currentView === 'destination-detail' ? document.getElementById('country-visas')?.scrollIntoView({behavior:'smooth', block:'start'}) : navigateTo('destinations')} title={sidebarCollapsed ? 'Visa Options' : undefined} className="group relative w-full flex items-center gap-3 rounded-2xl px-3 py-3 text-left text-white/60 hover:text-white hover:bg-white/[0.045] border border-transparent">
            <span className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center border border-white/10 bg-white/[0.025] text-white/55 group-hover:text-[#29D98A]"><ShieldCheck className="w-4 h-4" /></span>
            {!sidebarCollapsed && <span className="text-[12px] font-semibold tracking-wide whitespace-nowrap">Visa Options</span>}
          </button>
          <div className="my-5 border-t border-white/10" />
          <p className={sidebarCollapsed ? 'hidden' : 'px-3 mb-2 text-[9px] uppercase tracking-[0.25em] text-[#29D98A] font-bold'}>🌍 Explore Destinations</p>
          <div className="space-y-1">
            {DESTINATIONS.map((dest) => (
              <button key={dest.id} onClick={() => openDestination(dest.id)} title={sidebarCollapsed ? dest.name : undefined} className={selectedDestId===dest.id && currentView==='destination-detail' ? 'group relative w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-white bg-white/[0.06]' : 'group relative w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-white/55 hover:text-white hover:bg-white/[0.04]'}>
                <span className="w-8 h-8 shrink-0 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-base">{COUNTRY_EXPERIENCE[dest.id]?.flag || '🌍'}</span>
                {!sidebarCollapsed && <span className="text-[11px] whitespace-nowrap">{dest.name}<span className="block text-[9px] text-white/30 mt-0.5">Study • Work • Visit</span></span>}
              </button>
            ))}
          </div>
        </div>
        <div className="relative z-10 p-4 border-t border-white/10">
          <button onClick={() => navigateTo('contact')} title={sidebarCollapsed ? 'Book a Consultation' : undefined} className={sidebarCollapsed ? 'w-full h-12 flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#0F7D48] via-[#16A765] to-[#29D98A] text-[#03131d] font-bold shadow-[0_14px_40px_rgba(22,167,101,.22)]' : 'w-full py-3.5 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0F7D48] via-[#16A765] to-[#29D98A] text-[#03131d] font-bold text-[10px] uppercase tracking-[0.16em] shadow-[0_14px_40px_rgba(22,167,101,.22)]'}>
            <Handshake className="w-4 h-4" />{!sidebarCollapsed && <span>Book Consultation</span>}
          </button>
        </div>
      </aside>

      {/* Minimal desktop utility bar */}
      <div className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
        <div className={sidebarCollapsed ? 'lg:ml-[82px] transition-[margin] duration-500' : 'lg:ml-[286px] transition-[margin] duration-500'}>
          <div className="mx-4 mt-3 flex items-center justify-between gap-3 px-3 py-2 rounded-2xl border border-white/10 bg-[#050B1D]/45 backdrop-blur-xl pointer-events-auto shadow-[0_10px_35px_rgba(0,0,0,.14)]">
            <div className="hidden sm:flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-white/45">
              <Globe className="w-3.5 h-3.5 text-[#29D98A]" /> NORTHWAY / {currentView === 'destination-detail' ? (DESTINATIONS.find(d=>d.id===selectedDestId)?.name || 'Destination') : (NAV_ITEMS.find(n=>n.id===currentView)?.label || 'Home')}
            </div>
            <div className="ml-auto flex items-center gap-2">
              <a href={BRAND.whatsappHref} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] uppercase tracking-[0.12em] text-[#29D98A] border border-[#29D98A]/20 bg-[#29D98A]/[0.05]">WhatsApp</a>
              <button onClick={() => navigateTo('contact')} className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#16A765] to-[#29D98A] text-[#04111f] text-[10px] font-bold uppercase tracking-[0.12em]">Book Consultation</button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile premium navigation drawer */}
      <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden fixed top-4 left-4 z-50 w-11 h-11 rounded-2xl border border-white/15 bg-[#050B1D]/75 backdrop-blur-xl text-white flex items-center justify-center shadow-2xl" aria-label="Open navigation menu"><Menu className="w-5 h-5" /></button>
      <div className={mobileMenuOpen ? 'lg:hidden fixed inset-0 z-[60] bg-[#050B1D]/75 backdrop-blur-sm opacity-100' : 'lg:hidden fixed inset-0 z-[60] bg-[#050B1D]/75 backdrop-blur-sm opacity-0 pointer-events-none'}>
        <aside className={mobileMenuOpen ? 'absolute left-0 top-0 bottom-0 w-[88vw] max-w-[340px] p-5 bg-[#050B1D] border-r border-white/10 shadow-[30px_0_90px_rgba(0,0,0,.45)] translate-x-0 transition-transform duration-500' : 'absolute left-0 top-0 bottom-0 w-[88vw] max-w-[340px] p-5 bg-[#050B1D] border-r border-white/10 shadow-[30px_0_90px_rgba(0,0,0,.45)] -translate-x-full transition-transform duration-500'}>
          <div className="flex items-center justify-between pb-5 border-b border-white/10"><NorthwayLogo variant="compact" /><button onClick={() => setMobileMenuOpen(false)} className="w-10 h-10 rounded-xl border border-white/10 text-white/70 flex items-center justify-center"><X className="w-5 h-5" /></button></div>
          <div className="overflow-y-auto h-[calc(100%-78px)] py-6">
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => <button key={item.id} onClick={() => navigateTo(item.id)} className="w-full flex items-center gap-3 px-3 py-3.5 rounded-2xl text-white/75 hover:bg-white/[0.05] hover:text-white text-left"><Globe className="w-4 h-4 text-[#29D98A]" /><span>{item.label}</span></button>)}
            </nav>
            <div className="my-5 border-t border-white/10" />
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#29D98A] font-bold px-3 mb-3">Explore destinations</p>
            <div className="space-y-1">
              {DESTINATIONS.map((dest) => <button key={dest.id} onClick={() => openDestination(dest.id)} className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl text-white/75 hover:bg-white/[0.05] text-left"><span className="text-lg">{COUNTRY_EXPERIENCE[dest.id]?.flag || '🌍'}</span><span>{dest.name}</span></button>)}
            </div>
            <button onClick={() => navigateTo('contact')} className="w-full mt-6 py-4 rounded-2xl bg-gradient-to-r from-[#16A765] to-[#29D98A] text-[#04111f] font-bold uppercase tracking-[0.15em] text-xs">Book a Consultation</button>
          </div>
        </aside>
      </div>

      {/* Main Content */}
      <main className={sidebarCollapsed ? "transition-[margin] duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:ml-[82px]" : "transition-[margin] duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:ml-[286px]"}>{renderMainContent()}</main>

      {/* 5-Column Deep Navy Footer */}
      <footer className={sidebarCollapsed ? "lg:ml-[82px] transition-[margin] duration-500 bg-[#09132B] border-t border-[#26B868]/30 text-[#E5ECF6]/80 pt-16 pb-10" : "lg:ml-[286px] transition-[margin] duration-500 bg-[#09132B] border-t border-[#26B868]/30 text-[#E5ECF6]/80 pt-16 pb-10"}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-white/10">
            <div className="lg:col-span-1 space-y-4">
              <NorthwayLogo variant="dark" />
              <p className="font-serif text-sm text-[#26B868] italic pt-2">
                “{BRAND.secondaryTagline}”
              </p>
              <p className="text-xs text-[#E5ECF6]/65 leading-relaxed">
                {BRAND.primaryTagline}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#26B868] mb-5">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About Us' },
                  { id: 'process', label: 'Admission Process' },
                  { id: 'founder', label: 'Founder & Director' },
                  { id: 'partnerships', label: 'Institutional Partnerships' },
                  { id: 'contact', label: 'Contact Us' }
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => navigateTo(link.id)}
                      className="hover:text-[#26B868] transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#26B868] mb-5">
                Our Services
              </h4>
              <ul className="space-y-2.5 text-sm">
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <button
                      onClick={() => navigateTo('services')}
                      className="hover:text-[#26B868] transition-colors text-left"
                    >
                      {s.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#26B868] mb-5">
                Study Destinations
              </h4>
              <ul className="space-y-2.5 text-sm">
                {DESTINATIONS.map((d) => (
                  <li key={d.id}>
                    <button
                      onClick={() => openDestination(d.id)}
                      className="hover:text-[#26B868] transition-colors"
                    >
                      {d.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#26B868] mb-5">
                Contact Information
              </h4>
              <div className="space-y-3 text-sm">
                <p className="text-xs leading-relaxed text-[#E5ECF6]/75">
                  {BRAND.address}
                </p>
                <p>
                  <a href={BRAND.phoneHref} className="hover:text-[#26B868] transition-colors">
                    Phone: {BRAND.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={BRAND.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#26B868] hover:underline"
                  >
                    WhatsApp: {BRAND.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#E5ECF6]/55">
            <p>
              © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <button onClick={() => setActiveLegalModal('privacy')} className="hover:text-[#26B868] transition-colors">
                Privacy Policy
              </button>
              <button onClick={() => setActiveLegalModal('terms')} className="hover:text-[#26B868] transition-colors">
                Terms & Conditions
              </button>
              <button onClick={() => setActiveLegalModal('disclaimer')} className="hover:text-[#26B868] transition-colors">
                Disclaimer
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={BRAND.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Northway on WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3.5 bg-[#09132B] border border-[#26B868]/75 text-white rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:bg-[#11224D] hover:border-[#26B868] transition-all duration-300 group"
      >
        <span className="w-8 h-8 rounded-full bg-[#169C53] text-white flex items-center justify-center">
          <MessageCircle className="w-4 h-4 fill-current" />
        </span>
        <span className="hidden sm:inline text-xs font-semibold tracking-[0.15em] uppercase text-[#26B868] pr-1">
          WhatsApp
        </span>
      </a>

      {renderLegalModal()}
    </div>
  );
}
