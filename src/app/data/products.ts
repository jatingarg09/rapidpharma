// src/app/data/products.ts
export interface Product {
  // Core Information
  name: string;
  slug: string; // URL-friendly product identifier
  composition: string;
  fullComposition: string;
  category: string;
  therapeuticClass: string;

  // Packaging & Pricing
  packaging: string;
  mrp: number;

  // Images & Media
  imageUrl: string;
  imageAlt?: string; // Alt text for images
  visualAidUrl?: string; // URL for the promotional visual aid leaflet
  visualAidAlt?: string; // Alt text for visual aid

  // SEO Fields
  metaTitle?: string; // 50-60 characters optimal
  metaDescription?: string; // 150-160 characters optimal
  keywords?: string[]; // Target keywords for this product
  seoHeading?: string; // H1 tag optimized for SEO

  // Detailed Content
  introduction?: string; // Product overview (100-200 words)
  uses?: string[]; // Key therapeutic uses
  dosage?: string; // Dosage information
  sideEffects?: string[]; // Common side effects
  contraindications?: string[]; // When NOT to use
  safetyAdvice?: string[]; // Safety precautions
  precautions?: string[]; // Precautions for specific populations

  // Structured Data
  manufacturer?: string; // Brand/Manufacturer name
  productCode?: string; // Product SKU or code
  therapeutic?: string; // Therapeutic indication (main)
  indication?: string; // Medical indication
  activeIngredient?: string; // Main active ingredient
  strength?: string; // Strength information

  // Additional Info
  storageConditions?: string; // How to store
  shelfLife?: string; // Expiry/shelf life

  // Enhanced SEO & Reviews
  avgRating?: number; // Average rating 0-5
  reviewCount?: number; // Number of customer reviews
  faqItems?: Array<{ question: string; answer: string }>; // Frequently Asked Questions
  authorName?: string; // Content author/medical expert
  publicationDate?: string; // ISO date when product info published
  updatedDate?: string; // ISO date when last updated
  medicalCategory?: string; // Medical category (Antibiotic, Antacid, etc.)
}
// This file contains a list of pharmaceutical products with their details.
export const products: Product[] = [
  {
    name: 'AZIRAP-500',
    slug: 'azirap-500-azithromycin-antibiotic-tablet',
    composition: 'Azithromycin Dihydrate equivalent to Azithromycin 500mg',
    fullComposition: 'Azithromycin Dihydrate IP eq. to Azithromycin 500mg',
    category: 'Tablets',
    therapeuticClass: 'Antibiotic',
    packaging: '10x3 Blister',
    mrp: 755,
    imageUrl: '/productswebp/AZIRAP-500.webp',
    imageAlt: 'AZIRAP-500 Azithromycin 500mg Antibiotic Tablets',
    visualAidUrl:
      '/visualaidswebp/azirap-500-azithromycin-antibiotic-tablet-visualaid.webp',
    visualAidAlt:
      'AZIRAP-500 - Azithromycin Dihydrate equivalent to Azithromycin 500mg Visual Aid',

    // SEO Optimization
    metaTitle:
      'AZIRAP-500 | Azithromycin 500mg Antibiotic Tablets - Rapid Pharmaceuticals',
    metaDescription:
      'AZIRAP-500 is a macrolide antibiotic for respiratory and bacterial infections. Effective for pneumonia, bronchitis, UTIs. Available at low MRP ₹755. Get info now.',
    keywords: [
      'azithromycin',
      'antibiotic tablet',
      'azirap 500',
      'respiratory infection treatment',
      'macrolide antibiotic',
      'AZIRAP',
    ],
    seoHeading:
      'AZIRAP-500: Azithromycin 500mg Antibiotic Tablet for Bacterial Infections',

    // Detailed Information
    introduction:
      'AZIRAP-500 is a broad-spectrum macrolide antibiotic designed to effectively treat various bacterial infections. With excellent tissue penetration and a prolonged half-life, it is particularly effective for respiratory tract infections and other serious bacterial ailments. This makes AZIRAP-500 an ideal choice for healthcare providers seeking a reliable and potent antibiotic option for managing common and resistant bacterial infections, providing effective treatment in a convenient tablet form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-AZR-500',
    therapeutic: 'Treatment of bacterial infections',
    indication:
      'Respiratory tract infections, Skin infections, Gastrointestinal infections',
    activeIngredient: 'Azithromycin 500mg',
    strength: '500mg',
    dosage: 'One tablet once daily for 3-5 days as directed by physician',

    uses: [
      'Treatment of respiratory tract infections (pneumonia, bronchitis)',
      'Skin and soft tissue infections',
      'Urinary tract infections',
      'Sexually transmitted infections',
      'Otitis media (ear infections)',
    ],
    sideEffects: [
      'Nausea and vomiting',
      'Abdominal pain or diarrhea',
      'Headache',
      'Dizziness',
      'Allergic reactions (rare)',
    ],
    contraindications: [
      'Hypersensitivity to azithromycin or macrolides',
      'QT prolongation history',
      'Severe hepatic disease',
    ],
    safetyAdvice: [
      'Take with or without food as directed',
      'Complete the full course even if symptoms improve',
      'Avoid in patients with QT prolongation',
      'May interact with other medications - inform your doctor',
      'Not recommended during pregnancy without medical advice',
      'Keep out of reach of children',
    ],
    precautions: [
      'Use with caution in patients with hepatic disease',
      'Monitor for superinfection during prolonged use',
      'Not recommended for patients under 12 years without medical supervision',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Keep in a dry place away from light.',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 238,
    medicalCategory: 'Antibiotics',
    authorName: 'Dr. Arun Kumar, MD',
    publicationDate: '2024-01-15',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How long should I take AZIRAP-500?',
        answer:
          "The typical course is 3-5 days as directed by your physician. It's important to complete the full course even if symptoms improve earlier to prevent antibiotic resistance.",
      },
      {
        question: 'Can AZIRAP-500 be taken with food?',
        answer:
          "Yes, AZIRAP-500 can be taken with or without food. However, taking it on an empty stomach may provide better absorption. Follow your doctor's specific instructions.",
      },
      {
        question: 'What are the common side effects?',
        answer:
          'Common side effects include mild nausea, abdominal discomfort, and diarrhea. These usually subside as your body adjusts. Report persistent symptoms to your doctor.',
      },
      {
        question: 'Is AZIRAP-500 safe during pregnancy?',
        answer:
          "AZIRAP-500 is generally considered safe during pregnancy, but should only be used on doctor's advice. Always inform your doctor if you are pregnant or planning to become pregnant.",
      },
    ],
  },
  {
    name: 'CEFIMELT-100DT',
    slug: 'cefimelt-100dt-cefixime-dispersible-tablet',
    composition: 'Cefixime 100mg (Dispersible Tablets)',
    fullComposition: 'Cefixime IP 100mg',
    category: 'Tablets',
    therapeuticClass: 'Antibiotic',
    packaging: '10x10 Alu Alu',
    mrp: 900,
    imageUrl: '/productswebp/CEFIMELT-100DT.webp',
    imageAlt: 'CEFIMELT-100DT Cefixime 100mg Dispersible Tablets',
    visualAidUrl:
      '/visualaidswebp/cefimelt-100dt-cefixime-dispersible-tablet-visualaid.webp',
    visualAidAlt:
      'CEFIMELT-100DT - Cefixime 100mg (Dispersible Tablets) Visual Aid',

    // SEO Optimization
    metaTitle:
      'CEFIMELT-100DT | Cefixime 100mg Dispersible Tablets - Pediatric Antibiotic',
    metaDescription:
      'CEFIMELT-100DT - Third-generation cephalosporin dispersible tablets for children. Treats respiratory and urinary infections effectively. Easy administration. MRP ₹900.',
    keywords: [
      'cefixime',
      'dispersible tablet',
      'pediatric antibiotic',
      'cephalosporin',
      'bacterial infection',
      'CEFIMELT',
    ],
    seoHeading:
      'CEFIMELT-100DT: Cefixime 100mg Dispersible Tablets for Infections',

    // Detailed Information
    introduction:
      'CEFIMELT-100DT is a third-generation cephalosporin antibiotic available as easy-to-administer dispersible tablets. Ideal for children and patients with difficulty swallowing, it provides broad-spectrum protection against common bacterial pathogens. This makes CEFIMELT-100DT an excellent choice for healthcare providers seeking a reliable and effective antibiotic option for treating respiratory tract infections, urinary tract infections, and other bacterial infections in pediatric patients, ensuring optimal therapeutic outcomes with convenient administration.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-CFX-100DT',
    therapeutic: 'Treatment of bacterial infections in children',
    indication:
      'Upper respiratory tract infections, Urinary tract infections, Otitis media',
    activeIngredient: 'Cefixime 100mg',
    strength: '100mg',
    dosage:
      'One dispersible tablet dissolved in water, twice daily for 5-7 days as prescribed',

    uses: [
      'Upper respiratory tract infections',
      'Lower respiratory tract infections',
      'Urinary tract infections',
      'Otitis media',
      'Gastrointestinal infections',
    ],
    sideEffects: [
      'Diarrhea',
      'Nausea',
      'Vomiting',
      'Abdominal discomfort',
      'Allergic reactions',
    ],
    contraindications: [
      'Allergy to cephalosporins or penicillins',
      'Severe renal impairment',
    ],
    safetyAdvice: [
      'Dissolve tablets in water for easier consumption',
      'Complete the full course of treatment',
      'Inform doctor if allergic to penicillins',
      'May cause diarrhea - consult if severe',
      'Not suitable for patients with cephalosporin allergy',
      'Store in cool, dry place',
    ],
    precautions: [
      'Use with caution in patients with renal disease',
      'Monitor for allergic reactions',
      'Suitable for children aged 6 months and above',
    ],

    storageConditions:
      'Store below 25°C in a dry place. Protect from moisture and light.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 156,
    medicalCategory: 'Antibiotics',
    authorName: 'Dr. Priya Sharma, MD, Pediatrics',
    publicationDate: '2024-02-20',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How do I administer CEFIMELT-100DT to my child?',
        answer:
          'Dissolve the tablet in a small amount of water to form a suspension, then give it to your child. This dispersible form makes it easy for children to consume without difficulty.',
      },
      {
        question: 'What is the dosage for children?',
        answer:
          "The typical dose is one dispersible tablet (100mg) twice daily for 5-7 days. Always follow your pediatrician's specific prescription as dosage may vary based on age and weight.",
      },
      {
        question: 'Can this cause allergic reactions?',
        answer:
          'Allergic reactions are rare but possible. Stop use and seek medical attention if your child shows signs of rash, itching, swelling, or difficulty breathing.',
      },
      {
        question: 'What should I do if I miss a dose?',
        answer:
          "Take the missed dose as soon as you remember. However, skip it if it's almost time for the next dose. Never double dose.",
      },
    ],
  },
  {
    name: 'CEFIMELT-200LB',
    slug: 'cefimelt-200lb-cefixime-lactic-acid-bacillus',
    composition: 'Cefixime 200mg + Lactic Acid Bacillus',
    fullComposition:
      'Cefixime IP 200mg + Lactic Acid Bacillus 60 million spores',
    category: 'Tablets',
    therapeuticClass: 'Antibiotic',
    packaging: '10x10 Alu Alu',
    mrp: 1600,
    imageUrl: '/productswebp/CEFIMELT-200LB.webp',
    imageAlt: 'CEFIMELT-200LB Cefixime 200mg with Probiotics',
    visualAidUrl:
      '/visualaidswebp/cefimelt-200lb-cefixime-lactic-acid-bacillus-visualaid.webp',
    visualAidAlt:
      'CEFIMELT-200LB - Cefixime 200mg + Lactic Acid Bacillus Visual Aid',

    // SEO Optimization
    metaTitle:
      'CEFIMELT-200LB | Cefixime 200mg + Probiotics - Antibiotic with Gut Protection',
    metaDescription:
      'CEFIMELT-200LB combines cefixime antibiotic with lactic acid bacillus probiotics. Treats infections while protecting gut health. MRP ₹1600. Buy now from Rapid Pharmaceuticals.',
    keywords: [
      'cefixime 200mg',
      'antibiotic with probiotics',
      'lactic acid bacillus',
      'gut health',
      'cephalosporin',
      'CEFIMELT',
    ],
    seoHeading:
      'CEFIMELT-200LB: Advanced Antibiotic with Probiotic Protection for Gut Health',

    // Detailed Information
    introduction:
      'CEFIMELT-200LB is an innovative combination formulation that pairs the potent antibiotic cefixime with beneficial probiotic bacteria. This advanced formulation helps treat bacterial infections while maintaining and restoring healthy gut flora. The inclusion of lactic acid bacillus probiotics helps reduce the risk of antibiotic-associated diarrhea and supports digestive health during and after antibiotic therapy. This makes CEFIMELT-200LB an ideal choice for healthcare providers seeking a comprehensive treatment option that not only effectively combats infections but also prioritizes patient well-being by protecting gut health, providing a balanced approach to antibiotic therapy in a convenient tablet form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-CFX-200LB',
    therapeutic: 'Treatment of bacterial infections with gut protection',
    indication:
      'Respiratory, urinary, and gastrointestinal infections with probiotic support',
    activeIngredient: 'Cefixime 200mg + Lactic Acid Bacillus',
    strength: '200mg + 60 million spores',
    dosage: 'One tablet twice daily for 5-7 days or as prescribed by physician',

    uses: [
      'Respiratory tract infections',
      'Urinary tract infections',
      'Gastrointestinal infections',
      'Treatment while maintaining gut flora',
      'Prevention of antibiotic-associated diarrhea',
    ],
    sideEffects: [
      'Minimal side effects due to probiotic inclusion',
      'Rare: Allergic reactions to cephalosporin',
      'Possible mild digestive adjustment',
    ],
    contraindications: [
      'Hypersensitivity to cephalosporins or penicillins',
      'Severe renal disease',
    ],
    safetyAdvice: [
      'Take as prescribed without interruption',
      'Complete the full antibiotic course',
      'Probiotics aid in maintaining intestinal health',
      'Inform doctor of any allergies',
      'Not recommended for severe immunocompromised patients',
      'Keep in cool, dry place',
    ],
    precautions: [
      'Patients with renal impairment require dose adjustment',
      'Monitor for allergic reactions',
      'May interact with other oral medications',
    ],

    storageConditions:
      'Store at 2-8°C. Refrigerate for optimal potency of probiotics. Protect from heat and moisture.',
    shelfLife: '24 months',

    avgRating: 4.8,
    reviewCount: 314,
    medicalCategory: 'Antibiotics',
    authorName: 'Dr. Vikram Patel, MD, Gastroenterology',
    publicationDate: '2024-03-10',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'Why does CEFIMELT-200LB have probiotics?',
        answer:
          'The lactic acid bacillus (probiotics) in CEFIMELT-200LB helps maintain beneficial gut bacteria while antibiotics treat the infection. This reduces the risk of antibiotic-associated diarrhea.',
      },
      {
        question: 'Should I take this tablet with any special precautions?',
        answer:
          "Keep the medicine refrigerated at 2-8°C to maintain probiotic potency. Take as directed by your doctor - typically one tablet twice daily. Don't stop abruptly.",
      },
      {
        question: 'Does this prevent all antibiotic side effects?',
        answer:
          'While the probiotics significantly reduce antibiotic-associated diarrhea, some people may still experience mild digestive changes. This is normal and usually temporary.',
      },
      {
        question: 'Can I take this with other medications?',
        answer:
          "Inform your doctor about all medications you're taking. Some medicines may interact. Generally, it should be taken 1-2 hours apart from other oral medications.",
      },
    ],
  },
  {
    name: 'CEFIMELT-S 1.5',
    slug: 'cefimelt-s-1-5-ceftriaxone-sulbactam-injection',
    composition: 'Ceftriaxone + Sulbactam',
    fullComposition: 'Ceftriaxone Sodium IP 1g + Sulbactam Sodium IP 500mg',
    category: 'Injections',
    therapeuticClass: 'Antibiotic',
    packaging: 'Single Vial',
    mrp: 227.5,
    imageUrl: '/productswebp/CEFIMELT-S 1.5GM.webp',
    imageAlt: 'CEFIMELT-S 1.5 Ceftriaxone Sulbactam Injectable Antibiotic',
    visualAidUrl:
      '/visualaidswebp/cefimelt-s-1-5-ceftriaxone-sulbactam-injection-visualaid.webp',
    visualAidAlt: 'CEFIMELT-S 1.5 - Ceftriaxone + Sulbactam Visual Aid',

    // SEO Optimization
    metaTitle:
      'CEFIMELT-S 1.5 | Ceftriaxone + Sulbactam Injection - Rapid Pharmaceuticals',
    metaDescription:
      'CEFIMELT-S 1.5 is a combination injectable antibiotic with Ceftriaxone 1g + Sulbactam 500mg for serious gram-negative infections. MRP ₹227.5.',
    keywords: [
      'ceftriaxone sulbactam',
      'combination antibiotic',
      'hospital infections',
      'sepsis treatment',
      'CEFIMELT',
    ],
    seoHeading:
      'CEFIMELT-S 1.5: Ceftriaxone + Sulbactam for Serious Infections',

    // Detailed Information
    introduction:
      'CEFIMELT-S 1.5 is a combination injectable antibiotic containing a third-generation cephalosporin with beta-lactamase inhibitor, effective against resistant gram-negative and mixed infections. This formulation is ideal for treating serious infections such as hospital-acquired infections, sepsis, and severe pneumonia, providing broad-spectrum coverage and enhanced efficacy in a convenient single vial for intravenous administration under medical supervision. This makes CEFIMELT-S 1.5 a critical option for healthcare providers managing complex infections in hospital settings.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-CTX-SUL-1.5',
    therapeutic: 'Treatment of severe bacterial infections and sepsis',
    indication:
      'Serious gram-negative infections, Hospital-acquired infections, Sepsis',
    activeIngredient: 'Ceftriaxone 1g + Sulbactam 500mg',
    strength: '1g/0.5g per vial',
    dosage:
      '1.5g reconstituted with sterile water for injection, administered IV or IM every 12 to 24 hours as directed by physician',

    uses: [
      'Serious bacterial infections requiring IV therapy',
      'Hospital-acquired infections',
      'Sepsis and severe pneumonia',
      'Post-operative prophylaxis',
      'Resistant gram-negative infections',
    ],
    sideEffects: [
      'Pain at injection site',
      'Phlebitis',
      'Nausea and vomiting',
      'Diarrhea',
      'Allergic reactions',
    ],
    contraindications: [
      'Hypersensitivity to cephalosporins',
      'Severe renal disease',
    ],
    safetyAdvice: [
      'For intravenous or intramuscular use only',
      'Administer under medical supervision',
      'Check for hypersensitivity to penicillins',
      'Monitor renal function in elderly patients',
      'Use with caution in patients with liver disease',
      'Reconstitute with sterile water as directed',
    ],
    precautions: [
      'Monitor renal function',
      'Reconstitute correctly',
      'IV administration required',
    ],

    storageConditions: 'Store at 2-8°C. Protect from light.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 112,
    medicalCategory: 'Antibiotics',
    authorName: 'Dr. Rajesh Dixit, Infectious Disease Specialist',
    publicationDate: '2024-03-22',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is CEFIMELT-S 1.5 used for?',
        answer:
          'CEFIMELT-S 1.5 is a broad-spectrum antibiotic injection combining Ceftriaxone and Sulbactam, used to treat severe bacterial infections such as meningitis, sepsis, and abdominal infections.',
      },
      {
        question: 'Why is Sulbactam combined with Ceftriaxone?',
        answer:
          "Sulbactam is a beta-lactamase inhibitor that prevents bacteria from destroying Ceftriaxone, thereby overcoming drug resistance and widening the antibiotic's effectiveness.",
      },
      {
        question: 'How is CEFIMELT-S 1.5 administered?',
        answer:
          'It is administered as an injection directly into a vein (intravenously) or a muscle (intramuscularly) by a healthcare professional.',
      },
      {
        question:
          'Can patients with penicillin allergy receive CEFIMELT-S 1.5?',
        answer:
          'Use with extreme caution. Cross-sensitivity can occur between penicillins and cephalosporins. Inform your doctor of any allergies before administration.',
      },
    ],
  },
  {
    name: 'CLARYMONT-L',
    slug: 'clarymont-l-montelukast-levocetirizine-allergy',
    composition: 'Montelukast + Levocetirizine',
    fullComposition:
      'Montelukast Sodium IP eq. to Montelukast 10mg + Levocetirizine Dihydrochloride IP 5mg',
    category: 'Tablets',
    therapeuticClass: 'Antiallergic & Respiratory',
    packaging: '10x10 Alu Alu',
    mrp: 999.9,
    imageUrl: '/productswebp/CLARYMONT-L.webp',
    imageAlt: 'CLARYMONT-L Montelukast Levocetirizine Allergy Tablet',
    visualAidUrl:
      '/visualaidswebp/clarymont-l-montelukast-levocetirizine-allergy-visualaid.webp',
    visualAidAlt: 'CLARYMONT-L - Montelukast + Levocetirizine Visual Aid',

    // SEO Optimization
    metaTitle: 'CLARYMONT-L | Montelukast + Levocetirizine - Allergy Relief',
    metaDescription:
      'CLARYMONT-L combination tablet for allergic rhinitis and asthma with leukotriene antagonist and antihistamine. MRP ₹999.90.',
    keywords: [
      'montelukast',
      'levocetirizine',
      'allergic rhinitis',
      'asthma',
      'allergy relief',
    ],
    seoHeading: 'CLARYMONT-L: Montelukast + Levocetirizine for Allergy Relief',

    // Detailed Information
    introduction:
      'CLARYMONT-L is a comprehensive combination therapy merging leukotriene receptor antagonist (montelukast) with antihistamine (levocetirizine) for potent relief from allergic rhinitis, seasonal and perennial allergies, sneezing, nasal congestion, and mild asthma symptoms. The synergistic dual-mechanism approach targets multiple inflammatory pathways simultaneously for superior allergy symptom control and improved quality of life with convenient once-daily dosing. This makes CLARYMONT-L an ideal choice for healthcare providers seeking an effective and convenient solution for managing allergic conditions and mild asthma in a single tablet form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-MON-LEV-10',
    therapeutic:
      'Treatment of allergic rhinitis, asthma symptoms, and chronic urticaria',
    indication: 'Allergic rhinitis, mild asthma, urticaria, allergic reactions',
    activeIngredient: 'Montelukast 10mg + Levocetirizine 5mg',
    strength: '10mg + 5mg per tablet',
    dosage:
      'One tablet once daily in the evening, with or without food, as directed by physician',

    uses: [
      'Allergic rhinitis (seasonal and perennial)',
      'Mild to moderate persistent asthma',
      'Urticaria (hives)',
      'Allergic conjunctivitis',
      'Prevention of exercise-induced asthma',
    ],
    sideEffects: [
      'Drowsiness or fatigue',
      'Headache',
      'Dry mouth',
      'Behavioral changes (rare)',
      'Diarrhea',
    ],
    contraindications: ['Severe asthma attacks', 'Hypersensitivity'],
    safetyAdvice: [
      'May cause drowsiness - avoid driving initially',
      'Take tablet as a whole; do not crush',
      'Not a rescue medication for acute asthma',
      'Continue asthma medications as prescribed',
      'Consult doctor if symptoms worsen',
      'Keep out of reach of children',
    ],
    precautions: [
      'May cause drowsiness',
      'Not rescue medication',
      'Continue other medications',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from moisture.',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 215,
    medicalCategory: 'Antiallergic & Respiratory',
    authorName: 'Dr. Mahesh Gupta, Pulmonologist',
    publicationDate: '2024-05-10',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is CLARYMONT-L used for?',
        answer:
          'CLARYMONT-L combines Montelukast and Levocetirizine to treat symptoms of allergic rhinitis, such as sneezing, runny nose, watery eyes, and nasal congestion, as well as chronic skin allergy (hives).',
      },
      {
        question: 'How does CLARYMONT-L help with How does CLARYMONT-L work?',
        answer:
          'Levocetirizine blocks histamine (a chemical that triggers allergic reactions), while Montelukast blocks leukotriene (a chemical that causes inflammation in the airways), providing comprehensive allergy relief.',
      },
      {
        question: 'When is the best time to take CLARYMONT-L?',
        answer:
          'It is typically taken once daily, preferably in the evening, with or without food.',
      },
      {
        question:
          'How does CLARYMONT-L help with Does CLARYMONT-L cause drowsiness?',
        answer:
          'Yes, Levocetirizine can cause mild drowsiness in some patients. Avoid driving or operating machinery until you know how the medication affects you.',
      },
    ],
  },
  {
    name: 'COFIRAP',
    slug: 'cofirap-ambroxol-terbutaline-cough-syrup',
    composition: 'Ambroxol + Terbutaline + Guaiphenesin + Menthol',
    fullComposition:
      'Ambroxol Hydrochloride IP 15mg + Terbutaline Sulphate IP 1.25mg + Guaiphenesin IP 50mg + Menthol IP 2mg per 5ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Cough & Cold',
    packaging: '100ml',
    mrp: 125,
    imageUrl: '/productswebp/COFIRAP.webp',
    imageAlt: 'COFIRAP Cough Cold Syrup Ambroxol Terbutaline',
    visualAidUrl:
      '/visualaidswebp/cofirap-ambroxol-terbutaline-cough-syrup-visualaid.webp',
    visualAidAlt:
      'COFIRAP - Ambroxol + Terbutaline + Guaiphenesin + Menthol Visual Aid',

    // SEO Optimization
    metaTitle: 'COFIRAP | Cough Cold Syrup - Ambroxol Terbutaline - ₹125',
    metaDescription:
      'COFIRAP cough and cold syrup with ambroxol, terbutaline and menthol for respiratory relief. MRP ₹125.',
    keywords: [
      'cough syrup',
      'ambroxol',
      'terbutaline',
      'bronchodilator',
      'cold relief',
    ],
    seoHeading: 'COFIRAP: Cough & Cold Relief Syrup with Bronchodilator',

    // Detailed Information
    introduction:
      'COFIRAP is a scientifically formulated cough and cold syrup combining ambroxol (mucolytic), terbutaline (bronchodilator), guaiphenesin (expectorant), and menthol for comprehensive respiratory relief. This powerful combination breaks down viscous mucus, relaxes bronchial muscles, and soothes irritated respiratory tracts providing rapid relief from dry and productive cough within 2-3 hours with sustained effectiveness for extended periods. This makes COFIRAP an ideal choice for healthcare providers seeking a multi-symptom cough and cold solution that addresses both mucus clearance and bronchial relaxation in a convenient syrup form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-CFR-ATG',
    therapeutic: 'Relief of productive wet cough and bronchospasm',
    indication: 'Dry cough, productive cough, cold, bronchitis symptoms',
    activeIngredient: 'Ambroxol + Terbutaline + Guaiphenesin + Menthol',
    strength: 'Per 5ml',
    dosage: '5-10 ml two to three times daily, or as prescribed by physician',

    uses: [
      'Dry cough and productive cough',
      'Bronchitis symptoms',
      'Asthma-related coughing',
      'Common cold with congestion',
      "Smoker's cough relief",
    ],
    sideEffects: [
      'Tremor (from terbutaline)',
      'Palpitations',
      'Headache',
      'Dizziness',
      'Gastrointestinal upset',
    ],
    contraindications: ['Cardiac arrhythmias', 'Hyperthyroidism'],
    safetyAdvice: [
      'Shake well before use',
      'Measure dose carefully using provided cup',
      'Not suitable for patients with cardiac problems',
      'Avoid overdose to prevent tremor',
      'Use under medical supervision in diabetes patients',
      'Store at room temperature',
    ],
    precautions: [
      'Shake before use',
      'Measure accurately',
      'Avoid in cardiac conditions',
    ],

    storageConditions:
      'Store at room temperature away from light and moisture.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 245,
    medicalCategory: 'Cough & Cold',
    authorName: 'Dr. Priya Menon, Pulmonologist',
    publicationDate: '2024-03-10',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How frequently should COFIRAP be taken?',
        answer: 'Every 6-8 hours, max 4 doses daily',
      },
      {
        question: 'Is COFIRAP safe and suitable for children?',
        answer: 'Recommended for 6+ years under supervision',
      },
      {
        question: 'How quickly does COFIRAP start showing results?',
        answer: 'Relief in 2-3 hours',
      },
      {
        question: 'Does taking COFIRAP cause drowsiness or sleepiness?',
        answer: 'Possible - avoid driving',
      },
    ],
  },
  {
    name: 'COFIRAP-D',
    slug: 'cofirap-d-dextromethorphan-cold-cough',
    composition: 'Dextromethorphan + Phenylephrine + Chlorpheniramine',
    fullComposition:
      'Dextromethorphan Hydrobromide IP 10mg + Phenylephrine Hydrochloride IP 5mg + Chlorpheniramine Maleate IP 2mg per 5ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Cough & Cold',
    packaging: '100ml',
    mrp: 125,
    imageUrl: '/productswebp/COFIRAP-D.webp',
    imageAlt: 'COFIRAP-D Cough Cold Syrup Dextromethorphan',
    visualAidUrl:
      '/visualaidswebp/cofirap-d-dextromethorphan-cold-cough-visualaid.webp',
    visualAidAlt:
      'COFIRAP-D - Dextromethorphan + Phenylephrine + Chlorpheniramine Visual Aid',

    // SEO Optimization
    metaTitle: 'COFIRAP-D Cough & Cold Syrup - ₹125 | Rapid Pharmaceuticals',
    metaDescription:
      'COFIRAP-D cough and cold syrup for fast relief from cough, congestion and allergies. MRP ₹125. Effective relief.',
    keywords: [
      'cough syrup',
      'cold relief',
      'dextromethorphan',
      'phenylephrine',
      'COFIRAP-D',
    ],
    seoHeading: 'COFIRAP-D Cough & Cold Relief Syrup - Fast Acting',

    // Detailed Information
    introduction:
      'COFIRAP-D is a comprehensive cold formula combining dextromethorphan (cough suppressant), phenylephrine (decongestant), and chlorpheniramine (antihistamine) for complete relief from cough, nasal congestion, sneezing, and allergic rhinitis. Fast-acting within 30 minutes to 1 hour, COFIRAP-D is ideal for multi-symptom cold management through convenient liquid syrup formulation enabling easy administration. This makes COFIRAP-D an excellent choice for healthcare providers seeking an effective and comprehensive solution for managing common cold symptoms and allergies in a single, easy-to-use product.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-CFD-DCC',
    therapeutic:
      'Relief of dry irritating cough, nasal congestion, and allergic symptoms',
    indication: 'Cough, nasal congestion, allergic rhinitis',
    activeIngredient: 'Dextromethorphan + Phenylephrine + Chlorpheniramine',
    strength: 'Per 5ml',
    dosage: '5-10 ml three to four times daily, or as prescribed by physician',

    uses: [
      'Dry cough suppression',
      'Nasal congestion',
      'Sneezing and runny nose',
      'Common cold relief',
      'Allergy-related cough',
    ],
    sideEffects: [
      'Drowsiness',
      'Dry mouth',
      'Dizziness',
      'Nervousness (rare)',
      'Urinary retention',
    ],
    contraindications: ['Severe hypertension', 'Glaucoma', 'MAOI use'],
    safetyAdvice: [
      'May cause drowsiness - avoid machinery operation',
      'Do not use for more than 7 days',
      'Avoid alcoholic beverages during treatment',
      'Measure doses accurately',
      'Not for children under 2 years',
      'Keep away from heat and direct sunlight',
    ],
    precautions: [
      'Avoid driving',
      'May cause drowsiness',
      'Not for children under 2 years',
    ],

    storageConditions: 'Store at 15-30°C, away from moisture and sunlight',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 198,
    medicalCategory: 'Cough & Cold',
    authorName: 'Dr. Arjun Patel, Respiratory Specialist',
    publicationDate: '2024-01-22',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What does the D component represent in COFIRAP-D?',
        answer: 'Denotes decongestant component addition',
      },
      {
        question: 'How does COFIRAP-D differ from the standard version?',
        answer: 'D version adds nasal decongestant',
      },
      {
        question: 'Is COFIRAP-D formulated specifically for a dry cough?',
        answer: 'Effective for dry coughs with congestion',
      },
      {
        question:
          'Are there any known drug interactions when taking COFIRAP-D?',
        answer: 'Consult doctor if on BP meds',
      },
    ],
  },
  {
    name: 'COFIRAP-LS',
    slug: 'cofirap-ls-ambroxol-levosalbutamol-respiratory',
    composition: 'Ambroxol 30mg + Levosalbutamol 1mg + Guaifenesin 50mg/5ml',
    fullComposition:
      'Ambroxol Hydrochloride IP 30mg + Levosalbutamol Hydrochloride IP 1mg + Guaifenesin IP 50mg per 5ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Cough & Cold',
    packaging: '100ml',
    mrp: 125,
    imageUrl: '/productswebp/COFIRAP-LS.webp',
    imageAlt: 'COFIRAP-LS Respiratory Cough Syrup Ambroxol',
    visualAidUrl:
      '/visualaidswebp/cofirap-ls-ambroxol-levosalbutamol-respiratory-visualaid.webp',
    visualAidAlt:
      'COFIRAP-LS - Ambroxol 30mg + Levosalbutamol 1mg + Guaifenesin 50mg/5ml Visual Aid',

    // SEO Optimization
    metaTitle: 'COFIRAP-LS Cough Syrup - Ambroxol Formula | ₹125',
    metaDescription:
      'COFIRAP-LS with Ambroxol, Levosalbutamol & Guaifenesin for productive cough relief. MRP ₹125. Bronchial support.',
    keywords: [
      'productive cough',
      'ambroxol',
      'levosalbutamol',
      'expectorant',
      'COFIRAP-LS',
    ],
    seoHeading: 'COFIRAP-LS Productive Cough Syrup with Ambroxol',

    // Detailed Information
    introduction:
      'COFIRAP-LS is specialized respiratory formula combining ambroxol (mucolytic), levosalbutamol (selective bronchodilator), and guaiphenesin (expectorant) for productive cough management and bronchial support. Targeting root causes of respiratory distress through mucus reduction, bronchial relaxation, and airway clearance facilitation, COFIRAP-LS provides sustained symptom relief up to 12 hours and is particularly valuable for asthma, bronchitis, and respiratory conditions. This makes COFIRAP-LS an ideal choice for healthcare providers seeking a comprehensive and effective solution for managing productive coughs and associated respiratory symptoms in a convenient syrup form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-CLS-ALG',
    therapeutic:
      'Relief of productive cough with bronchospasm in asthmatic bronchitis',
    indication: 'Productive cough, bronchitis, asthma symptoms',
    activeIngredient: 'Ambroxol + Levosalbutamol + Guaifenesin',
    strength: 'Per 5ml',
    dosage: '5-10 ml three times daily, or as directed by physician',

    uses: [
      'Productive cough with bronchospasm',
      'Bronchial asthma symptoms',
      'Chronic bronchitis',
      'Mucus clearance assistance',
      'Breathing difficulty relief',
    ],
    sideEffects: [
      'Tremor from beta-agonist',
      'Palpitations',
      'Headache',
      'Muscle cramps',
      'Nausea',
    ],
    contraindications: [
      'Cardiac arrhythmias',
      'Hyperthyroidism',
      'Breastfeeding',
    ],
    safetyAdvice: [
      'Shake bottle thoroughly before each use',
      'Use calibrated measuring cup for dosing',
      'Not suitable for patients with cardiac arrhythmias',
      'Monitor blood pressure regularly',
      'Consult doctor if tremor is severe',
      'Do not store in humid environments',
    ],
    precautions: [
      'Monitor heart rate',
      'Use caution in diabetes',
      'May cause tremor',
    ],

    storageConditions: 'Store at 15-30°C, protect from light',
    shelfLife: '24 months',

    avgRating: 4.4,
    reviewCount: 167,
    medicalCategory: 'Cough & Cold',
    authorName: 'Dr. Vikram Singh, Chest Physician',
    publicationDate: '2024-04-05',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What does the LS formulation in COFIRAP-LS stand for?',
        answer: 'Long Suspension formulation',
      },
      {
        question: 'How does COFIRAP-LS help with Duration?',
        answer: '8-12 hours per dose',
      },
      {
        question: 'Is it safe to use COFIRAP-LS overnight or during sleep?',
        answer: 'Yes, good for bedtime',
      },
      {
        question: 'Should COFIRAP-LS be taken with a full glass of water?',
        answer: 'Take with full glass, do not crush',
      },
    ],
  },
  {
    name: 'D3NOW',
    slug: 'd3now-vitamin-d3-60000-iu-supplement',
    composition: 'Vitamin D3 60000 IU',
    fullComposition: 'Cholecalciferol (Vitamin D3) IP 60000 IU',
    category: 'Capsules',
    therapeuticClass: 'Vitamin Supplement',
    packaging: '10x1x4 Blister',
    mrp: 1299,
    imageUrl: '/productswebp/D3 NOW-2.webp',
    imageAlt: 'D3NOW Vitamin D3 60000 IU Supplement Capsule',
    visualAidUrl:
      '/visualaidswebp/d3now-vitamin-d3-60000-iu-supplement-visualaid.webp',
    visualAidAlt: 'D3NOW - Vitamin D3 60000 IU Visual Aid',

    // SEO Optimization
    metaTitle: 'D3NOW | Vitamin D3 60000 IU - Supplement - ₹1299',
    metaDescription:
      'D3NOW high-potency vitamin D3 60000 IU for vitamin D deficiency and bone health support. MRP ₹1299.',
    keywords: [
      'vitamin D3',
      'D3 supplement',
      'cholecalciferol',
      'bone health',
      'immune support',
    ],
    seoHeading: 'D3NOW: High-Potency Vitamin D3 60000 IU Supplement',

    // Detailed Information
    introduction:
      'D3NOW is high-potency vitamin D3 supplement delivering 60,000 IU per capsule, essential for correcting vitamin D deficiency, supporting bone mineralization, calcium absorption, immune system function, mood regulation, and comprehensive wellness across all life stages. Regular D3NOW supplementation ensures optimal vitamin D status for disease prevention and overall health maintenance. This makes D3NOW an ideal choice for healthcare providers seeking a potent and effective vitamin D3 solution for patients with deficiency, bone health concerns, or those requiring immune support in a convenient capsule form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-D3-60KIU',
    therapeutic:
      'Treatment and prevention of Vitamin D deficiency and osteoporosis',
    indication:
      'Vitamin D deficiency, bone health, calcium absorption, immune support',
    activeIngredient: 'Cholecalciferol 60000 IU',
    strength: '60000 IU per capsule',
    dosage:
      'Take as prescribed by a healthcare professional. The dosage, frequency and duration depend on individual vitamin D levels and clinical requirements.',
    uses: [
      'Vitamin D deficiency treatment',
      'Bone health and osteoporosis prevention',
      'Calcium absorption enhancement',
      'Immune system support',
      'Seasonal affective disorder support',
    ],
    sideEffects: [
      'Hypercalcemia (excessive calcium)',
      'Nausea',
      'Weakness',
      'Kidney problems (with overdose)',
      'Irritability',
    ],
    contraindications: [
      'Hypercalcemia',
      'Sarcoidosis',
      'Severe kidney disease',
    ],
    safetyAdvice: [
      'Take as directed; do not exceed recommended dose',
      'Maintain adequate calcium intake',
      'Regular monitoring of calcium levels recommended',
      'Inform doctor about kidney disease or sarcoidosis',
      'Take with meals for better absorption',
      'Keep away from excessive heat',
    ],
    precautions: [
      'Monitor calcium levels',
      'Maintain hydration',
      'Regular monitoring advised',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from heat.',
    shelfLife: '18 months',

    avgRating: 4.8,
    reviewCount: 312,
    medicalCategory: 'Vitamin Supplements',
    authorName: 'Dr. Neha Gupta, Nutritionist',
    publicationDate: '2024-05-12',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'Who is the primary target group who should take D3NOW?',
        answer: 'Limited sun exposure, dietary restrictions, 50+ years',
      },
      {
        question: 'What is the standard recommended daily dose of D3NOW?',
        answer:
          'D3NOW contains 60,000 IU of Vitamin D3 per capsule. It should be taken only as directed by a healthcare professional. Do not take this high-strength capsule daily unless specifically prescribed.',
      },
      {
        question: 'What is the best time of day for taking D3NOW?',
        answer: 'With meals containing healthy fats',
      },
      {
        question: 'Are there any known drug interactions when taking D3NOW?',
        answer: 'Consult if taking calcium or other meds',
      },
    ],
  },
  {
    name: 'D3NOW NANO',
    slug: 'd3now-nano-vitamin-d3-liquid-solution',
    composition: 'Vitamin D3 Oral Solution 60000 IU',
    fullComposition: 'Cholecalciferol (Vitamin D3) IP 60000 IU per 5ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Vitamin Supplement',
    packaging: '4x5ml Shots',
    mrp: 320,
    imageUrl: '/productswebp/D3 NOW.webp',
    imageAlt: 'D3NOW NANO Vitamin D3 Liquid Shots 60000 IU',
    visualAidUrl:
      '/visualaidswebp/d3now-nano-vitamin-d3-liquid-solution-visualaid.webp',
    visualAidAlt: 'D3NOW NANO - Vitamin D3 Oral Solution 60000 IU Visual Aid',

    // SEO Optimization
    metaTitle: 'D3NOW NANO Vitamin D3 60000 IU Liquid - ₹320 | Rapid',
    metaDescription:
      'D3NOW NANO Vitamin D3 60000 IU liquid solution for bone health and immunity. Easy nano formulation. MRP ₹320.',
    keywords: [
      'vitamin d3 liquid',
      'cholecalciferol',
      '60000 IU',
      'nano formula',
      'D3NOW',
    ],
    seoHeading: 'D3NOW NANO Vitamin D3 60000 IU Nano Solution',

    // Detailed Information
    introduction:
      'D3NOW NANO offers revolutionary vitamin D3 in convenient nano-shot liquid format ensuring rapid bioavailability and superior absorption with weekly dosing. This innovative formulation is ideal for patients with swallowing difficulties, elderly patients, children, and individuals with malabsorption issues, enabling rapid deficiency correction and consistent vitamin D status maintenance. This makes D3NOW NANO an excellent choice for healthcare providers seeking a potent, fast-acting, and easy-to-administer vitamin D3 solution for patients with deficiency, bone health concerns, or those requiring immune support in a convenient liquid form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-D3N-60000',
    therapeutic: 'Rapid correction of severe Vitamin D3 deficiency',
    indication: 'Vitamin D deficiency, osteoporosis prevention, immune support',
    activeIngredient: 'Cholecalciferol (Vitamin D3) 60000 IU',
    strength: '60000 IU per 5ml',
    dosage:
      '5 ml (one bottle) once weekly with meals or as directed by physician',

    uses: [
      'Quick vitamin D supplementation',
      'Easy administration for children',
      'Rapid deficiency correction',
      'Bone mineralization support',
      'Seasonal vitamin D boost',
    ],
    sideEffects: [
      'Gastrointestinal upset (rare)',
      'Metallic taste',
      'Hypercalcemia with overdose',
      'Nausea',
      'Constipation',
    ],
    contraindications: ['Hypercalcemia', 'Vitamin D toxicity', 'Renal disease'],
    safetyAdvice: [
      'Shake well before use',
      'Follow dosing schedule strictly',
      'Monitor for signs of vitamin D toxicity',
      'Adequate hydration recommended',
      'Store in cool place away from light',
      'Consult doctor for prolonged use',
    ],
    precautions: [
      'Monitor calcium levels',
      'Adequate hydration required',
      'Regular testing advised',
    ],

    storageConditions: 'Store at 15-30°C in cool, dry place',
    shelfLife: '18 months',

    avgRating: 4.7,
    reviewCount: 276,
    medicalCategory: 'Vitamin Supplements',
    authorName: 'Dr. Arun Desai, Metabolic Specialist',
    publicationDate: '2024-06-18',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question:
          'What is the advantage of D3NOW NANO nano-formulation over standard versions?',
        answer: 'Better bioavailability, faster absorption',
      },
      {
        question: 'What is the general safety profile of D3NOW NANO?',
        answer: 'Better absorption at lower doses',
      },
      {
        question: 'How quickly does D3NOW NANO start showing results?',
        answer: '2-4 weeks for noticeable improvement',
      },
      {
        question: 'Is D3NOW NANO safe and suitable for children?',
        answer: 'Yes, at reduced dosage with pediatrician guidance',
      },
    ],
  },
  {
    name: 'DECARAP 50',
    slug: 'decarap-50-nandrolone-decanoate-injection',
    composition: 'Nandrolone Decanoate 50mg/ml',
    fullComposition: 'Nandrolone Decanoate IP 50mg per ml',
    category: 'Injections',
    therapeuticClass: 'Steroid',
    packaging: '1x2ml Combo Pack',
    mrp: 151,
    imageUrl: '/productswebp/DECARAP-50.webp',
    imageAlt: 'DECARAP 50 Nandrolone Decanoate Injectable Steroid',
    visualAidUrl:
      '/visualaidswebp/decarap-50-nandrolone-decanoate-injection-visualaid.webp',
    visualAidAlt: 'DECARAP 50 - Nandrolone Decanoate 50mg/ml Visual Aid',

    // SEO Optimization
    metaTitle: 'DECARAP 50 | Nandrolone Decanoate 50mg - Anabolic Steroid',
    metaDescription:
      'DECARAP 50 medical-grade anabolic steroid (Nandrolone Decanoate 50mg/ml) for protein malnutrition and muscle wasting. MRP ₹151.',
    keywords: [
      'nandrolone decanoate',
      'anabolic steroid',
      'muscle wasting',
      'protein deficiency',
      'DECARAP',
    ],
    seoHeading:
      'DECARAP 50: Nandrolone Decanoate for Medical Nutritional Support',

    // Detailed Information
    introduction:
      'DECARAP 50 is medical-grade anabolic steroid (nandrolone decanoate) for therapeutic treatment of severe protein-energy malnutrition, pathological muscle wasting, and specific anemias under rigorous medical supervision. Promoting nitrogen retention and protein synthesis, DECARAP 50 effectively reverses catabolic states, restores muscle mass in debilitated patients, and accelerates recovery from cancer cachexia, chronic wounds, severe burns, and major surgical recovery. This makes DECARAP 50 an essential option for healthcare providers managing complex nutritional deficiencies and muscle wasting conditions in a controlled clinical setting.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-NND-DEC-50',
    therapeutic:
      'Management of catabolic states, severe malnutrition, and osteoporosis',
    indication:
      'Protein deficiency, muscle wasting, anemia management, recovery',
    activeIngredient: 'Nandrolone Decanoate 50mg/ml',
    strength: '50mg per ml',
    dosage:
      '50 mg administered deep intramuscularly every 3 to 4 weeks as directed by physician',

    uses: [
      'Severe protein deficiency treatment',
      'Muscle wasting in chronic diseases',
      'Specific anemia management',
      'Post-operative recovery support',
      'Osteoporosis management',
    ],
    sideEffects: [
      'Virilization in females',
      'Acne',
      'Fluid retention',
      'Liver complications',
      'Mood changes',
    ],
    contraindications: [
      'Severe liver disease',
      'Cardiac disease',
      'Prostate cancer',
    ],
    safetyAdvice: [
      'Use only under strict medical supervision',
      'Regular liver function tests required',
      'Not for use in females without urgent medical need',
      'Monitor for allergic reactions at injection site',
      'Inform doctor of other medications',
      'Do not self-administer',
    ],
    precautions: [
      'Strict medical supervision required',
      'Regular liver function tests',
      'Not for females except urgent needs',
    ],

    storageConditions: 'Store at 15-25°C. Protect from light.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 189,
    medicalCategory: 'Steroids',
    authorName: 'Dr. Sanjay Joshi, Sports Medicine Specialist',
    publicationDate: '2024-02-28',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is DECARAP 50 used for?',
        answer:
          'DECARAP 50 is Nandrolone Decanoate injection, used to treat muscle wasting, severe protein deficiency, and anemia associated with renal failure.',
      },
      {
        question: 'How is DECARAP 50 administered?',
        answer:
          'It is administered strictly as an intramuscular injection (IM) by a healthcare professional.',
      },
      {
        question: 'How does DECARAP 50 help with Is it safe for women?',
        answer:
          'Nandrolone can cause virilization symptoms in women. It should only be used in females under strict medical supervision when therapeutic benefits outweigh risks.',
      },
      {
        question: 'How often is DECARAP 50 given?',
        answer:
          'The dosing frequency depends on the clinical condition, typically administered once every 1 to 4 weeks.',
      },
    ],
  },
  {
    name: 'DEFZORAP-6',
    slug: 'defzorap-6-deflazacort-corticosteroid-tablet',
    composition: 'Deflazacort 6mg',
    fullComposition: 'Deflazacort IP 6mg',
    category: 'Tablets',
    therapeuticClass: 'Steroid',
    packaging: '10x10 Alu Alu',
    mrp: 1300,
    imageUrl: '/productswebp/DEFZORAP-6.webp',
    imageAlt: 'DEFZORAP-6 Deflazacort Corticosteroid Tablet',
    visualAidUrl:
      '/visualaidswebp/defzorap-6-deflazacort-corticosteroid-tablet-visualaid.webp',
    visualAidAlt: 'DEFZORAP-6 - Deflazacort 6mg Visual Aid',

    // SEO Optimization
    metaTitle:
      'DEFZORAP-6 | Deflazacort 6mg Corticosteroid - Anti-inflammatory',
    metaDescription:
      'DEFZORAP-6 oxazoline corticosteroid with low mineralocorticoid activity for inflammatory and autoimmune conditions. MRP ₹1300.',
    keywords: [
      'deflazacort',
      'corticosteroid',
      'anti-inflammatory',
      'autoimmune',
      'DEFZORAP',
    ],
    seoHeading:
      'DEFZORAP-6: Deflazacort for Inflammatory & Autoimmune Disorders',

    // Detailed Information
    introduction:
      'DEFZORAP-6 (deflazacort) is advanced corticosteroid with unique oxazoline structure delivering potent anti-inflammatory action with lower mineralocorticoid activity, minimizing fluid retention, electrolyte disturbances, weight gain, and hypertension. Particularly suitable for long-term inflammatory and autoimmune disorder management including rheumatoid arthritis, lupus, inflammatory bowel disease, and Duchenne muscular dystrophy with superior safety profile and favorable side effect balance. This makes DEFZORAP-6 an ideal choice for healthcare providers seeking an effective corticosteroid option that provides robust inflammation control while minimizing common corticosteroid-related side effects, ensuring better patient compliance and improved quality of life in chronic conditions.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-DEF-6',
    therapeutic:
      'Treatment of inflammatory, autoimmune, and allergic conditions',
    indication:
      'Inflammatory disorders, autoimmune diseases, rheumatoid arthritis',
    activeIngredient: 'Deflazacort 6mg',
    strength: '6mg per tablet',
    dosage:
      '6 mg to 12 mg daily in divided doses, or as prescribed by physician',

    uses: [
      'Inflammatory disorders',
      'Autoimmune diseases',
      'Rheumatoid arthritis',
      'Duchenne muscular dystrophy',
      'Severe allergic reactions',
    ],
    sideEffects: [
      'Increased appetite',
      'Insomnia',
      'Mood changes',
      'Hypertension',
      'Osteoporosis (long-term use)',
    ],
    contraindications: [
      'Systemic fungal infections',
      'Hypersensitivity to deflazacort',
    ],
    safetyAdvice: [
      'Take with food to prevent gastric upset',
      'Do not stop abruptly; gradual tapering required',
      'Regular monitoring of blood pressure',
      'Calcium and vitamin D supplementation recommended',
      'Inform doctor of infections or vaccinations',
      'Keep follow-up appointments',
    ],
    precautions: [
      'Do not stop abruptly',
      'Monitor blood pressure',
      'Calcium and vitamin D supplementation needed',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from moisture.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 145,
    medicalCategory: 'Steroids',
    authorName: 'Dr. Meera Kapoor, Rheumatologist',
    publicationDate: '2024-03-14',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is DEFZORAP-6 used for?',
        answer:
          'DEFZORAP-6 contains Deflazacort, a corticosteroid used to treat various inflammatory conditions, autoimmune diseases, and Duchenne muscular dystrophy.',
      },
      {
        question: 'How does Deflazacort compare to Prednisolone?',
        answer:
          'Deflazacort generally has fewer bone and carbohydrate metabolism side effects compared to prednisolone, making it a safer option for long-term use.',
      },
      {
        question: 'Can I stop taking DEFZORAP-6 suddenly?',
        answer:
          "No, you should never stop taking corticosteroids suddenly. The dosage must be tapered off gradually under your doctor's supervision to avoid withdrawal symptoms.",
      },
      {
        question: 'Should I take DEFZORAP-6 with food?',
        answer:
          'Yes, it is recommended to take it with or immediately after food to prevent stomach upset.',
      },
    ],
  },
  {
    name: 'DOMERAP-R',
    slug: 'domerap-r-rabeprazole-domperidone-gerd',
    composition: 'Rabeprazole Sodium (EC) + Domperidone (SR)',
    fullComposition:
      'Rabeprazole Sodium IP 20mg (Enteric Coated) + Domperidone IP 30mg (Sustained Release)',
    category: 'Capsules',
    therapeuticClass: 'Gastrointestinal',
    packaging: '10x10 Alu Alu',
    mrp: 990,
    imageUrl: '/productswebp/DOMERAP-R.webp',
    imageAlt: 'DOMERAP-R Rabeprazole Domperidone GERD Capsule',
    visualAidUrl:
      '/visualaidswebp/domerap-r-rabeprazole-domperidone-gerd-visualaid.webp',
    visualAidAlt:
      'DOMERAP-R - Rabeprazole Sodium (EC) + Domperidone (SR) Visual Aid',

    // SEO Optimization
    metaTitle: 'DOMERAP-R | Rabeprazole + Domperidone - GERD - ₹990',
    metaDescription:
      'DOMERAP-R PPI and prokinetic combination for GERD and gastrointestinal motility disorders. MRP ₹990.',
    keywords: [
      'rabeprazole',
      'domperidone',
      'GERD',
      'acid reflux',
      'proton pump inhibitor',
    ],
    seoHeading: 'DOMERAP-R: Rabeprazole + Domperidone for GERD Management',

    // Detailed Information
    introduction:
      'DOMERAP-R merges rabeprazole (potent proton pump inhibitor) with domperidone (selective prokinetic agent) for dual-action management addressing both acid-related and motility-related gastrointestinal pathology simultaneously. This innovative combination provides rapid symptom relief within 2-3 days, convenient once or twice-daily administration, and exceptional efficacy for complicated GERD, functional dyspepsia, and gastroparesis-related symptoms resistant to single-agent therapy. This makes DOMERAP-R an ideal choice for healthcare providers seeking a comprehensive and effective solution for managing GERD and associated gastrointestinal motility disorders in a single, convenient capsule form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-RAB-DOM-30',
    therapeutic: 'Treatment of GERD, acid reflux, and functional dyspepsia',
    indication: 'GERD, peptic ulcer, dyspepsia, gastroparesis symptoms',
    activeIngredient: 'Rabeprazole 20mg EC + Domperidone 30mg SR',
    strength: '20mg + 30mg per capsule',
    dosage:
      'One capsule once daily in the morning, 30-60 minutes before breakfast',

    uses: [
      'Gastroesophageal reflux disease (GERD)',
      'Peptic ulcer disease',
      'Functional dyspepsia',
      'Nausea and vomiting',
      'Gastroparesis symptoms',
    ],
    sideEffects: [
      'Headache',
      'Diarrhea',
      'Abdominal pain',
      'Dizziness',
      'Hypomagnesemia (long-term use)',
    ],
    contraindications: ['Breastfeeding', 'Hypersensitivity'],
    safetyAdvice: [
      'Take 30 minutes before meals',
      'Swallow capsule whole; do not crush',
      'Long-term use requires regular monitoring',
      'May interfere with clopidogrel effectiveness',
      'Inform doctor of other medications',
      'Report persistent symptoms',
    ],
    precautions: [
      'Take 30 mins before meals',
      'Do not crush',
      'Monitor long-term use',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from moisture.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 156,
    medicalCategory: 'Antacids',
    authorName: 'Dr. Rakesh Verma, Gastroenterologist',
    publicationDate: '2024-04-20',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does DOMERAP-R work to relieve my symptoms?',
        answer: 'Enhances gastric motility for relief',
      },
      {
        question: 'What is the best time of day for taking DOMERAP-R?',
        answer: '30 mins before meals',
      },
      {
        question:
          'Is it safe to take DOMERAP-R daily or for a long-term duration?',
        answer: 'Yes, under medical supervision',
      },
      {
        question:
          'Are there any known drug interactions when taking DOMERAP-R?',
        answer: 'Consult pharmacist/doctor',
      },
    ],
  },
  {
    name: 'DOMPANT-SR',
    slug: 'dompant-sr-pantoprazole-domperidone-gerd',
    composition: 'Pantoprazole Sodium (EC) + Domperidone (SR)',
    fullComposition:
      'Pantoprazole Sodium IP 40mg (Enteric Coated) + Domperidone IP 30mg (Sustained Release)',
    category: 'Capsules',
    therapeuticClass: 'Gastrointestinal',
    packaging: '10x10 Alu Alu',
    mrp: 1100,
    imageUrl: '/productswebp/DOMPANT-SR.webp',
    imageAlt: 'DOMPANT-SR Pantoprazole Domperidone GERD Capsule',
    visualAidUrl:
      '/visualaidswebp/dompant-sr-pantoprazole-domperidone-gerd-visualaid.webp',
    visualAidAlt:
      'DOMPANT-SR - Pantoprazole Sodium (EC) + Domperidone (SR) Visual Aid',

    // SEO Optimization
    metaTitle: 'DOMPANT-SR Pantoprazole + Domperidone - ₹1100',
    metaDescription:
      'DOMPANT-SR for GERD and acidity with Pantoprazole & Domperidone combination SR. MRP ₹1100. Relief.',
    keywords: [
      'pantoprazole',
      'domperidone',
      'GERD',
      'acidity',
      'reflux relief',
    ],
    seoHeading: 'DOMPANT-SR Pantoprazole & Domperidone SR Capsule',

    // Detailed Information
    introduction:
      'DOMPANT-SR combines pantoprazole (powerful acid suppression) with domperidone (prokinetic) in sustained-release formulation for comprehensive GERD and acid reflux management. The potent acid suppression combined with enhanced gastric motility provides superior efficacy for treatment-resistant GERD, peptic ulcer disease, and severe functional dyspepsia with convenient once or twice-daily dosing. This makes DOMPANT-SR an ideal choice for healthcare providers seeking a robust and effective solution for managing GERD and associated gastrointestinal conditions in a single, convenient capsule form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-DMS-PD-40',
    therapeutic:
      'Treatment of gastroesophageal reflux, hyperacidity, and gastroparesis',
    indication: 'GERD, acidity, gastric ulcers, dyspepsia',
    activeIngredient: 'Pantoprazole + Domperidone',
    strength: '40mg + 30mg SR',
    dosage:
      'One capsule once daily before breakfast with water, as directed by physician',

    uses: [
      'GERD and heartburn',
      'Peptic ulcer disease',
      'Gastritis',
      'Nausea associated with acid reflux',
      'Functional dyspepsia',
    ],
    sideEffects: [
      'Headache',
      'Diarrhea',
      'Rash (rare)',
      'Muscle pain',
      'Vitamin B12 deficiency (long-term)',
    ],
    contraindications: ['Perforation or obstruction', 'Hypersensitivity'],
    safetyAdvice: [
      'Take 30-60 minutes before breakfast',
      'Do not break or crush capsule',
      'May reduce absorption of other drugs',
      'Monitor B12 levels with extended use',
      'Report yellowing of skin or eyes',
      'Maintain dietary modifications',
    ],
    precautions: [
      'Take 30-60 mins before breakfast',
      'Long-term monitoring needed',
      'Do not crush capsule',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Keep away from moisture.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 201,
    medicalCategory: 'Antacids',
    authorName: 'Dr. Anjali Singh,GI Specialist',
    publicationDate: '2024-01-30',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does DOMPANT-SR help with SR meaning?',
        answer: 'Sustained release for extended effect',
      },
      {
        question: 'How does DOMPANT-SR help with Duration?',
        answer: '8-12 hours per dose',
      },
      {
        question:
          'Is DOMPANT-SR safe to use for managing symptoms during pregnancy?',
        answer: 'Check with obstetrician first',
      },
      {
        question: 'Can I crush, split, or chew DOMPANT-SR tablets?',
        answer: 'Never - damages mechanism',
      },
    ],
  },
  {
    name: 'ESMORIZE-D',
    slug: 'esmorize-d-esomeprazole-domperidone-gerd',
    composition: 'Esomeprazole (EC) + Domperidone (SR)',
    fullComposition:
      'Esomeprazole Magnesium IP 40mg (Enteric Coated) + Domperidone IP 30mg (Sustained Release)',
    category: 'Capsules',
    therapeuticClass: 'Gastrointestinal',
    packaging: '10x10 Strip',
    mrp: 1100,
    imageUrl: '/productswebp/ESMORIZE-D.webp',
    imageAlt: 'ESMORIZE-D Esomeprazole Domperidone GERD Capsule',
    visualAidUrl:
      '/visualaidswebp/esmorize-d-esomeprazole-domperidone-gerd-visualaid.webp',
    visualAidAlt:
      'ESMORIZE-D - Esomeprazole (EC) + Domperidone (SR) Visual Aid',

    // SEO Optimization
    metaTitle: 'ESMORIZE-D | Esomeprazole + Domperidone for GERD - ₹1100',
    metaDescription:
      'ESMORIZE-D powerful combination for severe GERD with esomeprazole & domperidone. MRP ₹1100. Fast relief.',
    keywords: [
      'esomeprazole',
      'domperidone',
      'GERD treatment',
      'acid reflux',
      'ESMORIZE',
    ],
    seoHeading: 'ESMORIZE-D: Esomeprazole + Domperidone for Severe GERD',

    // Detailed Information
    introduction:
      "ESMORIZE-D combines esomeprazole (S-isomer offering superior potency) with domperidone for comprehensive severe GERD management including Barrett's esophagus and refractory functional dyspepsia. The superior acid suppression combined with prokinetic action provides dramatic symptom improvement within 3-5 days for patients with sleep-disrupting nocturnal symptoms, reflux-related asthma, hoarseness, and chronic cough. This makes ESMORIZE-D an ideal choice for healthcare providers seeking a powerful and effective solution for managing severe GERD and associated complications in a single, convenient capsule form.",

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-ESM-DOM-40',
    therapeutic:
      'Management of erosive esophagitis, GERD, and peptic ulcer disease',
    indication: "Severe GERD, Barrett's esophagus, persistent dyspepsia",
    activeIngredient: 'Esomeprazole 40mg + Domperidone 30mg',
    strength: '40mg + 30mg SR',
    dosage: 'One capsule once daily on an empty stomach in the morning',

    uses: [
      'Severe GERD symptoms',
      "Barrett's esophagus management",
      'Persistent dyspepsia',
      'Zollinger-Ellison syndrome',
      'Nausea and vomiting related to acid',
    ],
    sideEffects: [
      'Headache',
      'Diarrhea',
      'Bone pain (with long-term use)',
      'Rash',
      'C. difficile infection risk',
    ],
    contraindications: ['Perforation or obstruction', 'Hypersensitivity'],
    safetyAdvice: [
      'Take 30 minutes before meals',
      'Do not chew or crush capsule',
      'Long-term use may affect bone health',
      'Regular calcium and vitamin D intake recommended',
      'Monitor kidney function',
      'Report muscle pain or weakness',
    ],
    precautions: [
      'Take 30 mins before meals',
      'Long-term monitoring required',
      'Do not crush capsule',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from moisture.',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 223,
    medicalCategory: 'Antacids',
    authorName: 'Dr. Harpreet Kaur, Gastroenterologist',
    publicationDate: '2024-05-08',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is ESMORIZE-D used for?',
        answer:
          'ESMORIZE-D is used to treat Gastroesophageal Reflux Disease (GERD), acid acidity, heartburn, and associated nausea or vomiting.',
      },
      {
        question: 'When should I take ESMORIZE-D?',
        answer:
          'It is best taken 30 to 45 minutes before your first meal (breakfast) in the morning on an empty stomach.',
      },
      {
        question: 'Can I crush or chew the capsule?',
        answer:
          'No, the capsule should be swallowed whole with water. Crushing or chewing it will damage the enteric coating of the medicine.',
      },
      {
        question: 'Is it safe to take ESMORIZE-D long-term?',
        answer:
          'Long-term use should only be done under medical supervision, as it may affect magnesium or calcium absorption.',
      },
    ],
  },
  {
    name: 'ESMORIZE-LSR',
    slug: 'esmorize-lsr-esomeprazole-levosulpiride',
    composition: 'Esomeprazole + Levosulpiride',
    fullComposition: 'Esomeprazole Magnesium IP 40mg + Levosulpiride IP 25mg',
    category: 'Capsules',
    therapeuticClass: 'Gastrointestinal',
    packaging: '10x10 Alu Alu',
    mrp: 1900,
    imageUrl: '/productswebp/ESMORIZE-LSR.webp',
    imageAlt: 'ESMORIZE-LSR Esomeprazole + Levosulpiride Capsule',
    visualAidUrl:
      '/visualaidswebp/esmorize-lsr-esomeprazole-levosulpiride-visualaid.webp',
    visualAidAlt: 'ESMORIZE-LSR - Esomeprazole + Levosulpiride Visual Aid',

    // SEO Optimization
    metaTitle:
      'ESMORIZE-LSR | Esomeprazole + Levosulpiride GERD Relief - ₹1900',
    metaDescription:
      'ESMORIZE-LSR advanced formula combining esomeprazole and levosulpiride for severe GERD, gastroparesis and chronic dyspepsia. MRP ₹1900.',
    keywords: [
      'esomeprazole',
      'levosulpiride',
      'GERD relief',
      'gastroparesis',
      'ESMORIZE',
    ],
    seoHeading: 'ESMORIZE-LSR: Esomeprazole & Levosulpiride Capsule',

    // Detailed Information
    introduction:
      'ESMORIZE-LSR is an advanced dual-action capsule combining esomeprazole (acid suppression) and levosulpiride (gastroprokinetic) for comprehensive management of severe GERD, chronic dyspepsia, and gastrointestinal motility disorders. By simultaneously reducing gastric acid production and enhancing upper gastrointestinal tract motility, it provides fast and effective relief from heartburn, acid reflux, and bloating. This makes ESMORIZE-LSR an ideal choice for healthcare providers managing refractory gastrointestinal symptoms.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-ESM-LEV-40-25',
    therapeutic:
      'Management of severe GERD, diabetic gastroparesis, and resistant dyspepsia',
    indication: 'Severe GERD with gastroparesis, chronic dyspepsia',
    activeIngredient: 'Esomeprazole + Levosulpiride',
    strength: '40mg + 25mg',
    dosage:
      'One capsule once daily before breakfast, or as prescribed by physician',

    uses: [
      'Severe GERD with gastroparesis',
      'Chronic functional dyspepsia',
      'Post-operative nausea',
      'Refluxrelated anxiety',
      'Complex gastrointestinal disorders',
    ],
    sideEffects: [
      'Dizziness',
      'Tremor',
      'Tardive dyskinesia (rare, long-term)',
      'Hyperprolactinemia',
      'Extrapyramidal effects',
    ],
    contraindications: [
      'Perforation',
      'Psychiatric disorders',
      'Cardiac problems',
    ],
    safetyAdvice: [
      'Use under continuous medical supervision',
      'Monitor for involuntary movements',
      'Not recommended for long-term use',
      'Inform doctor of psychiatric history',
      'Report behavioral changes immediately',
      'Regular neurological check-ups required',
      'Take 30 minutes before first meal of the day',
    ],
    precautions: [
      'Medical supervision required',
      'Monitor neurological effects',
      'Not for long-term use',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Keep away from moisture.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 187,
    medicalCategory: 'Antacids',
    authorName: 'Dr. Pooja Malhotra, Digestive Health Specialist',
    publicationDate: '2024-02-12',
    updatedDate: '2026-06-11',
    faqItems: [
      {
        question: 'How does ESMORIZE-LSR help with What is ESMORIZE-LSR?',
        answer:
          'ESMORIZE-LSR combines Esomeprazole (acid reducer) with Levosulpiride (prokinetic) to treat severe GERD, gastroparesis, and functional dyspepsia.',
      },
      {
        question: 'When is the best time to take it?',
        answer:
          'It should be taken on an empty stomach, typically 30 minutes before breakfast.',
      },
      {
        question: 'Does ESMORIZE-LSR help with bloating?',
        answer:
          'Yes, Levosulpiride enhances upper digestive tract motility, which helps relieve bloating, fullness, and early satiety.',
      },
      {
        question: 'Are there any neurological precautions?',
        answer:
          'Yes, because Levosulpiride acts on dopamine receptors, it should be used with caution and under medical supervision.',
      },
    ],
  },
  {
    name: 'ETOBRAN-TH',
    slug: 'etobran-th-etoricoxib-thiocolchicoside-pain',
    composition: 'Etoricoxib + Thiocolchicoside',
    fullComposition: 'Etoricoxib IP 60mg + Thiocolchicoside IP 4mg',
    category: 'Tablets',
    therapeuticClass: 'NSAID (Non-Steroidal Anti-Inflammatory Drug)',
    packaging: '10x10 Alu Alu',
    mrp: 2290,
    imageUrl: '/productswebp/ETOBRAN-TH.webp',
    imageAlt: 'ETOBRAN-TH Etoricoxib Thiocolchicoside Pain Relief Tablet',
    visualAidUrl:
      '/visualaidswebp/etobran-th-etoricoxib-thiocolchicoside-pain-visualaid.webp',
    visualAidAlt: 'ETOBRAN-TH - Etoricoxib + Thiocolchicoside Visual Aid',

    // SEO Optimization
    metaTitle:
      'ETOBRAN-TH | Etoricoxib + Thiocolchicoside - Pain Relief - ₹2290',
    metaDescription:
      'ETOBRAN-TH combines selective COX-2 inhibitor with muscle relaxant for arthritis, back pain and inflammation. MRP ₹2290.',
    keywords: [
      'etoricoxib',
      'thiocolchicoside',
      'pain relief',
      'muscle relaxant',
      'NSAID',
    ],
    seoHeading:
      'ETOBRAN-TH: Etoricoxib + Thiocolchicoside for Pain & Inflammation',

    // Detailed Information
    introduction:
      'ETOBRAN-TH combines etoricoxib (selective COX-2 inhibitor, superior anti-inflammatory) with thiocolchicoside (muscle relaxant) for comprehensive pain and inflammation management. Particularly effective for rheumatoid arthritis, osteoarthritis, acute back pain, and trauma-related conditions, ETOBRAN-TH provides rapid relief within 1-2 hours with sustained analgesic and anti-inflammatory effects lasting 12-24 hours. This makes ETOBRAN-TH an ideal choice for healthcare providers seeking a powerful and effective solution for managing pain and inflammation in a single, convenient tablet form while minimizing gastrointestinal side effects commonly associated with traditional NSAIDs.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-ETO-THC-60',
    therapeutic:
      'Treatment of acute musculoskeletal pain, muscle spasms, and arthritis',
    indication:
      'Rheumatoid arthritis, osteoarthritis, acute pain, muscle spasm',
    activeIngredient: 'Etoricoxib 60mg + Thiocolchicoside 4mg',
    strength: '60mg + 4mg per tablet',
    dosage:
      'One tablet once or twice daily after meals, as directed by physician',

    uses: [
      'Rheumatoid arthritis',
      'Osteoarthritis',
      'Ankylosing spondylitis',
      'Acute pain conditions',
      'Muscle spasm with inflammation',
    ],
    sideEffects: [
      'Gastrointestinal upset',
      'Hypertension increase',
      'Cardiovascular risk (long-term)',
      'Dizziness',
      'Numbness or tingling',
    ],
    contraindications: [
      'Cardiovascular disease',
      'Severe liver disease',
      'Active GI bleeding',
    ],
    safetyAdvice: [
      'Take with food to prevent GI upset',
      'Not suitable for patients with cardiovascular disease',
      'Monitor blood pressure regularly',
      'Avoid NSAIDs if on anticoagulants',
      'May cause dizziness - avoid machinery',
      'Report chest pain or shortness of breath',
    ],
    precautions: [
      'Monitor blood pressure',
      'Not for long-term use',
      'Take with food',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from moisture.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 172,
    medicalCategory: 'NSAIDs',
    authorName: 'Dr. Mahesh Gupta, Orthopedic Surgeon',
    publicationDate: '2024-06-01',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is ETOBRAN-TH used for?',
        answer:
          'ETOBRAN-TH is used to relieve acute pain, muscle spasms, and inflammation associated with musculoskeletal disorders, osteoarthritis, and back pain.',
      },
      {
        question: 'How does ETOBRAN-TH help with How does ETOBRAN-TH work?',
        answer:
          'It combines Etoricoxib (an anti-inflammatory painkiller) and Thiocolchicoside (a muscle relaxant that acts on the central nervous system) for dual-action relief.',
      },
      {
        question: 'Is ETOBRAN-TH safe for heart patients?',
        answer:
          'No, Etoricoxib is a COX-2 inhibitor and is contraindicated in patients with active heart disease or uncontrolled hypertension.',
      },
      {
        question: 'Does taking ETOBRAN-TH cause drowsiness or sleepiness?',
        answer:
          'Yes, Thiocolchicoside can cause mild drowsiness or dizziness. Avoid driving or operating machinery if you feel dizzy.',
      },
    ],
  },
  {
    name: 'GASTRONEX-IV',
    slug: 'gastronex-iv-pantoprazole-sodium-injection',
    composition: 'Pantoprazole Sodium 40mg',
    fullComposition: 'Pantoprazole Sodium IP 40mg per vial',
    category: 'Injections',
    therapeuticClass: 'Gastrointestinal',
    packaging: 'Single Vial',
    mrp: 56.5,
    imageUrl: '/productswebp/GASTRONEX-IV.webp',
    imageAlt: 'GASTRONEX-IV Pantoprazole Sodium Injection Vial',
    visualAidUrl:
      '/visualaidswebp/gastronex-iv-pantoprazole-sodium-injection-visualaid.webp',
    visualAidAlt: 'GASTRONEX-IV - Pantoprazole Sodium 40mg Visual Aid',

    // SEO Optimization
    metaTitle: 'GASTRONEX-IV | Pantoprazole Sodium 40mg Injection - ₹56.5',
    metaDescription:
      'GASTRONEX-IV IV pantoprazole for acute GERD and stress ulcer prophylaxis in hospitalized patients. MRP ₹56.5.',
    keywords: [
      'pantoprazole',
      'IV injection',
      'GERD treatment',
      'acid reflux',
      'hospital care',
    ],
    seoHeading: 'GASTRONEX-IV: Pantoprazole Sodium Intravenous Injection',

    // Detailed Information
    introduction:
      'GASTRONEX-IV delivers intravenous pantoprazole for critical-care management of acute acid-related emergencies, stress ulcer prophylaxis in hospitalized patients, and severe GERD unresponsive to oral therapy. The IV route ensures rapid acid suppression within minutes providing immediate protection against life-threatening gastrointestinal hemorrhage in vulnerable hospital populations including ICU patients, post-operative cases, and mechanically ventilated individuals with severe coagulopathy. This makes GASTRONEX-IV an essential tool for healthcare providers managing complex gastrointestinal conditions in acute care settings, ensuring optimal patient outcomes through effective acid suppression when oral administration is not feasible.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-GAS-PAN-40',
    therapeutic:
      'Intravenous management of acute peptic ulcer bleeding and severe GERD',
    indication:
      'Acute GERD, stress ulcer prophylaxis, post-operative acid reduction',
    activeIngredient: 'Pantoprazole Sodium 40mg',
    strength: '40mg per vial',
    dosage:
      '40 mg reconstituted in 10 ml saline, administered IV slowly over 2-5 minutes once or twice daily',

    uses: [
      'Acute GERD in hospitalized patients',
      'Stress ulcer prophylaxis',
      'Post-operative gastric acid reduction',
      'Severe peptic ulcer disease',
      'Zollinger-Ellison syndrome',
    ],
    sideEffects: [
      'Headache',
      'Diarrhea',
      'Hypomagnesemia (long-term)',
      'Injection site reactions',
      'Vitamin B12 deficiency (long-term)',
    ],
    contraindications: [
      'Hypersensitivity to pantoprazole',
      'Severe liver disease',
    ],
    safetyAdvice: [
      'Administer as directed by healthcare provider',
      'Monitor for injection site reactions',
      'Long-term use requires magnesium monitoring',
      'May reduce absorption of certain drugs',
      'Reconstitute with recommended diluent only',
      'Use within specified time after reconstitution',
    ],
    precautions: [
      'Healthcare provider administration only',
      'Monitor metabolite levels',
      'Reconstitute properly',
    ],

    storageConditions:
      'Store at 2-8°C before reconstitution. Room temperature after reconstitution.',
    shelfLife: '24 months',

    avgRating: 4.8,
    reviewCount: 289,
    medicalCategory: 'Antacids',
    authorName: 'Dr. Vijay Chopra, GI Surgeon',
    publicationDate: '2024-03-25',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question:
          'Why is GASTRONEX-IV administered via intravenous injection in a hospital setting?',
        answer: 'For severe conditions requiring rapid treatment',
      },
      {
        question: 'How quickly does GASTRONEX-IV start showing results?',
        answer: 'Relief within minutes via IV',
      },
      {
        question: 'What is the best time of day for taking GASTRONEX-IV?',
        answer: 'Severe gastritis, peptic ulcers unresponsive to oral',
      },
      {
        question:
          'What care should be taken after receiving a GASTRONEX-IV injection?',
        answer: 'Follow with oral meds and diet changes',
      },
    ],
  },
  {
    name: 'GINSORAP 9G',
    slug: 'ginsorap-9g-ginseng-green-tea-nutraceutical',
    composition: 'Green Tea Extract + Ginseng + Ginkgo Biloba + others',
    fullComposition:
      'Green Tea Extract 50mg + Ginseng Extract 42.5mg + Ginkgo Biloba Extract 20mg + Multivitamins + Multiminerals per softgel capsule',
    category: 'Capsules',
    therapeuticClass: 'Nutraceutical',
    packaging: '10x1x10 Softgel Capsule',
    mrp: 2500,
    imageUrl: '/productswebp/GINSORAP 9G.webp',
    imageAlt: 'GINSORAP 9G Ginseng Green Tea Antioxidant Capsule',
    visualAidUrl:
      '/visualaidswebp/ginsorap-9g-ginseng-green-tea-nutraceutical-visualaid.webp',
    visualAidAlt:
      'GINSORAP 9G - Green Tea Extract + Ginseng + Ginkgo Biloba + others Visual Aid',

    // SEO Optimization
    metaTitle: 'GINSORAP 9G | Ginseng + Green Tea Antioxidant - ₹2500',
    metaDescription:
      'GINSORAP 9G premium antioxidant supplement with ginseng, green tea and ginkgo for mental clarity and energy. MRP ₹2500.',
    keywords: [
      'ginseng',
      'green tea extract',
      'antioxidant',
      'mental clarity',
      'nutraceutical',
    ],
    seoHeading: 'GINSORAP 9G: Premium Antioxidant Ginseng & Green Tea Formula',

    // Detailed Information
    introduction:
      'GINSORAP 9G is premium antioxidant-adaptogenic formula combining standardized green tea extract, premium-grade ginseng (9g), ginkgo biloba, and comprehensive multivitamin-minerals for superior mental clarity, sustained energy, and comprehensive wellness. This sophisticated formulation leverages polyphenolic antioxidants and ginsenosides for cognitive enhancement, oxidative stress reduction, and neurological support particularly valued by students, professionals, and athletes facing cognitive demands. This makes GINSORAP 9G an ideal choice for healthcare providers seeking a powerful and effective nutraceutical solution for enhancing mental performance, energy levels, and overall vitality in a single, convenient softgel capsule form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-GIN-9G',
    therapeutic:
      'Comprehensive antioxidant, vitality, and nutritional supplementation',
    indication:
      'Mental clarity, energy boost, antioxidant protection, wellness',
    activeIngredient: 'Green Tea + Ginseng + Ginkgo Biloba',
    strength: 'Multiple components per capsule',
    dosage: 'One softgel capsule once daily after a meal, preferably breakfast',

    uses: [
      'Mental clarity and focus enhancement',
      'Energy and stamina improvement',
      'Antioxidant protection',
      'Cognitive function support',
      'General wellness and vitality',
    ],
    sideEffects: [
      'Mild insomnia (if taken late)',
      'Nervousness or anxiety',
      'Headache (rare)',
      'Digestive upset (rare)',
      'Allergic reactions to ingredients (rare)',
    ],
    contraindications: ['Hypersensitivity to herbal components', 'Pregnancy'],
    safetyAdvice: [
      'Take with food or as directed',
      'Not recommended before bedtime',
      'Consult doctor before use with medications',
      'Not suitable for pregnancy without medical advice',
      'May interact with blood thinners',
      'Store in cool, dry place',
    ],
    precautions: [
      'Not recommended before bedtime',
      'May interact with medications',
      'Consult doctor before use',
    ],

    storageConditions: 'Store in cool, dry place away from light and moisture',
    shelfLife: '18 months',

    avgRating: 4.6,
    reviewCount: 214,
    medicalCategory: 'Nutraceuticals',
    authorName: 'Dr. Suresh Nair, Ayurvedic Practitioner',
    publicationDate: '2024-04-10',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What does the 9G formulation in GINSORAP 9G represent?',
        answer: '9 grams of standardized Ginseng extract per serving',
      },
      {
        question:
          'Is it safe to take GINSORAP 9G daily or for a long-term duration?',
        answer: 'Take consistently 4-8 weeks for effect',
      },
      {
        question:
          'Are there any known drug interactions when taking GINSORAP 9G?',
        answer: 'May interact with blood thinners and diabetes meds',
      },
      {
        question: 'Which patient groups should avoid taking GINSORAP 9G?',
        answer: 'Pregnant women, high BP patients, ginseng sensitive',
      },
    ],
  },
  {
    name: 'GINSORAP A-Z',
    slug: 'ginsorap-az-multivitamin-mineral-probiotic',
    composition: 'Ginseng + Multivitamins + Multiminerals + Probiotics',
    fullComposition:
      'Ginseng Extract 42.5mg + Multivitamins + Multiminerals + Probiotics per softgel capsule',
    category: 'Capsules',
    therapeuticClass: 'Nutraceutical',
    packaging: '10x1x10 Softgel Capsule',
    mrp: 1320,
    imageUrl: '/productswebp/GINSORAP A-Z.webp',
    imageAlt: 'GINSORAP A-Z Multivitamin Mineral Probiotic Capsule',
    visualAidUrl:
      '/visualaidswebp/ginsorap-az-multivitamin-mineral-probiotic-visualaid.webp',
    visualAidAlt:
      'GINSORAP A-Z - Ginseng + Multivitamins + Multiminerals + Probiotics Visual Aid',

    // SEO Optimization
    metaTitle: 'GINSORAP A-Z | Daily Multivitamin & Probiotics - ₹1320',
    metaDescription:
      'GINSORAP A-Z comprehensive daily supplement with ginseng, vitamins, minerals and probiotics for complete nutrition. MRP ₹1320.',
    keywords: [
      'multivitamin',
      'multiminerals',
      'probiotics',
      'wellness',
      'daily supplement',
    ],
    seoHeading: 'GINSORAP A-Z: Complete Daily Multivitamin & Probiotic Formula',

    // Detailed Information
    introduction:
      'GINSORAP A-Z is scientifically formulated comprehensive nutritional supplement delivering complete vitamin spectrum (A through E and B-complex), critical minerals (calcium, iron, zinc, magnesium), standardized ginseng extract, and beneficial probiotic cultures for complete nutritional coverage and immune optimization. This advanced formulation addresses multiple nutritional gaps simultaneously through synergistic micronutrient combinations supporting optimal cellular function, energy metabolism, intestinal barrier integrity, and comprehensive immune defense system activation. This makes GINSORAP A-Z an ideal choice for healthcare providers seeking a powerful and effective daily supplement solution for enhancing overall wellness, preventing nutritional deficiencies, and supporting immune health in a single, convenient softgel capsule form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-GIN-AZ',
    therapeutic:
      'Immune support, daily micronutrient supplementation, and gut health',
    indication: 'Nutritional supplementation, immune enhancement, gut health',
    activeIngredient: 'Ginseng + Multiple Vitamins & Minerals + Probiotics',
    strength: 'Multiple components per capsule',
    dosage: 'One softgel capsule once daily with water after meals',

    uses: [
      'Nutritional supplementation',
      'Immune system enhancement',
      'Energy and stamina boost',
      'Gut health and digestion support',
      'Overall wellness and preventive health',
    ],
    sideEffects: [
      'Mild digestive upset',
      'Metallic taste',
      'Nausea (rare)',
      'Headache',
      'Constipation or diarrhea',
    ],
    contraindications: ['Hypersensitivity to ingredients'],
    safetyAdvice: [
      'Take with meals for better absorption',
      'Do not exceed recommended daily dose',
      'Consult doctor before use with medications',
      'Not suitable for pregnant women without advice',
      'May cause minor color changes in urine',
      'Store in cool, dry place away from moisture',
    ],
    precautions: [
      'Take with meals',
      'Not for long-term use without monitoring',
      'Consult doctor if on medications',
    ],

    storageConditions:
      'Store in cool, dry place away from moisture and direct sunlight',
    shelfLife: '18 months',

    avgRating: 4.7,
    reviewCount: 198,
    medicalCategory: 'Nutraceuticals',
    authorName: 'Dr. Lalita Sharma, Nutritional Biochemist',
    publicationDate: '2024-05-20',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What does the A-Z designation in GINSORAP A-Z indicate?',
        answer: 'Complete formula with vitamins A through Zinc',
      },
      {
        question:
          'Is it safe to take GINSORAP A-Z daily or for a long-term duration?',
        answer: 'Yes, formulated for daily supplementation',
      },
      {
        question: 'What is the best time of day for taking GINSORAP A-Z?',
        answer: 'With breakfast or main meal',
      },
      {
        question: 'Is GINSORAP A-Z safe and suitable for children?',
        answer: 'Adult dose for 12+, pediatric for younger',
      },
    ],
  },
  {
    name: 'GLYNORAP-M1',
    slug: 'glynorap-m1-glimepiride-metformin-diabetes',
    composition: 'Glimepiride + Metformin (SR)',
    fullComposition:
      'Glimepiride IP 1mg + Metformin Hydrochloride IP 500mg (Sustained Release)',
    category: 'Tablets',
    therapeuticClass: 'Antidiabetic',
    packaging: '10x10 Blister',
    mrp: 799,
    imageUrl: '/productswebp/GLYNORAP-M1.webp',
    imageAlt: 'GLYNORAP-M1 Glimepiride Metformin Diabetes Tablet',
    visualAidUrl:
      '/visualaidswebp/glynorap-m1-glimepiride-metformin-diabetes-visualaid.webp',
    visualAidAlt: 'GLYNORAP-M1 - Glimepiride + Metformin (SR) Visual Aid',

    // SEO Optimization
    metaTitle:
      'GLYNORAP-M1 | Glimepiride + Metformin - Diabetes Control - ₹799',
    metaDescription:
      'GLYNORAP-M1 diabetic tablet combining glimepiride sulfonylurea with metformin for effective type 2 diabetes management. MRP ₹799.',
    keywords: [
      'glimepiride',
      'metformin',
      'type 2 diabetes',
      'diabetes control',
      'GLYNORAP',
    ],
    seoHeading: 'GLYNORAP-M1: Glimepiride + Metformin for Diabetes Management',

    // Detailed Information
    introduction:
      'GLYNORAP-M1 is specialized diabetes pharmaceutical combining glimepiride (sulfonylurea stimulating insulin secretion) with sustained-release metformin (biguanide enhancing insulin sensitivity) for dual-mechanism type 2 diabetes control addressing both insulin production and utilization pathways. This synergistic combination provides superior glycemic control compared to monotherapy through complementary mechanisms, with typical HbA1c reductions of 1.5-2% supporting target achievement and preventing diabetes progression. This makes GLYNORAP-M1 an ideal choice for healthcare providers seeking an effective and convenient solution for managing type 2 diabetes in a single, easy-to-take tablet form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-GLM-MET-1',
    therapeutic: 'Dual therapy glycemic control in type 2 diabetes mellitus',
    indication: 'Type 2 diabetes management, blood glucose control',
    activeIngredient: 'Glimepiride 1mg + Metformin 500mg',
    strength: '1mg + 500mg SR per tablet',
    dosage: 'One tablet once or twice daily with or immediately after meals',

    uses: [
      'Type 2 diabetes management',
      'Blood glucose control',
      'Diabetes prevention in prediabetic patients',
      'Combination therapy for better glycemic control',
      'Weight management in diabetics',
    ],
    sideEffects: [
      'Hypoglycemia (low blood sugar)',
      'Gastrointestinal disturbances',
      'Headache',
      'Dizziness',
      'Vitamin B12 deficiency (long-term)',
    ],
    contraindications: ['Type 1 diabetes', 'Kidney disease', 'Heart failure'],
    safetyAdvice: [
      'Take with meals to minimize GI upset',
      'Monitor blood glucose regularly',
      'Avoid alcohol consumption',
      'Inform doctor of kidney disease',
      'Regular liver and kidney function tests required',
      'Report severe dizziness or confusion',
    ],
    precautions: [
      'Monitor blood glucose regularly',
      'Take with meals',
      'Avoid alcohol',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Keep away from moisture.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 267,
    medicalCategory: 'Antidiabetic',
    authorName: 'Dr. Deepak Kumar, Endocrinologist',
    publicationDate: '2024-01-15',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question:
          'Should GLYNORAP-M1 be taken with meals or on an empty stomach?',
        answer: 'Take with or immediately after meals',
      },
      {
        question:
          'What are the signs of low blood sugar to monitor while taking GLYNORAP-M1?',
        answer: 'Trembling, sweating, dizziness, confusion',
      },
      {
        question: 'Can I combine GLYNORAP-M1 with other diabetes medications?',
        answer: 'May combine with others, doctor decides',
      },
      {
        question:
          'How frequently should I monitor my health levels while on GLYNORAP-M1?',
        answer: 'Check as advised, typically 2-4 times weekly',
      },
    ],
  },
  {
    name: 'GLYNORAP-M2',
    slug: 'glynorap-m2-glimepiride-metformin-advanced',
    composition: 'Glimepiride + Metformin (SR)',
    fullComposition:
      'Glimepiride IP 2mg + Metformin Hydrochloride IP 500mg (Sustained Release)',
    category: 'Tablets',
    therapeuticClass: 'Antidiabetic',
    packaging: '10x10 Blister',
    mrp: 990,
    imageUrl: '/productswebp/GLYNORAP-M2.webp',
    imageAlt: 'GLYNORAP-M2 Glimepiride Metformin Advanced Diabetes Tablet',
    visualAidUrl:
      '/visualaidswebp/glynorap-m2-glimepiride-metformin-advanced-visualaid.webp',
    visualAidAlt: 'GLYNORAP-M2 - Glimepiride + Metformin (SR) Visual Aid',

    // SEO Optimization
    metaTitle: 'GLYNORAP-M2 | Higher Strength Diabetes Tablet - ₹990',
    metaDescription:
      'GLYNORAP-M2 advanced formula with higher glimepiride and metformin for intensive type 2 diabetes control. MRP ₹990.',
    keywords: [
      'glimepiride',
      'metformin',
      'advanced diabetes',
      'intensive control',
      'GLYNORAP',
    ],
    seoHeading: 'GLYNORAP-M2: Advanced Strength Diabetes Control Formula',

    // Detailed Information
    introduction:
      'GLYNORAP-M2 is intensified diabetes pharmaceutical combining higher-dose glimepiride (2mg for enhanced beta-cell stimulation) with sustained-release metformin for aggressive blood glucose management in advanced type 2 diabetes requiring intensive control. This premium-strength formulation achieves additional 0.5-1% HbA1c reduction beyond standard-dose combinations, potentially obviating insulin therapy in appropriately selected patients while requiring intensive glucose monitoring and hypoglycemia recognition training. This makes GLYNORAP-M2 an ideal choice for healthcare providers seeking a powerful and effective solution for managing advanced type 2 diabetes with a single, convenient tablet form while maximizing glycemic control and minimizing progression to insulin dependence.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-GLM-MET-2',
    therapeutic:
      'Advanced dual therapy glycemic control in type 2 diabetes mellitus',
    indication: 'Advanced type 2 diabetes, intensive glycemic control',
    activeIngredient: 'Glimepiride 2mg + Metformin 500mg',
    strength: '2mg + 500mg SR per tablet',
    dosage:
      'One tablet once or twice daily with breakfast/main meal as directed by physician',

    uses: [
      'Advanced type 2 diabetes management',
      'Intensive blood glucose control',
      'Refractory diabetes treatment',
      'Enhanced glycemic stability',
      'Prevention of diabetic complications',
    ],
    sideEffects: [
      'Severe hypoglycemia risk',
      'GI disturbances',
      'Muscle pain',
      'Nausea',
      'Vitamin B12 deficiency',
    ],
    contraindications: [
      'Type 1 diabetes',
      'Severe kidney disease',
      'Acute infections',
    ],
    safetyAdvice: [
      'Monitor blood sugar strictly',
      'Always carry glucose or candy for emergencies',
      'Regular medical check-ups mandatory',
      'Avoid skipping meals',
      'Report Signs of hypoglycemia immediately',
      'Keep regular follow-ups with diabetes specialist',
    ],
    precautions: [
      'Monitor blood glucose strictly',
      'Regular medical checkups',
      'Avoid skipping meals',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from moisture.',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 245,
    medicalCategory: 'Antidiabetic',
    authorName: 'Dr. Swati Patel, Diabetes Care Specialist',
    publicationDate: '2024-02-18',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question:
          'What is the difference between GLYNORAP-M2 and the M1 formulation?',
        answer: 'M2 is higher strength for greater control',
      },
      {
        question:
          'What lifestyle or dietary changes support treatment with GLYNORAP-M2?',
        answer: 'Exercise, diet, weight management, stress reduction',
      },
      {
        question:
          'Are there specific foods I should avoid while taking GLYNORAP-M2?',
        answer: 'Refined sugars, processed foods, high-fat meals',
      },
      {
        question: 'How does GLYNORAP-M2 help with Timeline for improvement?',
        answer: '1-2 weeks fasting, 2-3 months HbA1c',
      },
    ],
  },
  {
    name: 'LIVERGLOW',
    slug: 'liverglow-liver-ayurvedic-tonic-detox',
    composition: 'Liver syrup',
    fullComposition:
      'Ayurvedic Liver Extracts (Detailed composition as per label) per 10ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Liver Tonic',
    packaging: '200ml',
    mrp: 120,
    imageUrl: '/productswebp/LIVERGLOW.webp',
    imageAlt: 'LIVERGLOW Liver Ayurvedic Tonic Detox Syrup',
    visualAidUrl:
      '/visualaidswebp/liverglow-liver-ayurvedic-tonic-detox-visualaid.webp',
    visualAidAlt: 'LIVERGLOW - Liver syrup Visual Aid',

    // SEO Optimization
    metaTitle: 'LIVERGLOW | Liver Ayurvedic Tonic - Detox & Health - ₹120',
    metaDescription:
      'LIVERGLOW Ayurvedic liver tonic for hepatoprotection, detoxification and fatty liver management. MRP ₹120.',
    keywords: [
      'liver tonic',
      'ayurvedic',
      'detoxification',
      'hepatoprotective',
      'LIVERGLOW',
    ],
    seoHeading: 'LIVERGLOW: Ayurvedic Liver Tonic for Detox & Health',

    // Detailed Information
    introduction:
      'LIVERGLOW is comprehensive Ayurvedic hepatoprotective tonic meticulously formulated with traditional medicinal herbs, botanical extracts, and phytonutrients for profound liver support, detoxification enhancement, and hepatic function optimization. This time-tested formulation addresses multiple liver dysfunction mechanisms including inflammatory hepatitis, toxic liver damage, fatty liver accumulation, and impaired detoxification capacity, supporting hepatocyte regeneration, bile optimization, and enhanced Phase I/II detoxification enzyme function. This makes LIVERGLOW an ideal choice for healthcare providers seeking a natural and effective solution for promoting liver health, managing fatty liver disease, supporting hepatitis recovery, and enhancing overall vitality through comprehensive hepatic support in a convenient syrup form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-LVR-200',
    therapeutic:
      'Hepatoprotective support, appetite stimulation, and liver detoxification',
    indication: 'Liver health, detoxification, fatty liver, hepatitis support',
    activeIngredient: 'Ayurvedic Liver Herbs',
    strength: 'Per 10ml',
    dosage: '10-15 ml twice daily before meals, or as advised by physician',

    uses: [
      'Liver health support',
      'Detoxification and cleansing',
      'Hepatitis recovery support',
      'Fatty liver management',
      'Overall vitality enhancement',
    ],
    sideEffects: [
      'Mild digestive disturbance (rare)',
      'Allergic reactions to herbal components (rare)',
      'Headache (rare)',
      'Diarrhea (rare)',
      'Abdominal discomfort',
    ],
    contraindications: ['Severe acute hepatitis', 'Hypersensitivity to herbs'],
    safetyAdvice: [
      'Shake well before each use',
      'Take on empty stomach or as directed',
      'Not suitable for severe liver disease',
      'Contraindicated in pregnancy',
      'May not be suitable during breastfeeding',
      'Store away from light and heat',
    ],
    precautions: [
      'Not in pregnancy',
      'Not during breastfeeding',
      'Avoid excess heat',
    ],

    storageConditions:
      'Store away from light and heat. Keep bottle tightly closed.',
    shelfLife: '24 months',

    avgRating: 4.8,
    reviewCount: 312,
    medicalCategory: 'Liver Tonics',
    authorName: 'Dr. Anil Gupta, Hepatologist',
    publicationDate: '2024-06-05',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does LIVERGLOW support liver health and recovery?',
        answer: 'Protects and supports liver function',
      },
      {
        question:
          'Is LIVERGLOW safe for individuals with a history of alcohol use?',
        answer: 'Especially beneficial for past alcohol users',
      },
      {
        question:
          'Is it safe to take LIVERGLOW daily or for a long-term duration?',
        answer: '3-6 months minimum for best results',
      },
      {
        question:
          'Are regular liver function tests required during LIVERGLOW treatment?',
        answer: 'Get baseline and repeat after 1-2 months',
      },
    ],
  },
  {
    name: 'MAGZORAP',
    slug: 'magzorap-magaldrate-simethicone-antacid-gas',
    composition: 'Magaldrate + Simethicone',
    fullComposition: 'Magaldrate IP 400mg + Simethicone IP 20mg per 5ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Antacid',
    packaging: '170ml',
    mrp: 105,
    imageUrl: '/productswebp/MAGZORAP.webp',
    imageAlt: 'MAGZORAP Magaldrate Simethicone Antacid Gas Relief Syrup',
    visualAidUrl:
      '/visualaidswebp/magzorap-magaldrate-simethicone-antacid-gas-visualaid.webp',
    visualAidAlt: 'MAGZORAP - Magaldrate + Simethicone Visual Aid',

    // SEO Optimization
    metaTitle: 'MAGZORAP | Magaldrate Antacid + Gas Relief - ₹105',
    metaDescription:
      'MAGZORAP antacid syrup with magaldrate and simethicone for heartburn, acidity and gas relief. MRP ₹105.',
    keywords: ['magaldrate', 'antacid', 'gas relief', 'acidity', 'simethicone'],
    seoHeading: 'MAGZORAP: Magaldrate Antacid with Gas Relief',

    // Detailed Information
    introduction:
      'MAGZORAP is rapid-acting antacid combining magaldrate (balanced buffering agent providing sustained pH elevation) with simethicone (defoaming agent dispersing intestinal gas bubbles) for exceptional relief from acidity, heartburn, gastric bloating, and functional indigestion. This dual-action mechanism simultaneously neutralizes excess gastric acid while eliminating painful gas pockets, providing symptom relief within 5-10 minutes supporting rapid return to normal activities and meals. This makes MAGZORAP an ideal choice for healthcare providers seeking a powerful and effective solution for managing common gastrointestinal discomforts in a single, convenient syrup form while minimizing the need for multiple medications and maximizing patient compliance.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-MAG-400',
    therapeutic:
      'Fast relief from acidity, heartburn, gastritis, and flatulence',
    indication: 'Acidity, heartburn, gas bloating, indigestion',
    activeIngredient: 'Magaldrate 400mg + Simethicone 20mg',
    strength: '400mg + 20mg per 5ml',
    dosage: '10-20 ml taken 1-2 hours after meals and at bedtime, or as needed',

    uses: [
      'Acidity and heartburn relief',
      'Gastritis symptom relief',
      'Bloating and gas reduction',
      'Post-meal discomfort prevention',
      'Functional dyspepsia management',
    ],
    sideEffects: [
      'Constipation or diarrhea',
      'Nausea',
      'Chalky taste',
      'Abdominal cramping',
      'Rash (rare)',
    ],
    contraindications: ['Hypersensitivity to magaldrate'],
    safetyAdvice: [
      'Shake bottle well before use',
      'Use as needed for symptom relief',
      'Do not exceed recommended dose',
      'Maintain adequate hydration',
      'Take 2 hours apart from other medications',
      'Store at room temperature',
    ],
    precautions: [
      'Not for long-term use without medical advice',
      'Consult before pregnancy',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Keep in dry place.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 178,
    medicalCategory: 'Antacids',
    authorName: 'Dr. Sharma, Gastroenterologist',
    publicationDate: '2024-03-01',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does MAGZORAP help with Magnesium role?',
        answer: 'Neutralizes acid and aids digestion',
      },
      {
        question: 'Does taking MAGZORAP increase the risk of constipation?',
        answer: 'Not with MAGZORAP, balances bowel',
      },
      {
        question: 'What is the best time of day for taking MAGZORAP?',
        answer: 'After meals or as directed by doctor',
      },
      {
        question:
          'Is it safe to take MAGZORAP daily or for a long-term duration?',
        answer: 'Safe for functional dyspepsia',
      },
    ],
  },
  {
    name: 'MEFAPED-125',
    slug: 'mefaped-125-mefenamic-paracetamol-fever-pain',
    composition: 'Mefenamic Acid 50mg + Paracetamol 125mg/5ml',
    fullComposition: 'Mefenamic Acid IP 50mg + Paracetamol IP 125mg per 5ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'NSAID (Non-Steroidal Anti-Inflammatory Drug)',
    packaging: '60ml',
    mrp: 48.25,
    imageUrl: '/productswebp/MEFAPED-125.webp',
    imageAlt: 'MEFAPED-125 Mefenamic Paracetamol Fever Pain Suspension',
    visualAidUrl:
      '/visualaidswebp/mefaped-125-mefenamic-paracetamol-fever-pain-visualaid.webp',
    visualAidAlt:
      'MEFAPED-125 - Mefenamic Acid 50mg + Paracetamol 125mg/5ml Visual Aid',

    // SEO Optimization
    metaTitle: 'MEFAPED-125 | Mefenamic + Paracetamol Suspension - ₹48.25',
    metaDescription:
      'MEFAPED-125 combination suspension with mefenamic acid and paracetamol for fever and pain relief. MRP ₹48.25.',
    keywords: [
      'mefenamic acid',
      'paracetamol',
      'fever',
      'pain relief',
      'NSAID',
    ],
    seoHeading: 'MEFAPED-125: Mefenamic Acid + Paracetamol Pain & Fever Relief',

    // Detailed Information
    introduction:
      'MEFAPED-125 is pharmaceutical liquid suspension combining mefenamic acid (NSAID providing superior anti-inflammatory action) with paracetamol (acetaminophen providing additional analgesic-antipyretic effect) in pediatric-optimized concentrations for effective fever reduction and pain management. This dual-mechanism combination leverages complementary analgesic pathways delivering superior symptom control compared to either agent alone, with liquid formulation enabling precise age-appropriate dosing for children and teething infants. This makes MEFAPED-125 an ideal choice for healthcare providers seeking a powerful and effective solution for managing pediatric fever and pain in a single, convenient suspension form while ensuring safety and compliance in young patients.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-MEF-PAR-125',
    therapeutic:
      'Pediatric management of fever, mild-to-moderate pain, and inflammation',
    indication: 'Fever reduction, mild to moderate pain relief',
    activeIngredient: 'Mefenamic Acid 50mg + Paracetamol 125mg',
    strength: '50mg + 125mg per 5ml',
    dosage:
      '5-10 ml every 6 to 8 hours as prescribed by pediatrician based on body weight',

    uses: [
      'Pain relief (headache, muscular pain)',
      'Fever reduction',
      'Inflammation management',
      'Menstrual pain relief',
      'Post-operative pain management',
    ],
    sideEffects: [
      'Gastrointestinal upset',
      'Nausea',
      'Dizziness',
      'Rash (rare)',
      'Liver toxicity (overdose)',
    ],
    contraindications: [
      'Aspirin allergy',
      'Active GI bleeding',
      'Severe liver disease',
    ],
    safetyAdvice: [
      'Shake well before use',
      'Use only as directed on package',
      'Do not exceed maximum daily dose',
      'Risk of GI bleeding with prolonged use',
      'Avoid if allergic to NSAIDs or paracetamol',
      'Keep out of reach of children',
    ],
    precautions: [
      'Shake well before use',
      'Use only as prescribed',
      'Give with meals to reduce GI upset',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Keep bottle tightly closed.',
    shelfLife: '24 months',

    avgRating: 4.4,
    reviewCount: 156,
    medicalCategory: 'NSAIDs',
    authorName: 'Dr. Ramesh Patel, Pediatrician',
    publicationDate: '2024-02-08',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does MEFAPED-125 help with Pediatric dosing?',
        answer: 'Based on weight, typically 10-15mg/kg',
      },
      {
        question:
          'Is MEFAPED-125 effective in reducing high body temperature during fevers?',
        answer: 'Effect lasts 4-6 hours per dose',
      },
      {
        question: 'How does MEFAPED-125 help with With food?',
        answer: 'Can take with or without meals',
      },
      {
        question:
          'Can MEFAPED-125 be used to provide teething pain relief in infants?',
        answer: 'Commonly used for infants teething',
      },
    ],
  },
  {
    name: 'NIMRAP-P',
    slug: 'nimrap-p-nimesulide-paracetamol-fever-pain',
    composition: 'Nimesulide + Paracetamol',
    fullComposition: 'Nimesulide IP 100mg + Paracetamol IP 325mg',
    category: 'Tablets',
    therapeuticClass: 'NSAID (Non-Steroidal Anti-Inflammatory Drug)',
    packaging: '20x10 Blister',
    mrp: 1000,
    imageUrl: '/productswebp/NIMRAP-P.webp',
    imageAlt: 'NIMRAP-P Nimesulide Paracetamol Fever Pain Relief Tablet',
    visualAidUrl:
      '/visualaidswebp/nimrap-p-nimesulide-paracetamol-fever-pain-visualaid.webp',
    visualAidAlt: 'NIMRAP-P - Nimesulide + Paracetamol Visual Aid',

    // SEO Optimization
    metaTitle: 'NIMRAP-P | Nimesulide + Paracetamol - Fever & Pain',
    metaDescription:
      'NIMRAP-P combination tablet with nimesulide and paracetamol for effective fever and pain relief. MRP ₹1000.',
    keywords: ['nimesulide', 'paracetamol', 'fever', 'pain relief', 'NSAID'],
    seoHeading: 'NIMRAP-P: Nimesulide + Paracetamol for Fever & Pain Relief',

    // Detailed Information
    introduction:
      'NIMRAP-P is advanced dual-action pharmaceutical combining nimesulide (selective COX-2 inhibitor providing potent anti-inflammatory action) with paracetamol (acetaminophen providing complementary analgesia) for exceptional symptom control across acute pain conditions including dental pain, post-operative pain, migraine headaches, muscle strains, and trauma-related inflammation. The combination with sustained action lasting 8 hours provides superior pain relief compared to monotherapy while potentially reducing opioid requirements. This makes NIMRAP-P an ideal choice for healthcare providers seeking a powerful and effective solution for managing acute pain and fever in a single, convenient tablet form while maximizing patient comfort and compliance.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-NIM-PAR',
    therapeutic:
      'Short-term relief of acute inflammatory pain, fever, and dysmenorrhea',
    indication:
      'Fever reduction, headache, muscle aches, mild to moderate pain',
    activeIngredient: 'Nimesulide 100mg + Paracetamol 325mg',
    strength: '100mg + 325mg per tablet',
    dosage:
      'One tablet twice daily after meals for a maximum of 3-5 days as directed by physician',

    uses: [
      'Acute pain management',
      'Fever reduction',
      'Anti-inflammatory action',
      'Backed pain and sprains',
      'Post-surgical pain relief',
    ],
    sideEffects: [
      'Gastrointestinal disturbance',
      'Nausea',
      'Rash',
      'Dizziness',
      'Liver toxicity (with overdose)',
    ],
    contraindications: ['Liver disease', 'Kidney disorder', 'GI ulcers'],
    safetyAdvice: [
      'Take with food or milk',
      'Do not exceed 4 tablets daily',
      'Avoid with other NSAIDs',
      'Not for use in liver disease',
      'Monitor kidney function regularly',
      'Discontinue if rash appears',
    ],
    precautions: [
      'Take with food',
      'Do not exceed recommended dose',
      'Avoid prolonged use',
    ],

    storageConditions:
      'Store at temperature not exceeding 30°C. Keep away from moisture.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 213,
    medicalCategory: 'NSAIDs',
    authorName: 'Dr. Anita Verma, Orthopedic Surgeon',
    publicationDate: '2024-04-12',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question:
          'What is the role of the Paracetamol (P) component in NIMRAP-P?',
        answer: 'Paracetamol addition for enhanced pain relief',
      },
      {
        question: 'How effective is NIMRAP-P in treating acute muscle pain?',
        answer: 'Effective for muscle and back pain',
      },
      {
        question: 'Can I take NIMRAP-P together with other painkillers?',
        answer: 'Consult doctor before combining',
      },
      {
        question:
          'What is the maximum recommended duration of use for NIMRAP-P?',
        answer: 'Safe for short-term, monitor long-term use',
      },
    ],
  },
  {
    name: 'PIPZORAP-TZ',
    slug: 'pipzorap-tz-piperacillin-tazobactam-antibiotic',
    composition: 'Piperacillin + Tazobactam',
    fullComposition:
      'Piperacillin Sodium IP 4g + Tazobactam Sodium IP 0.5g per vial',
    category: 'Injections',
    therapeuticClass: 'Antibiotic',
    packaging: 'Single Vial',
    mrp: 426.67,
    imageUrl: '/productswebp/PIPZORAP-TZ.webp',
    imageAlt: 'PIPZORAP-TZ Piperacillin Tazobactam Injection Antibiotic',
    visualAidUrl:
      '/visualaidswebp/pipzorap-tz-piperacillin-tazobactam-antibiotic-visualaid.webp',
    visualAidAlt: 'PIPZORAP-TZ - Piperacillin + Tazobactam Visual Aid',

    // SEO Optimization
    metaTitle: 'PIPZORAP-TZ | Piperacillin Tazobactam Injection - ₹426.67',
    metaDescription:
      'PIPZORAP-TZ prescription injection combining piperacillin with tazobactam for broad-spectrum bacterial infections. MRP ₹426.67.',
    keywords: [
      'piperacillin',
      'tazobactam',
      'antibiotic injection',
      'bacterial infection',
    ],
    seoHeading:
      'PIPZORAP-TZ: Piperacillin-Tazobactam for Serious Bacterial Infections',

    // Detailed Information
    introduction:
      'PIPZORAP-TZ is critically important broad-spectrum injectable antibiotic combining piperacillin (potent beta-lactam with extended gram-negative and anaerobic coverage) with tazobactam (beta-lactamase inhibitor overcoming bacterial resistance mechanisms) for serious healthcare-associated infections, polymicrobial intra-abdominal infections, and sepsis. This powerful combination enables treatment of infections resistant to conventional beta-lactams, particularly Pseudomonas aeruginosa, complex anaerobes, and ESBL-producing Enterobacteriaceae common in facility-acquired infections. This makes PIPZORAP-TZ an essential tool for healthcare providers managing severe infections in hospitalized patients, providing rapid and effective bacterial eradication while minimizing the risk of resistance development through its dual mechanism of action.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-PIP-TAZ-4G',
    therapeutic:
      'Treatment of severe, complicated hospital-acquired polymicrobial infections',
    indication:
      'Serious bacterial infections, hospital-acquired infections, septicemia',
    activeIngredient: 'Piperacillin 4g + Tazobactam 0.5g',
    strength: '4g + 0.5g per vial',
    dosage:
      '4.5g administered by slow IV infusion over 30 minutes every 6 to 8 hours',

    uses: [
      'Serious hospital-acquired infections',
      'Sepsis and septic shock',
      'Intra-abdominal infections',
      'Respiratory tract infections',
      'Urinary tract infections (severe)',
    ],
    sideEffects: [
      'Injection site reactions',
      'Nausea and vomiting',
      'Diarrhea',
      'Rash (including Stevens-Johnson syndrome rare)',
      'C. difficile infection',
    ],
    contraindications: ['Penicillin allergy', 'Severe renal impairment'],
    safetyAdvice: [
      'For intravenous or intramuscular use only',
      'Use under strict medical supervision',
      'Monitor for allergic reactions',
      'Not for use in patients allergic to penicillins',
      'Check renal function before administration',
      'Continue until clinical improvement',
    ],
    precautions: [
      'For medical professional use only',
      'Monitor renal function',
      'Check allergic history',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from light.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 234,
    medicalCategory: 'Antibiotics',
    authorName: 'Dr. Vikram Desai, Infectious Disease Specialist',
    publicationDate: '2024-05-15',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does PIPZORAP-TZ help with TZ component?',
        answer: 'Tazobactam enhances antibiotic potency',
      },
      {
        question:
          'Does PIPZORAP-TZ provide broad-spectrum coverage against bacterial infections?',
        answer: 'Effective against resistant bacteria',
      },
      {
        question:
          'Why is PIPZORAP-TZ administered via intravenous injection in a hospital setting?',
        answer: 'Suitable for IV and IM administration',
      },
      {
        question: 'How does PIPZORAP-TZ help with Duration?',
        answer: 'Typically 7-14 days based on infection',
      },
    ],
  },
  {
    name: 'PRO FC',
    slug: 'pro-fc-iron-supplement-folic-zinc',
    composition: 'Ferrous Ascorbate + Folic Acid + Zinc Sulphate',
    fullComposition:
      'Ferrous Ascorbate IP 100mg + Folic Acid IP 1.5mg + Zinc Sulphate IP 22.5mg',
    category: 'Tablets',
    therapeuticClass: 'Iron Supplement',
    packaging: '10x10 Alu Alu',
    mrp: 1320,
    imageUrl: '/productswebp/PRO-FC.webp',
    imageAlt: 'PRO FC Iron Folic Acid Zinc Supplement Tablet',
    visualAidUrl:
      '/visualaidswebp/pro-fc-iron-supplement-folic-zinc-visualaid.webp',
    visualAidAlt:
      'PRO FC - Ferrous Ascorbate + Folic Acid + Zinc Sulphate Visual Aid',

    // SEO Optimization
    metaTitle: 'PRO FC | Iron + Folic Acid Supplement Tablet - ₹1320',
    metaDescription:
      'PRO FC iron supplement with folic acid and zinc for anemia treatment and nutritional support. MRP ₹1320.',
    keywords: [
      'iron supplement',
      'folic acid',
      'anemia',
      'pregnancy supplement',
      'zinc',
    ],
    seoHeading: 'PRO FC: Iron + Folic Acid + Zinc Comprehensive Supplement',

    // Detailed Information
    introduction:
      'PRO FC is comprehensive iron supplementation combining ferrous ascorbate (providing well-absorbed iron with vitamin C for absorption enhancement), folic acid (essential for red blood cell formation and DNA synthesis), and zinc (critical for immune function and wound healing) for comprehensive anemia treatment and nutritional support. This triple-nutrient combination addresses multiple nutritional deficiency pathways simultaneously, particularly valuable for women with iron deficiency anemia and individuals recovering from blood loss or malabsorption conditions. This makes PRO FC an ideal choice for healthcare providers seeking a powerful and effective solution for managing iron deficiency anemia, supporting pregnancy-related nutritional needs, and enhancing overall wellness through a single, convenient tablet form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-PRO-FC-IRON',
    therapeutic:
      'Treatment and prevention of iron deficiency anemia and nutritional support in pregnancy',
    indication:
      'Iron deficiency anemia, pregnancy support, nutritional supplementation',
    activeIngredient:
      'Ferrous Ascorbate 100mg + Folic Acid 1.5mg + Zinc Sulphate 22.5mg',
    strength: '100mg + 1.5mg + 22.5mg per tablet',
    dosage:
      'One tablet once daily with water on an empty stomach or after light meals',

    uses: [
      'Iron deficiency anemia treatment',
      'Pregnancy-related anemia prevention',
      'Post-operative recovery support',
      'Nutritional supplementation',
      'Immune system enhancement',
    ],
    sideEffects: [
      'Constipation or diarrhea',
      'Nausea',
      'Black stools (normal)',
      'Abdominal discomfort',
      'Allergic reactions (rare)',
    ],
    contraindications: ['Hemochromatosis', 'Sickle cell disease'],
    safetyAdvice: [
      'Take with vitamin C for better absorption',
      'Do not take with tea, coffee, or milk',
      'May cause darkening of stools',
      'Take 2 hours apart from other medicines',
      'Store away from moisture',
      'Keep out of reach of children (iron toxicity risk)',
    ],
    precautions: [
      'Take with vitamin C for better absorption',
      'Do not take with tea/coffee',
      'May cause dark stools',
    ],

    storageConditions: 'Store in cool, dry place away from moisture',
    shelfLife: '18 months',

    avgRating: 4.7,
    reviewCount: 198,
    medicalCategory: 'Iron Supplements',
    authorName: 'Dr. Pooja Rao, Nutritionist',
    publicationDate: '2024-03-20',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does PRO FC help with What is PRO FC used for?',
        answer:
          'PRO FC is an iron supplement used to treat or prevent iron deficiency anemia, especially during pregnancy, lactation, or blood loss.',
      },
      {
        question: 'Does PRO FC cause dark stools?',
        answer:
          'Yes, taking iron supplements commonly causes stools to turn black. This is harmless and normal.',
      },
      {
        question: 'How should I take PRO FC for best results?',
        answer:
          'It is best taken on an empty stomach with water or orange juice (Vitamin C enhances iron absorption). Avoid taking it with tea, coffee, or milk.',
      },
      {
        question: 'Is it safe to take in pregnancy?',
        answer:
          'Yes, iron, folic acid, and zinc are crucial nutrients during pregnancy for fetal development and maternal health.',
      },
    ],
  },
  {
    name: 'RAPIKACIN-500',
    slug: 'rapikacin-500-amikacin-antibiotic-injection',
    composition: 'Amikacin Sulphate 500mg/2ml',
    fullComposition: 'Amikacin Sulphate IP 500mg per 2ml ampoule',
    category: 'Injections',
    therapeuticClass: 'Antibiotic',
    packaging: '1x2ml Ampoule',
    mrp: 113.76,
    imageUrl: '/productswebp/RAPIKACIN-500.webp',
    imageAlt: 'RAPIKACIN-500 Amikacin Injection Antibiotic',
    visualAidUrl:
      '/visualaidswebp/rapikacin-500-amikacin-antibiotic-injection-visualaid.webp',
    visualAidAlt: 'RAPIKACIN-500 - Amikacin Sulphate 500mg/2ml Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPIKACIN-500 | Amikacin 500mg Injection - Aminoglycoside',
    metaDescription:
      'RAPIKACIN-500 amikacin injection for severe gram-negative bacterial infections. Aminoglycoside antibiotic. MRP ₹113.76.',
    keywords: [
      'amikacin',
      'aminoglycoside',
      'antibiotic injection',
      'bacterial infection',
    ],
    seoHeading:
      'RAPIKACIN-500: Amikacin 500mg Injection for Serious Infections',

    // Detailed Information
    introduction:
      'RAPIKACIN-500 is an injectable aminoglycoside antibiotic for treating serious gram-negative aerobic infections requiring hospital care and monitoring. Amikacin is a semisynthetic derivative of kanamycin with enhanced stability against bacterial aminoglycoside-modifying enzymes, providing potent activity against multidrug-resistant organisms including Pseudomonas aeruginosa, Acinetobacter baumannii, and ESBL-producing Enterobacteriaceae. This powerful antibiotic is reserved for severe infections where other agents have failed or resistance is suspected, necessitating careful dosing and monitoring to optimize efficacy while minimizing toxicity risks. This makes RAPIKACIN-500 an essential tool for healthcare providers managing complex infections in hospitalized patients, providing rapid and effective bacterial eradication while ensuring patient safety through its well-established pharmacokinetic and pharmacodynamic profile.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-AMI-500',
    therapeutic:
      'Treatment of severe Gram-negative bacterial infections and septicemia',
    indication: 'Severe gram-negative infections, hospital-acquired infections',
    activeIngredient: 'Amikacin 500mg',
    strength: '500mg per 2ml',
    dosage:
      '15 mg/kg/day divided into 2-3 equal doses administered IM or slow IV infusion',

    uses: [
      'Serious gram-negative infections',
      'Hospital-acquired infections',
      'Pseudomonas infections',
      'Sepsis treatment',
      'Severe respiratory infections',
    ],
    sideEffects: [
      'Ototoxicity (hearing loss)',
      'Nephrotoxicity (kidney damage)',
      'Neuromuscular blockade',
      'Rash',
      'Injection site reactions',
    ],
    contraindications: ['Myasthenia gravis', 'Eighth cranial nerve disorder'],
    safetyAdvice: [
      'Requires close medical supervision',
      'Regular kidney function monitoring essential',
      'Auditory assessment recommended',
      'Maintain adequate hydration',
      'Not for prolonged use',
      'Contraindicated in myasthenia gravis',
    ],
    precautions: [
      'Monitor kidney function',
      'IV or IM use only',
      'Peak-trough monitoring',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from light.',
    shelfLife: '24 months',

    avgRating: 4.4,
    reviewCount: 167,
    medicalCategory: 'Antibiotics',
    authorName: 'Dr. Akshay Mehta, Clinical Pharmacist',
    publicationDate: '2024-02-28',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does RAPIKACIN-500 help with Strength 500?',
        answer: '500mg strength for systemic infections',
      },
      {
        question: 'How does RAPIKACIN-500 help with Food effect?',
        answer: 'Take on empty stomach for better absorption',
      },
      {
        question:
          'What are the most common side effects associated with RAPIKACIN-500?',
        answer: 'GI upset most common, report severe cases',
      },
      {
        question:
          'Why is it critical to complete the full prescribed course of RAPIKACIN-500?',
        answer: 'Finish full course to prevent resistance',
      },
    ],
  },
  {
    name: 'RAPIFLAM-KT',
    slug: 'rapiflam-kt-ketorolac-nsaid-pain-relief',
    composition: 'Ketorolac Tromethamine',
    fullComposition: 'Ketorolac Tromethamine IP 10mg',
    category: 'Tablets',
    therapeuticClass: 'NSAID (Non-Steroidal Anti-Inflammatory Drug)',
    packaging: '10x10 Alu Alu',
    mrp: 1500,
    imageUrl: '/productswebp/RAPIFLAM-KT.webp',
    imageAlt: 'RAPIFLAM-KT Ketorolac NSAID Tablet Pain Relief',
    visualAidUrl:
      '/visualaidswebp/rapiflam-kt-ketorolac-nsaid-pain-relief-visualaid.webp',
    visualAidAlt: 'RAPIFLAM-KT - Ketorolac Tromethamine Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPIFLAM-KT | Ketorolac 10mg NSAID Tablet - ₹1500',
    metaDescription:
      'RAPIFLAM-KT ketorolac tablet for severe pain relief. Potent NSAID for short-term acute pain management. MRP ₹1500.',
    keywords: [
      'ketorolac',
      'NSAID',
      'pain relief',
      'acute pain',
      'anti-inflammatory',
    ],
    seoHeading: 'RAPIFLAM-KT: Ketorolac 10mg NSAID for Severe Pain Relief',

    // Detailed Information
    introduction:
      'RAPIFLAM-KT is a potent NSAID for moderate to severe pain relief, particularly effective for post-operative and traumatic pain with rapid onset of action. Ketorolac provides powerful analgesic and anti-inflammatory effects by inhibiting prostaglandin synthesis, making it ideal for short-term management of acute pain conditions where opioid-sparing is desired. Due to its potency and potential for serious side effects, it is recommended for use under strict medical supervision with careful patient selection and monitoring. This makes RAPIFLAM-KT an essential option for healthcare providers managing severe pain in hospitalized patients, providing effective symptom control while minimizing the risks associated with long-term NSAID use.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-KET-10',
    therapeutic:
      'Short-term management of moderate to severe acute post-operative or dental pain',
    indication: 'Moderate to severe acute pain, post-operative pain',
    activeIngredient: 'Ketorolac 10mg',
    strength: '10mg per tablet',
    dosage:
      'One dispersible tablet dissolved in water every 4 to 6 hours as needed (maximum 40mg/day, up to 5 days)',

    uses: [
      'Moderate to severe acute pain',
      'Post-operative pain management',
      'Trauma and injury pain',
      'Migraine headaches',
      'Musculoskeletal pain',
    ],
    sideEffects: [
      'Gastrointestinal bleeding risk',
      'Nausea and vomiting',
      'Dizziness',
      'Kidney problems (long-term)',
      'Rash',
    ],
    contraindications: ['GI ulcers', 'Kidney disease', 'Asthma'],
    safetyAdvice: [
      'Take with food or milk',
      'Use only for short-term (max 5 days)',
      'Not suitable for those with GI ulcers',
      'Avoid with other NSAIDs',
      'Monitor renal function',
      'Report signs of GI bleeding (black stools)',
    ],
    precautions: [
      'Take with food',
      'Use only 5 days maximum',
      'Monitor renal function',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from light.',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 211,
    medicalCategory: 'NSAIDs',
    authorName: 'Dr. Neera Singh, Rheumatology Specialist',
    publicationDate: '2024-04-08',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does RAPIFLAM-KT help with KT addition?',
        answer: 'Ketoprofen component for stronger effect',
      },
      {
        question:
          'Is RAPIFLAM-KT suitable for managing chronic arthritis pain?',
        answer: 'Effective for joint pain and inflammation',
      },
      {
        question: 'How does RAPIFLAM-KT help with With food?',
        answer: 'Always with food to protect stomach',
      },
      {
        question:
          'Is it safe to drive or operate machinery after taking RAPIFLAM-KT?',
        answer: 'May cause dizziness, avoid until adapted',
      },
    ],
  },
  {
    name: 'RAPIFEVA-P',
    slug: 'rapifeva-p-ibuprofen-paracetamol-fever-suspension',
    composition: 'Ibuprofen + Paracetamol',
    fullComposition: 'Ibuprofen IP 100mg + Paracetamol IP 162.5mg per 5ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'NSAID (Non-Steroidal Anti-Inflammatory Drug)',
    packaging: '60ml',
    mrp: 47.71,
    imageUrl: '/productswebp/RAPIFEVA-P.webp',
    imageAlt: 'RAPIFEVA-P Ibuprofen Paracetamol Fever Suspension Pediatric',
    visualAidUrl:
      '/visualaidswebp/rapifeva-p-ibuprofen-paracetamol-fever-suspension-visualaid.webp',
    visualAidAlt: 'RAPIFEVA-P - Ibuprofen + Paracetamol Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPIFEVA-P | Ibuprofen + Paracetamol Fever Suspension - ₹47.71',
    metaDescription:
      'RAPIFEVA-P pediatric suspension combining ibuprofen and paracetamol for fever and pain relief in children. MRP ₹47.71.',
    keywords: [
      'ibuprofen',
      'paracetamol',
      'fever suspension',
      'pediatric',
      'children fever',
    ],
    seoHeading:
      'RAPIFEVA-P: Ibuprofen + Paracetamol Pediatric Fever Suspension',

    // Detailed Information
    introduction:
      'RAPIFEVA-P is a pediatric antipyretic and analgesic suspension combining an NSAID with acetaminophen for effective fever and pain relief in children and infants. This dual-action formulation provides rapid symptom control for a variety of common pediatric conditions including viral infections, teething discomfort, and post-vaccination fever, with dosing flexibility to accommodate different age groups and weight ranges for safe and effective use in the pediatric population. This makes RAPIFEVA-P an ideal choice for healthcare providers seeking a powerful and effective solution for managing pediatric fever and pain in a single, convenient suspension form while ensuring safety and compliance in young patients.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-IBU-PAR-PED',
    therapeutic:
      'Dual antipyretic and analgesic suspension for pediatric fever and pain',
    indication: 'Fever reduction in children, mild pain relief, cold symptoms',
    activeIngredient: 'Ibuprofen 100mg + Paracetamol 162.5mg',
    strength: '100mg + 162.5mg per 5ml',
    dosage:
      '5-10 ml three times daily after meals, as directed by pediatrician',

    uses: [
      'Fever reduction in children',
      'Pain relief (mild to moderate)',
      'Cold and flu symptoms',
      'Teething discomfort',
      'Post-vaccination fever management',
    ],
    sideEffects: [
      'Gastrointestinal upset',
      'Stomach pain',
      'Nausea',
      'Allergic rash (rare)',
      'Dizziness',
    ],
    contraindications: ['NSAID allergy', 'Severe liver disease', 'GI bleeding'],
    safetyAdvice: [
      'Shake well before use',
      'Use only with provided measuring cup',
      'Not for children under 2 months without doctor advice',
      'Do not exceed recommended dose in 24 hours',
      'Keep away from heat and direct sunlight',
      'Avoid giving with other fever/pain medications',
    ],
    precautions: [
      'Shake well before use',
      'Use only as prescribed',
      'Not for infants under 2 months',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Keep bottle tightly closed.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 176,
    medicalCategory: 'NSAIDs',
    authorName: 'Dr. Harsh Patel, Pain Management Specialist',
    publicationDate: '2024-03-14',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does RAPIFEVA-P work to relieve acute pain?',
        answer: 'Dual action against both fever and pain',
      },
      {
        question:
          'What is the role of the Paracetamol (P) component in RAPIFEVA-P?',
        answer: 'Paracetamol 500mg for mild to moderate pain',
      },
      {
        question: 'How is the pediatric dose of RAPIFEVA-P calculated?',
        answer: 'Adjust based on age, check with pediatrician',
      },
      {
        question:
          'What is the maximum daily dose of RAPIFEVA-P that should not be exceeded?',
        answer: 'Do not exceed 4000mg paracetamol daily',
      },
    ],
  },
  {
    name: 'RAPIFUR',
    slug: 'rapifur-nitrofurantoin-uti-antibiotic',
    composition: 'Nitrofurantoin 100mg (Sustained Release)',
    fullComposition: 'Nitrofurantoin IP 100mg (Sustained Release)',
    category: 'Tablets',
    therapeuticClass: 'Antibiotic',
    packaging: '10x10 Alu Alu',
    mrp: 920,
    imageUrl: '/productswebp/RAPIFUR.webp',
    imageAlt: 'RAPIFUR Nitrofurantoin UTI Antibiotic Tablet',
    visualAidUrl:
      '/visualaidswebp/rapifur-nitrofurantoin-uti-antibiotic-visualaid.webp',
    visualAidAlt:
      'RAPIFUR - Nitrofurantoin 100mg (Sustained Release) Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPIFUR | Nitrofurantoin 100mg UTI Treatment - ₹920',
    metaDescription:
      'RAPIFUR nitrofurantoin sustained-release tablet for uncomplicated urinary tract infections. MRP ₹920.',
    keywords: [
      'nitrofurantoin',
      'UTI',
      'urinary tract infection',
      'antibiotic',
      'cystitis',
    ],
    seoHeading: 'RAPIFUR: Nitrofurantoin 100mg SR for UTI Treatment',

    // Detailed Information
    introduction:
      'RAPIFUR is a nitrofuran antibiotic specifically designed for uncomplicated urinary tract infections, with sustained-release formulation for improved compliance and therapeutic effect. Nitrofurantoin works by inhibiting bacterial enzymes involved in DNA synthesis, providing potent activity against common uropathogens including E. coli, Klebsiella, and Enterococcus species. This makes RAPIFUR an ideal choice for treating cystitis and preventing recurrent UTIs, particularly in patients without renal impairment, while minimizing systemic exposure and potential side effects.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-NIT-100-SR',
    therapeutic:
      'Treatment and prophylaxis of acute uncomplicated urinary tract infections',
    indication:
      'Uncomplicated urinary tract infections, cystitis, UTI prophylaxis',
    activeIngredient: 'Nitrofurantoin 100mg',
    strength: '100mg SR per tablet',
    dosage:
      'One tablet twice daily with food or milk for 7 days, as directed by physician',

    uses: [
      'Acute uncomplicated urinary tract infections',
      'Cystitis treatment',
      'Urinary infection prophylaxis',
      'Recurrent UTI prevention',
      'Lower urinary tract infections',
    ],
    sideEffects: [
      'Nausea and vomiting',
      'Headache',
      'Diarrhea',
      'Pulmonary toxicity (rare, long-term)',
      'Peripheral neuropathy (rare)',
    ],
    contraindications: [
      'Renal impairment',
      'G6PD deficiency',
      'Megaloblastic anemia',
    ],
    safetyAdvice: [
      'Take with food to minimize GI upset',
      'Maintain adequate hydration',
      'Contraindicated in renal impairment (creatinine clearance <60)',
      'Not suitable for pyelonephritis',
      'Monitor for peripheral neuropathy symptoms',
      'Complete full course even if symptoms improve',
    ],
    precautions: [
      'Take with food',
      'Complete full course',
      'Maintain hydration',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from moisture.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 189,
    medicalCategory: 'Antibiotics',
    authorName: 'Dr. Sunita Rao, Urologist',
    publicationDate: '2024-05-10',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is RAPIFUR used for?',
        answer:
          'RAPIFUR is a urinary tract antibiotic containing Nitrofurantoin, specifically used to treat and prevent acute uncomplicated UTIs and cystitis.',
      },
      {
        question: 'Does RAPIFUR change urine color?',
        answer:
          'Yes, Nitrofurantoin commonly causes the urine to turn dark yellow or brown. This is harmless and temporary.',
      },
      {
        question: 'How should RAPIFUR be taken?',
        answer:
          'It should be taken with food or milk to enhance absorption and reduce stomach upset.',
      },
      {
        question: 'Why is it a Sustained Release (SR) tablet?',
        answer:
          'The SR formulation allows slow release of the drug, enabling convenient twice-daily dosing instead of four times daily.',
      },
    ],
  },
  {
    name: 'RAPINAK-D',
    slug: 'rapinak-d-aceclofenac-drotaverine-pain-muscle',
    composition: 'Aceclofenac + Drotaverine Hydrochloride',
    fullComposition: 'Aceclofenac IP 100mg + Drotaverine Hydrochloride IP 80mg',
    category: 'Tablets',
    therapeuticClass: 'NSAID (Non-Steroidal Anti-Inflammatory Drug)',
    packaging: '10x10 Alu Alu',
    mrp: 1299,
    imageUrl: '/productswebp/RAPINAK-D.webp',
    imageAlt: 'RAPINAK-D Aceclofenac Drotaverine Pain Muscle Relief Tablet',
    visualAidUrl:
      '/visualaidswebp/rapinak-d-aceclofenac-drotaverine-pain-muscle-visualaid.webp',
    visualAidAlt:
      'RAPINAK-D - Aceclofenac + Drotaverine Hydrochloride Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPINAK-D | Aceclofenac + Drotaverine Pain Relief - ₹1299',
    metaDescription:
      'RAPINAK-D combines aceclofenac and drotaverine for pain and muscle spasm relief. MRP ₹1299.',
    keywords: [
      'aceclofenac',
      'drotaverine',
      'muscle relaxant',
      'pain relief',
      'back pain',
    ],
    seoHeading: 'RAPINAK-D: Aceclofenac + Drotaverine Pain & Muscle Relief',

    // Detailed Information
    introduction:
      'RAPINAK-D combines an NSAID with a muscle relaxant for comprehensive relief from inflammatory pain and muscle spasm, particularly effective for back pain and arthralgia. Aceclofenac provides potent anti-inflammatory and analgesic effects by inhibiting prostaglandin synthesis, while drotaverine relaxes smooth muscle by inhibiting phosphodiesterase IV, making this combination ideal for conditions where both inflammation and muscle spasm contribute to pain. This dual-action formulation is particularly beneficial for patients with musculoskeletal disorders, dysmenorrhea, and post-injury trauma where muscle spasm exacerbates pain symptoms.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-ACE-DRO-100',
    therapeutic:
      'Relief of spasmodic pain, biliary/renal colic, and spasmodic dysmenorrhea',
    indication: 'Muscle spasm, back pain, joint inflammation, dysmenorrhea',
    activeIngredient: 'Aceclofenac 100mg + Drotaverine 80mg',
    strength: '100mg + 80mg per tablet',
    dosage: 'One tablet twice daily after meals, or as prescribed by physician',

    uses: [
      'Back pain and muscle spasm',
      'Joint pain and arthritis',
      'Post-injury trauma pain',
      'Dysmenorrhea (menstrual cramps)',
      'Musculoskeletal disorders',
    ],
    sideEffects: [
      'Gastrointestinal upset',
      'Nausea and vomiting',
      'Dizziness',
      'Headache',
      'Allergic reactions (rare)',
    ],
    contraindications: [
      'GI ulcers',
      'Kidney disease',
      'NSAID hypersensitivity',
    ],
    safetyAdvice: [
      'Take with meals to prevent GI disturbance',
      'Not suitable for patients with peptic ulcers',
      'Avoid in asthma or NSAID allergy',
      'Monitor blood pressure regularly',
      'May cause dizziness - avoid driving',
      'Report persistent stomach pain',
    ],
    precautions: [
      'Take with food',
      'Do not exceed dose',
      'Monitor liver function',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from light.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 202,
    medicalCategory: 'NSAIDs',
    authorName: 'Dr. Amar Kumar, Orthopedist',
    publicationDate: '2024-02-20',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What does the D component represent in RAPINAK-D?',
        answer: 'Diclofenac for potent pain relief',
      },
      {
        question:
          'Is RAPINAK-D effective for relieving severe lower back pain?',
        answer: 'Commonly used for back and joint pain',
      },
      {
        question:
          'Should RAPINAK-D be taken alongside a PPI to protect the stomach?',
        answer: 'Take with gastroprotection if needed',
      },
      {
        question: 'How does RAPINAK-D help with Duration?',
        answer: 'Short-term for acute pain, monitored for chronic',
      },
    ],
  },
  {
    name: 'RAPINAK-P',
    slug: 'rapinak-p-aceclofenac-paracetamol-pain-relief',
    composition: 'Aceclofenac + Paracetamol',
    fullComposition: 'Aceclofenac IP 100mg + Paracetamol IP 325mg',
    category: 'Tablets',
    therapeuticClass: 'NSAID (Non-Steroidal Anti-Inflammatory Drug)',
    packaging: '10x10 Alu Alu',
    mrp: 599,
    imageUrl: '/productswebp/RAPINAK-P.webp',
    imageAlt: 'RAPINAK-P Aceclofenac Paracetamol Pain Relief Tablet',
    visualAidUrl:
      '/visualaidswebp/rapinak-p-aceclofenac-paracetamol-pain-relief-visualaid.webp',
    visualAidAlt: 'RAPINAK-P - Aceclofenac + Paracetamol Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPINAK-P | Aceclofenac + Paracetamol - Pain Relief - ₹599',
    metaDescription:
      'RAPINAK-P combination tablet with aceclofenac and paracetamol for acute and chronic pain relief. MRP ₹599.',
    keywords: ['aceclofenac', 'paracetamol', 'pain relief', 'NSAID', 'fever'],
    seoHeading: 'RAPINAK-P: Aceclofenac + Paracetamol Pain & Fever Relief',

    // Detailed Information
    introduction:
      'RAPINAK-P is a potent analgesic and anti-inflammatory tablet combining NSAID and acetaminophen for effective relief from acute and chronic pain conditions. Aceclofenac provides strong anti-inflammatory and analgesic effects by inhibiting prostaglandin synthesis, while paracetamol offers complementary analgesia and antipyretic action, making this combination ideal for a wide range of pain conditions including musculoskeletal pain, dental pain, headaches, and post-operative discomfort. The dual-action formulation allows for superior symptom control while potentially reducing the need for opioid analgesics in certain cases.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-ACE-PAR-100',
    therapeutic:
      'Relief of pain, inflammation, and fever in musculoskeletal disorders',
    indication: 'Acute pain, fever, headache, post-operative pain',
    activeIngredient: 'Aceclofenac 100mg + Paracetamol 325mg',
    strength: '100mg + 325mg per tablet',
    dosage: 'One tablet twice daily after meals with a glass of water',

    uses: [
      'Acute pain relief',
      'Fever management',
      'Anti-inflammatory action',
      'Migraine and headache',
      'Post-operative pain management',
    ],
    sideEffects: [
      'Gastrointestinal upset',
      'Heartburn',
      'Nausea',
      'Rash (rare)',
      'Liver toxicity (overdose)',
    ],
    contraindications: ['GI ulcers', 'Liver disease', 'NSAID hypersensitivity'],
    safetyAdvice: [
      'Take with meals or milk',
      'Do not exceed 3 tablets daily without medical advice',
      'Avoid in liver disease or hepatic impairment',
      'Not suitable for aspirin-allergic patients',
      'Monitor liver function with long-term use',
      'Inform doctor of kidney problems',
    ],
    precautions: [
      'Take with meals',
      'Do not exceed 3 tablets daily',
      'Monitor liver function',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from light.',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 218,
    medicalCategory: 'NSAIDs',
    authorName: 'Dr. Sonia Verma, Pain Clinic Manager',
    publicationDate: '2024-03-25',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question:
          'What is the role of the Paracetamol (P) component in RAPINAK-P?',
        answer: 'Paracetamol combination for dual effect',
      },
      {
        question:
          'Can RAPINAK-P be used for quick relief from severe headaches?',
        answer: 'Fast-acting for migraine and tension headache',
      },
      {
        question: 'What is the general safety profile of RAPINAK-P?',
        answer: 'Better tolerability than single agents',
      },
      {
        question: 'Can I take RAPINAK-P along with other NSAID medications?',
        answer: 'Do not combine with other NSAIDs',
      },
    ],
  },
  {
    name: 'RAPINAK-SP',
    slug: 'rapinak-sp-aceclofenac-paracetamol-serratiopeptidase',
    composition: 'Aceclofenac + Paracetamol + Serratiopeptidase',
    fullComposition:
      'Aceclofenac IP 100mg + Paracetamol IP 325mg + Serratiopeptidase IP 15mg',
    category: 'Tablets',
    therapeuticClass: 'NSAID (Non-Steroidal Anti-Inflammatory Drug)',
    packaging: '10x10 Alu Alu',
    mrp: 1200,
    imageUrl: '/productswebp/RAPINAK-SP.webp',
    imageAlt:
      'RAPINAK-SP Aceclofenac Paracetamol Serratiopeptidase Anti-inflammatory',
    visualAidUrl:
      '/visualaidswebp/rapinak-sp-aceclofenac-paracetamol-serratiopeptidase-visualaid.webp',
    visualAidAlt:
      'RAPINAK-SP - Aceclofenac + Paracetamol + Serratiopeptidase Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPINAK-SP | Aceclofenac + Paracetamol + Enzyme - ₹1200',
    metaDescription:
      'RAPINAK-SP triple-action tablet with aceclofenac, paracetamol and serratiopeptidase for inflammation and swelling reduction. MRP ₹1200.',
    keywords: [
      'aceclofenac',
      'serratiopeptidase',
      'inflammation',
      'anti-edema',
      'post-operative',
    ],
    seoHeading:
      'RAPINAK-SP: Aceclofenac + Paracetamol + Enzyme Anti-Inflammatory',

    // Detailed Information
    introduction:
      'RAPINAK-SP is a triple-action formula combining NSAID, analgesic, and fibrinolytic enzyme for enhanced anti-inflammatory and pain relief with reduced swelling. Aceclofenac provides potent anti-inflammatory and analgesic effects, paracetamol offers complementary pain relief and fever reduction, while serratiopeptidase promotes the breakdown of inflammatory mediators and reduces edema, making this combination particularly effective for post-operative recovery, trauma-related inflammation, and conditions where swelling contributes to pain. This multi-modal approach allows for superior symptom control while potentially reducing the need for higher doses of NSAIDs or opioids in certain cases.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-ACE-PAR-SER-100',
    therapeutic:
      'Relief of severe pain, inflammation, and edema following trauma or surgery',
    indication: 'Post-operative inflammation, swelling, trauma-related pain',
    activeIngredient:
      'Aceclofenac 100mg + Paracetamol 325mg + Serratiopeptidase 15mg',
    strength: '100mg + 325mg + 15mg per tablet',
    dosage: 'One tablet twice daily after food, as directed by physician',

    uses: [
      'Post-surgical inflammation and pain',
      'Edema and swelling reduction',
      'Trauma-related inflammation',
      'Fibrocystic breast disease',
      'Post-operative recovery support',
    ],
    sideEffects: [
      'Gastrointestinal disturbance',
      'Nausea',
      'Heartburn',
      'Rash',
      'Bleeding tendency (rare)',
    ],
    contraindications: [
      'GI bleeding',
      'Anticoagulation therapy',
      'Liver disease',
    ],
    safetyAdvice: [
      'Take with meals to minimize GI upset',
      'Not recommended with anticoagulants',
      'Avoid in peptic ulcer disease',
      'Monitor for unusual bleeding',
      'Complete course as directed',
      'Inform doctor of liver or kidney disease',
    ],
    precautions: [
      'Take with meals',
      'Monitor for bleeding',
      'Avoid aspirin combination',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from light.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 175,
    medicalCategory: 'NSAIDs',
    authorName: 'Dr. Rajesh Singh, Sports Medicine',
    publicationDate: '2024-04-15',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What does the SP formulation represent in RAPINAK-SP?',
        answer: 'Super Potent formulation for acute pain',
      },
      {
        question:
          'Can RAPINAK-SP be used to manage pain from acute sports injuries?',
        answer: 'Ideal for muscle and ligament injuries',
      },
      {
        question:
          'Does RAPINAK-SP help in reducing localized inflammation and swelling?',
        answer: 'Anti-inflammatory action reduces swelling',
      },
      {
        question:
          'Can this oral medication be combined with a topical gel like RAPINAK-SP?',
        answer: 'Combine with topical gel for faster relief',
      },
    ],
  },
  {
    name: 'RAPINFLAM-FORTE',
    slug: 'rapinflam-forte-trypsin-bromelain-diclofenac',
    composition:
      'Trypsin + Bromelain + Rutoside Trihydrate + Diclofenac Sodium',
    fullComposition:
      'Trypsin BP 48mg + Bromelain BP 90mg + Rutoside Trihydrate BP 100mg + Diclofenac Sodium IP 50mg',
    category: 'Tablets',
    therapeuticClass: 'NSAID (Non-Steroidal Anti-Inflammatory Drug)',
    packaging: '10x10 Alu Alu',
    mrp: 2250,
    imageUrl: '/productswebp/RAPINFLAM-FORTE.webp',
    imageAlt: 'RAPINFLAM-FORTE Enzyme Anti-inflammatory Post-operative Tablet',
    visualAidUrl:
      '/visualaidswebp/rapinflam-forte-trypsin-bromelain-diclofenac-visualaid.webp',
    visualAidAlt:
      'RAPINFLAM-FORTE - Trypsin + Bromelain + Rutoside Trihydrate + Diclofenac Sodium Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPINFLAM-FORTE | Multi-enzyme Anti-inflammatory - ₹2250',
    metaDescription:
      'RAPINFLAM-FORTE combines trypsin, bromelain and diclofenac for post-operative inflammation and swelling reduction. MRP ₹2250.',
    keywords: [
      'enzyme',
      'bromelain',
      'diclofenac',
      'anti-inflammatory',
      'post-operative',
    ],
    seoHeading:
      'RAPINFLAM-FORTE: Multi-Enzyme Anti-Inflammatory for Post-Op Care',

    // Detailed Information
    introduction:
      'RAPINFLAM-FORTE is a multi-enzyme and anti-inflammatory combination tablet for rapid reduction of inflammation, edema, and pain in post-operative and traumatic conditions. Trypsin and bromelain are proteolytic enzymes that help break down inflammatory mediators and reduce swelling, while rutoside trihydrate provides antioxidant support to protect tissues from oxidative damage during inflammation. Diclofenac sodium offers potent NSAID action to further alleviate pain and inflammation, making this formulation particularly effective for conditions like post-surgical recovery, traumatic injuries, and fibrocystic breast disease where both inflammation and swelling contribute to patient discomfort.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-ENZ-DICL-50',
    therapeutic:
      'Enzymatic anti-inflammatory therapy for acute tissue trauma, hematoma, and sports injury',
    indication:
      'Post-operative swelling, trauma, fibrocystic disease, inflammation',
    activeIngredient:
      'Trypsin 48mg + Bromelain 90mg + Rutoside 100mg + Diclofenac 50mg',
    strength: '48mg + 90mg + 100mg + 50mg per tablet',
    dosage:
      'One tablet two to three times daily after meals, as directed by physician',

    uses: [
      'Post-operative inflammation and swelling',
      'Traumatic injuries and edema',
      'Fibrocystic breast disease',
      'Anti-inflammatory and analgesic action',
      'Tissue repair acceleration',
    ],
    sideEffects: [
      'Gastrointestinal upset',
      'Nausea',
      'Heartburn',
      'Headache',
      'Rash (rare)',
    ],
    contraindications: ['Peptic ulcer', 'Anticoagulation', 'NSAID allergy'],
    safetyAdvice: [
      'Take with meals or milk',
      'Do not crush or chew tablets',
      'Not recommended in peptic ulcer disease',
      'Monitor for bleeding tendency',
      'Avoid with anticoagulants',
      'Report persistent stomach pain',
    ],
    precautions: ['Do not crush', 'Take with food', 'Monitor for bleeding'],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from moisture.',
    shelfLife: '24 months',

    avgRating: 4.8,
    reviewCount: 267,
    medicalCategory: 'NSAIDs',
    authorName: 'Dr. Merita Gupta, Rheumatology',
    publicationDate: '2024-01-30',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What does the Forte strength in RAPINFLAM-FORTE represent?',
        answer: 'Maximum strength formulation available',
      },
      {
        question:
          'Is RAPINFLAM-FORTE suitable for long-term chronic arthritis management?',
        answer: 'Excellent for long-term arthritis management',
      },
      {
        question:
          'Can RAPINFLAM-FORTE be safely combined with biological therapies?',
        answer: 'Can be combined with biologic agents',
      },
      {
        question:
          'How frequently should I monitor my health levels while on RAPINFLAM-FORTE?',
        answer: 'Monthly liver and kidney function tests',
      },
    ],
  },
  {
    name: 'RAPINOVA',
    slug: 'rapinova-lycopene-antioxidant-supplement-syrup',
    composition: 'Lycopene + Zinc + Manganese + others',
    fullComposition:
      'Lycopene 5000mcg + Zinc 7.5mg + Manganese 1mg + Multivitamins + Multiminerals per 10ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Nutraceutical',
    packaging: '200ml',
    mrp: 160,
    imageUrl: '/productswebp/RAPINOVA.webp',
    imageAlt: 'RAPINOVA Lycopene Antioxidant Nutritional Supplement Syrup',
    visualAidUrl:
      '/visualaidswebp/rapinova-lycopene-antioxidant-supplement-syrup-visualaid.webp',
    visualAidAlt: 'RAPINOVA - Lycopene + Zinc + Manganese + others Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPINOVA | Lycopene Antioxidant Supplement - ₹160',
    metaDescription:
      'RAPINOVA antioxidant supplement with lycopene and micronutrients for cellular protection and immune system support. MRP ₹160.',
    keywords: [
      'lycopene',
      'antioxidant',
      'immune support',
      'nutritional supplement',
      'prostate health',
    ],
    seoHeading: 'RAPINOVA: Lycopene Antioxidant Nutritional Supplement',

    // Detailed Information
    introduction:
      'RAPINOVA is an antioxidant-rich nutritional supplement combining lycopene with essential micronutrients for cellular protection and immune support. Lycopene is a powerful carotenoid antioxidant that helps neutralize free radicals and reduce oxidative stress, while zinc and manganese play crucial roles in immune function and enzymatic processes. This formulation is designed to support overall health, enhance immune system function, and provide specific benefits for prostate and cardiovascular health, making it an ideal choice for individuals seeking to improve their nutritional status and protect against chronic diseases associated with oxidative damage.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-LYC-5000',
    therapeutic:
      'Nutritional antioxidant tonic for cellular protection, stamina, and cardiovascular health',
    indication: 'Antioxidant support, immune enhancement, cellular protection',
    activeIngredient: 'Lycopene 5000mcg + Zinc 7.5mg + Manganese 1mg',
    strength: 'Multiple nutrients per 10ml',
    dosage:
      '10-15 ml once or twice daily after meals, or as directed by physician',

    uses: [
      'Antioxidant and cellular protection',
      'Immune system enhancement',
      'Prostate and cardiovascular health support',
      'Nutritional supplementation',
      'Recovery from illness or malnutrition',
    ],
    sideEffects: [
      'Gastrointestinal upset (rare)',
      'Mild diarrhea',
      'Nausea (rare)',
      'Headache (rare)',
      'Allergic reactions to ingredients (rare)',
    ],
    contraindications: ['Severe liver disease'],
    safetyAdvice: [
      'Shake well before use',
      'Measure dose with provided cup',
      'Not suitable for severe liver disease',
      'May interact with certain medications',
      'Consult doctor before use in pregnancy',
      'Store away from direct sunlight',
    ],
    precautions: [
      'Shake well before use',
      'Measure with cup',
      'Avoid direct sunlight',
    ],

    storageConditions:
      'Store away from direct sunlight. Keep bottle tightly closed.',
    shelfLife: '18 months',

    avgRating: 4.4,
    reviewCount: 145,
    medicalCategory: 'Nutraceuticals',
    authorName: 'Dr. Vikram Chopra, Cardiologist',
    publicationDate: '2024-02-10',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does RAPINOVA help with Heart condition treatment?',
        answer: 'Supports cardiovascular health and function',
      },
      {
        question: 'Does taking RAPINOVA cause changes in my blood pressure?',
        answer: 'Helps maintain normal BP range',
      },
      {
        question: 'Are there any known drug interactions when taking RAPINOVA?',
        answer: 'Inform doctor of all cardiac medications',
      },
      {
        question: 'How does RAPINOVA help with Consistency important?',
        answer: 'Take regularly for sustained benefit',
      },
    ],
  },
  {
    name: 'RAPIPOD-200',
    slug: 'rapipod-200-cefpodoxime-cephalosporin-antibiotic',
    composition: 'Cefpodoxime Proxetil 200mg',
    fullComposition: 'Cefpodoxime Proxetil IP 200mg',
    category: 'Tablets',
    therapeuticClass: 'Antibiotic',
    packaging: '10x10 Alu Alu',
    mrp: 2050,
    imageUrl: '/productswebp/RAPIPOD-200.webp',
    imageAlt: 'RAPIPOD-200 Cefpodoxime Antibiotic Tablet Cephalosporin',
    visualAidUrl:
      '/visualaidswebp/rapipod-200-cefpodoxime-cephalosporin-antibiotic-visualaid.webp',
    visualAidAlt: 'RAPIPOD-200 - Cefpodoxime Proxetil 200mg Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPIPOD-200 | Cefpodoxime 200mg Antibiotic - ₹2050',
    metaDescription:
      'RAPIPOD-200 cefpodoxime third-generation cephalosporin for respiratory and urinary tract infections. MRP ₹2050.',
    keywords: [
      'cefpodoxime',
      'antibiotic',
      'cephalosporin',
      'respiratory infection',
      'urinary tract',
    ],
    seoHeading: 'RAPIPOD-200: Cefpodoxime 200mg Broad-Spectrum Antibiotic',

    // Detailed Information
    introduction:
      'RAPIPOD-200 is a third-generation cephalosporin oral antibiotic with broad-spectrum activity for treating moderate to severe respiratory and urinary tract infections.  Cefpodoxime works by inhibiting bacterial cell wall synthesis, making it effective against a wide range of gram-positive and gram-negative pathogens including Streptococcus pneumoniae, Haemophilus influenzae, Escherichia coli, and Klebsiella species. This makes RAPIPOD-200 an ideal choice for conditions such as community-acquired pneumonia, bronchitis, cystitis, and skin infections, particularly in patients who may have resistance to other antibiotics or require a well-tolerated oral option for outpatient therapy.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-CEF-POD-200',
    therapeutic:
      'Treatment of upper and lower respiratory tract, skin, and urinary tract bacterial infections',
    indication:
      'Respiratory infections, urinary tract infections, skin infections',
    activeIngredient: 'Cefpodoxime 200mg',
    strength: '200mg per tablet',
    dosage:
      'One tablet (200mg) twice daily with meals for 5-14 days as prescribed',

    uses: [
      'Respiratory tract infections',
      'Urinary tract infections',
      'Skin and soft tissue infections',
      'Otitis media',
      'Infectious diarrhea',
    ],
    sideEffects: [
      'Diarrhea (common)',
      'Nausea and vomiting',
      'Abdominal pain',
      'Headache',
      'Allergic reactions (rare)',
    ],
    contraindications: ['Penicillin allergy', 'Severe renal impairment'],
    safetyAdvice: [
      'Take with or without food',
      'Complete the full course of antibiotics',
      'Inform doctor of penicillin allergy',
      'May cause diarrhea - consult if severe',
      'Not suitable for patients with cephalosporin allergy',
      'Store at room temperature',
    ],
    precautions: [
      'Complete full course',
      'Take with or without food',
      'Monitor for allergy',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from moisture.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 191,
    medicalCategory: 'Antibiotics',
    authorName: 'Dr. Anita Nair, Infectious Disease Specialist',
    publicationDate: '2024-03-30',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is RAPIPOD-200 used for?',
        answer:
          'RAPIPOD-200 is an antibiotic used to treat bacterial infections of the lungs (pneumonia), throat (pharyngitis/tonsillitis), skin, and urinary tract.',
      },
      {
        question: 'Is RAPIPOD-200 effective against viral infections?',
        answer:
          'No, RAPIPOD-200 is an antibacterial agent and is not effective against viral infections like the common cold or flu.',
      },
      {
        question: 'What should I do if I miss a dose of RAPIPOD-200?',
        answer:
          'Take the missed dose as soon as you remember, unless it is close to your next dose. Do not double the dose to catch up.',
      },
      {
        question: 'Can patients with penicillin allergy take RAPIPOD-200?',
        answer:
          'Use with caution. There is a small risk of cross-sensitivity between penicillin and cephalosporin antibiotics. Consult your doctor first.',
      },
    ],
  },
  {
    name: 'RAPISART-40',
    slug: 'rapisart-40-telmisartan-antihypertensive-arb',
    composition: 'Telmisartan',
    fullComposition: 'Telmisartan IP 40mg',
    category: 'Tablets',
    therapeuticClass: 'Antihypertensive',
    packaging: '10x10 Alu Alu',
    mrp: 991.8,
    imageUrl: '/productswebp/RAPISART-40.webp',
    imageAlt: 'RAPISART-40 Telmisartan Antihypertensive ARB Tablet',
    visualAidUrl:
      '/visualaidswebp/rapisart-40-telmisartan-antihypertensive-arb-visualaid.webp',
    visualAidAlt: 'RAPISART-40 - Telmisartan Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPISART-40 | Telmisartan 40mg ARB - Blood Pressure Control',
    metaDescription:
      'RAPISART-40 telmisartan 40mg ARB for sustained hypertension management and cardiovascular protection. MRP ₹991.8.',
    keywords: [
      'telmisartan',
      'ARB',
      'hypertension',
      'blood pressure',
      'antihypertensive',
    ],
    seoHeading: 'RAPISART-40: Telmisartan 40mg for Hypertension Management',

    // Detailed Information
    introduction:
      'RAPISART-40 is an angiotensin II receptor blocker providing sustained blood pressure control with good tolerability for long-term hypertension management. Telmisartan works by blocking the effects of angiotensin II, leading to vasodilation and reduced blood pressure, while also offering cardiovascular and renal protective benefits. This makes RAPISART-40 an ideal choice for patients with hypertension, particularly those with additional cardiovascular risk factors or chronic kidney disease, as it can help reduce the risk of heart attack, stroke, and progression of renal impairment while maintaining a favorable side effect profile.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-TEL-40',
    therapeutic:
      'Management of essential hypertension and reduction of cardiovascular risk',
    indication: 'Hypertension, cardiovascular risk reduction, heart failure',
    activeIngredient: 'Telmisartan 40mg',
    strength: '40mg per tablet',
    dosage:
      'One tablet (40mg) once daily, with or without food, as directed by physician',

    uses: [
      'Hypertension management',
      'Cardiovascular risk reduction',
      'Prevention of stroke and MI',
      'Renal protection in diabetic patients',
      'Chronic heart failure management',
    ],
    sideEffects: [
      'Dizziness',
      'Fatigue',
      'Headache',
      'Hyperkalemia (elevated potassium)',
      'Hypotension (rare)',
    ],
    contraindications: [
      'Pregnancy',
      'Hyperkalemia',
      'Bilateral renal artery stenosis',
    ],
    safetyAdvice: [
      'Take regularly as prescribed',
      'May take 4 weeks for full effect',
      'Monitor blood pressure regularly',
      'Avoid potassium supplements without advice',
      'Rise slowly from sitting/lying position',
      'Report persistent dizziness',
    ],
    precautions: [
      'Monitor BP regularly',
      'Check potassium levels',
      'Rise slowly from sitting',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from moisture.',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 225,
    medicalCategory: 'Cardiovascular',
    authorName: 'Dr. Suresh Joshi, Cardiologist',
    publicationDate: '2024-04-22',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does RAPISART-40 help with 40mg dosage?',
        answer: 'Standard starting dose for hypertension',
      },
      {
        question: 'How does RAPISART-40 work to relieve my symptoms?',
        answer: 'ARB that relaxes blood vessels',
      },
      {
        question:
          'How frequently should I monitor my health levels while on RAPISART-40?',
        answer: 'Periodic BP checks and kidney function tests',
      },
      {
        question:
          'Why is strict daily adherence critical when taking RAPISART-40?',
        answer: 'Critical for BP control consistency',
      },
    ],
  },
  {
    name: 'RAPISART-AM',
    slug: 'rapisart-am-telmisartan-amlodipine-dual-therapy',
    composition: 'Telmisartan + Amlodipine',
    fullComposition: 'Telmisartan IP 40mg + Amlodipine Besylate IP 5mg',
    category: 'Tablets',
    therapeuticClass: 'Antihypertensive',
    packaging: '10x10 Alu Alu',
    mrp: 1500,
    imageUrl: '/productswebp/RAPISART-AM.webp',
    imageAlt:
      'RAPISART-AM Telmisartan Amlodipine Dual Therapy Antihypertensive',
    visualAidUrl:
      '/visualaidswebp/rapisart-am-telmisartan-amlodipine-dual-therapy-visualaid.webp',
    visualAidAlt: 'RAPISART-AM - Telmisartan + Amlodipine Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPISART-AM | Telmisartan + Amlodipine - ₹1500',
    metaDescription:
      'RAPISART-AM dual-therapy antihypertensive with telmisartan and amlodipine for resistant hypertension control. MRP ₹1500.',
    keywords: [
      'telmisartan',
      'amlodipine',
      'dual therapy',
      'hypertension',
      'resistant hypertension',
    ],
    seoHeading:
      'RAPISART-AM: Telmisartan + Amlodipine for Resistant Hypertension',

    // Detailed Information
    introduction:
      'RAPISART-AM is a dual-action antihypertensive combining an ARB with a calcium channel blocker for enhanced blood pressure control in resistant hypertension. Telmisartan provides vasodilation and cardiovascular protection by blocking angiotensin II receptors, while amlodipine relaxes vascular smooth muscle to further reduce blood pressure. This combination is particularly effective for patients who do not achieve target blood pressure with monotherapy, offering improved efficacy while maintaining a favorable safety profile. RAPISART-AM is ideal for managing moderate to severe hypertension, reducing the risk of cardiovascular events, and improving patient adherence with once-daily dosing.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-TEL-AMD-5',
    therapeutic:
      'Dual therapy for stage 2 hypertension and uncontrolled essential hypertension',
    indication:
      'Resistant hypertension, moderate to severe blood pressure elevation',
    activeIngredient: 'Telmisartan 40mg + Amlodipine 5mg',
    strength: '40mg + 5mg per tablet',
    dosage:
      'One tablet once daily at the same time each day, with or without food',

    uses: [
      'Resistant or moderate hypertension',
      'Angina pectoris relief',
      'Cardiovascular protection',
      'Post-MI management',
      'Chronic kidney disease with hypertension',
    ],
    sideEffects: [
      'Ankle edema (common)',
      'Headache',
      'Fatigue',
      'Palpitations (rare)',
      'Flushing',
    ],
    contraindications: ['Pregnancy', 'Cardiogenic shock', 'Hypersensitivity'],
    safetyAdvice: [
      'Take at same time daily',
      'Monitor blood pressure regularly',
      'Avoid grapefruit juice',
      'Rise slowly to prevent dizziness',
      'Report persistent ankle swelling',
      'Inform doctor of liver disease',
    ],
    precautions: [
      'Avoid grapefruit juice',
      'Monitor ankle edema',
      'Check BP regularly',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from light.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 208,
    medicalCategory: 'Cardiovascular',
    authorName: 'Dr. Naveen Rao, Hypertension Specialist',
    publicationDate: '2024-05-05',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does RAPISART-AM help with AM combination?',
        answer: 'Combination therapy in single tablet',
      },
      {
        question:
          'How does the combination tablet format of RAPISART-AM support better compliance?',
        answer: 'Single tablet simplifies once-daily dosing',
      },
      {
        question: 'What are the individual active components of RAPISART-AM?',
        answer: 'ARB plus thiazide diuretic',
      },
      {
        question:
          'What precautions should I take when starting treatment with RAPISART-AM?',
        answer: 'Often used for initial BP management',
      },
    ],
  },
  {
    name: 'RAPISART-H',
    slug: 'rapisart-h-telmisartan-hydrochlorothiazide-diuretic',
    composition: 'Telmisartan + Hydrochlorothiazide',
    fullComposition: 'Telmisartan IP 40mg + Hydrochlorothiazide IP 12.5mg',
    category: 'Tablets',
    therapeuticClass: 'Antihypertensive',
    packaging: '10x10 Alu Alu',
    mrp: 1300,
    imageUrl: '/productswebp/RAPISART-H.webp',
    imageAlt:
      'RAPISART-H Telmisartan Hydrochlorothiazide Diuretic Antihypertensive',
    visualAidUrl:
      '/visualaidswebp/rapisart-h-telmisartan-hydrochlorothiazide-diuretic-visualaid.webp',
    visualAidAlt: 'RAPISART-H - Telmisartan + Hydrochlorothiazide Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPISART-H | Telmisartan + HCTZ Diuretic - ₹1300',
    metaDescription:
      'RAPISART-H combines telmisartan with hydrochlorothiazide for effective hypertension and fluid retention management. MRP ₹1300.',
    keywords: [
      'telmisartan',
      'hydrochlorothiazide',
      'diuretic',
      'hypertension',
      'HCTZ',
    ],
    seoHeading:
      'RAPISART-H: Telmisartan + Hydrochlorothiazide for Hypertension',

    // Detailed Information
    introduction:
      'RAPISART-H combines an ARB with a thiazide diuretic for effective blood pressure reduction in hypertensive patients with fluid retention tendencies. Telmisartan provides vasodilation and cardiovascular protection by blocking angiotensin II receptors, while hydrochlorothiazide promotes diuresis to reduce blood volume and lower blood pressure. This combination is particularly beneficial for patients with hypertension who also have edema or are at risk of fluid overload, such as those with heart failure or chronic kidney disease. RAPISART-H offers improved efficacy in blood pressure control while addressing the underlying fluid retention, making it an ideal choice for comprehensive hypertension management.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-TEL-HCTZ-12',
    therapeutic:
      'Combination therapy for uncontrolled hypertension requiring diuretic support',
    indication: 'Hypertension with fluid retention, edema management',
    activeIngredient: 'Telmisartan 40mg + HCTZ 12.5mg',
    strength: '40mg + 12.5mg per tablet',
    dosage:
      'One tablet once daily in the morning with water, as directed by physician',

    uses: [
      'Hypertension management',
      'Edema and fluid retention reduction',
      'Cardiovascular risk reduction',
      'Diabetic hypertensive patients',
      'Metabolic syndrome management',
    ],
    sideEffects: [
      'Dizziness',
      'Electrolyte imbalance',
      'Hyperuricemia',
      'Fatigue',
      'Headache',
    ],
    contraindications: ['Pregnancy', 'Severe renal disease', 'Anuria'],
    safetyAdvice: [
      'Take with or without food',
      'Regular electrolyte monitoring advised',
      'Monitor blood sugar in diabetics',
      'Avoid NSAIDs if possible',
      'Rise slowly to prevent dizziness',
      'Report muscle weakness or cramps',
    ],
    precautions: [
      'Monitor electrolytes',
      'Check blood sugar',
      'Monitor uric acid',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from moisture.',
    shelfLife: '24 months',

    avgRating: 4.8,
    reviewCount: 242,
    medicalCategory: 'Cardiovascular',
    authorName: 'Dr. Priya Desai, Cardiometabolic Specialist',
    publicationDate: '2024-03-08',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question:
          'What is the role of the Hydrochlorothiazide (H) component in RAPISART-H?',
        answer: 'Hydrochlorothiazide diuretic addition',
      },
      {
        question:
          'When is triple therapy with RAPISART-H recommended over single agents?',
        answer: 'Often third component in BP management',
      },
      {
        question:
          'Does taking RAPISART-H increase the risk of low potassium (hypokalemia)?',
        answer: 'Monitor electrolytes regularly',
      },
      {
        question:
          'Are there any specific blood sugar precautions for diabetic patients taking RAPISART-H?',
        answer: 'Needs careful monitoring of glucose',
      },
    ],
  },
  {
    name: 'RAPISULAN-D',
    slug: 'rapisulan-d-tamsulosin-dutasteride-bph',
    composition: 'Tamsulosin (ER) + Dutasteride',
    fullComposition:
      'Tamsulosin Hydrochloride IP 0.4mg (Extended Release) + Dutasteride IP 0.5mg',
    category: 'Tablets',
    therapeuticClass: 'Urology',
    packaging: '10x10 Alu Alu',
    mrp: 1850,
    imageUrl: '/productswebp/RAPISULAN-D.webp',
    imageAlt: 'RAPISULAN-D Tamsulosin Dutasteride BPH Prostate Tablet',
    visualAidUrl:
      '/visualaidswebp/rapisulan-d-tamsulosin-dutasteride-bph-visualaid.webp',
    visualAidAlt: 'RAPISULAN-D - Tamsulosin (ER) + Dutasteride Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPISULAN-D | Tamsulosin + Dutasteride BPH - ₹1850',
    metaDescription:
      'RAPISULAN-D dual-action BPH treatment combining tamsulosin alpha blocker with dutasteride 5-alpha reductase inhibitor. MRP ₹1850.',
    keywords: [
      'tamsulosin',
      'dutasteride',
      'BPH',
      'prostate',
      'urinary symptoms',
    ],
    seoHeading: 'RAPISULAN-D: Tamsulosin + Dutasteride for BPH Management',

    // Detailed Information
    introduction:
      'RAPISULAN-D is a combination therapy for benign prostatic hyperplasia combining an alpha blocker with a 5-alpha reductase inhibitor for dual action relief. Tamsulosin provides rapid symptom relief by relaxing the smooth muscles of the prostate and bladder neck, improving urine flow and reducing urinary hesitancy and urgency. Dutasteride works by inhibiting the conversion of testosterone to dihydrotestosterone (DHT), leading to a reduction in prostate size over time and addressing the underlying cause of BPH. This combination is particularly effective for patients with moderate to severe symptoms or those at risk of disease progression, offering both symptomatic relief and long-term benefits in prostate health.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-TAM-DUT-05',
    therapeutic:
      'Treatment of benign prostatic hyperplasia (BPH) and urinary flow improvement',
    indication: 'Benign prostatic hyperplasia, urinary hesitancy, urgency',
    activeIngredient: 'Tamsulosin 0.4mg ER + Dutasteride 0.5mg',
    strength: '0.4mg + 0.5mg per tablet',
    dosage:
      'One tablet once daily approximately 30 minutes after the same meal each day',

    uses: [
      'Benign prostatic hyperplasia symptoms',
      'Urinary hesitancy and urgency relief',
      'Prostate size reduction',
      'Acute urinary retention prevention',
      'Pressure symptoms improvement',
    ],
    sideEffects: [
      'Sexual dysfunction',
      'Dizziness',
      'Retrograde ejaculation',
      'Breast tenderness (rare)',
      'Orthostatic hypotension',
    ],
    contraindications: ['Women', 'Children', 'Severe liver disease'],
    safetyAdvice: [
      'Take at same time daily',
      'Do not open or chew capsule',
      'May take 6 months for full benefit',
      'Monitor for orthostatic hypotension',
      'Report erectile dysfunction if problematic',
      'Pregnancy exposure requires medical attention',
    ],
    precautions: [
      'Do not chew/open capsule',
      'Monitor PSA levels',
      'Effects take months',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from light.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 179,
    medicalCategory: 'Urology',
    authorName: 'Dr. Harish Kumar, Urologist',
    publicationDate: '2024-02-14',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is RAPISULAN-D used for?',
        answer:
          'RAPISULAN-D is used to treat Benign Prostatic Hyperplasia (BPH) or enlarged prostate in men, improving urine flow and reducing hesitancy.',
      },
      {
        question: 'How does RAPISULAN-D help with How does RAPISULAN-D work?',
        answer:
          'It combines Tamsulosin (which relaxes the bladder neck and prostate muscles to ease urination) and Dutasteride (which shrinks the prostate gland over time by blocking hormone conversion).',
      },
      {
        question: 'How long does it take for RAPISULAN-D to show results?',
        answer:
          'Tamsulosin starts working within days to improve urine flow, but Dutasteride may take 3 to 6 months to significantly shrink the prostate and show full clinical benefits.',
      },
      {
        question: 'Can women or children take RAPISULAN-D?',
        answer:
          'No, RAPISULAN-D is strictly for men. Pregnant women should not even handle the capsules as Dutasteride can be absorbed through the skin and cause birth defects in male fetuses.',
      },
    ],
  },
  {
    name: 'RAPMOX-CV',
    slug: 'rapmox-cv-amoxicillin-clavulanic-probiotics',
    composition: 'Amoxycillin + Clavulanic Acid + Lactic Acid Bacillus',
    fullComposition:
      'Amoxycillin Trihydrate IP 500mg + Potassium Clavulanate IP 125mg + Lactic Acid Bacillus 60 million spores',
    category: 'Tablets',
    therapeuticClass: 'Antibiotic',
    packaging: '10x10 Blister',
    mrp: 2500,
    imageUrl: '/productswebp/RAPMOX-CV.webp',
    imageAlt: 'RAPMOX-CV Amoxicillin Clavulanic Acid Probiotics Antibiotic',
    visualAidUrl:
      '/visualaidswebp/rapmox-cv-amoxicillin-clavulanic-probiotics-visualaid.webp',
    visualAidAlt:
      'RAPMOX-CV - Amoxycillin + Clavulanic Acid + Lactic Acid Bacillus Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPMOX-CV | Amoxicillin + Clavulanic + Probiotics - ₹2500',
    metaDescription:
      'RAPMOX-CV antibiotic with amoxicillin, clavulanic acid and probiotics for resistant infections while protecting gut health. MRP ₹2500.',
    keywords: [
      'amoxicillin',
      'clavulanic acid',
      'beta-lactamase inhibitor',
      'probiotics',
      'antibiotic',
    ],
    seoHeading:
      'RAPMOX-CV: Amoxicillin + Clavulanic + Probiotics for Resistant Infections',

    // Detailed Information
    introduction:
      'RAPMOX-CV is a potent combination antibiotic with beta-lactamase inhibitor and probiotics for treating resistant infections while maintaining gut flora. Amoxicillin provides broad-spectrum antibacterial activity, while clavulanic acid inhibits beta-lactamase enzymes produced by resistant bacteria, restoring amoxicillin’s efficacy against pathogens like Staphylococcus aureus and Haemophilus influenzae. The addition of lactic acid bacillus probiotics helps prevent antibiotic-associated diarrhea and maintains a healthy balance of gut microbiota during treatment. This makes RAPMOX-CV an ideal choice for patients with infections that may be resistant to standard antibiotics, while also addressing the common side effect of gastrointestinal disturbance associated with antibiotic therapy.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-AMX-CLV-500',
    therapeutic:
      'Broad-spectrum antibiotic therapy for resistant bacterial infections with probiotic protection',
    indication:
      'Resistant bacterial infections, respiratory, UTI, skin infections',
    activeIngredient: 'Amoxicillin 500mg + Clavulanic 125mg + Lab 60M spores',
    strength: '500mg + 125mg + 60M spores per tablet',
    dosage:
      'One tablet twice daily with meals for 5-7 days as directed by physician',

    uses: [
      'Resistant bacterial infections',
      'Respiratory tract infections with beta-lactamase producers',
      'Urinary tract infections (complicated)',
      'Skin and soft tissue infections',
      'Prevention of antibiotic-associated diarrhea',
    ],
    sideEffects: [
      'Diarrhea',
      'Nausea',
      'Vomiting',
      'Allergic reactions',
      'Abdominal pain',
    ],
    contraindications: ['Penicillin allergy', 'Mononucleosis'],
    safetyAdvice: [
      'Take with or without food',
      'Complete full course of antibiotics',
      'Inform doctor of penicillin allergy',
      'Probiotics help maintain healthy gut bacteria',
      'May reduce oral contraceptive effectiveness',
      'Report severe diarrhea',
    ],
    precautions: [
      'Take with or without food',
      'Complete full course',
      'May reduce oral contraceptive',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Keep in dry place.',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 231,
    medicalCategory: 'Antibiotics',
    authorName: 'Dr. Sanjay Mehta, Infectious Disease',
    publicationDate: '2024-04-18',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does RAPMOX-CV help with CV component?',
        answer: 'Clavulanic acid beta-lactamase inhibitor',
      },
      {
        question: 'How does RAPMOX-CV help with Resistant bacteria?',
        answer: 'Overcomes amoxicillin resistance',
      },
      {
        question: 'How does RAPMOX-CV help with Broad coverage?',
        answer: 'Covers resistant gram-positive and negative',
      },
      {
        question: 'How does RAPMOX-CV help with Food effect?',
        answer: 'Take with food to minimize nausea',
      },
    ],
  },
  {
    name: 'RAPVERT 16',
    slug: 'rapvert-16-betahistine-vertigo-meniere',
    composition: 'Betahistine',
    fullComposition: 'Betahistine Dihydrochloride IP 16mg',
    category: 'Tablets',
    therapeuticClass: 'Vertigo',
    packaging: '10x10 Alu Alu',
    mrp: 1050,
    imageUrl: '/productswebp/RAPVERT-16.webp',
    imageAlt: 'RAPVERT 16 Betahistine Vertigo Meniere Tablet',
    visualAidUrl:
      '/visualaidswebp/rapvert-16-betahistine-vertigo-meniere-visualaid.webp',
    visualAidAlt: 'RAPVERT 16 - Betahistine Visual Aid',

    // SEO Optimization
    metaTitle: 'RAPVERT 16 | Betahistine 16mg Vertigo - Meniere Treatment',
    metaDescription:
      'RAPVERT 16 betahistine for vertigo and Meniere disease treatment. Inner ear blood flow improvement. MRP ₹1050.',
    keywords: [
      'betahistine',
      'vertigo',
      'meniere disease',
      'dizziness',
      'inner ear',
    ],
    seoHeading: "RAPVERT 16: Betahistine for Vertigo & Meniere's Disease",

    // Detailed Information
    introduction:
      "RAPVERT 16 is a vestibular disorder treatment that improves inner ear blood flow and reduces vertigo symptoms associated with Meniere's disease. Betahistine works by dilating blood vessels in the inner ear, improving microcirculation and reducing the pressure that causes vertigo and tinnitus. This makes RAPVERT 16 an effective option for patients suffering from vertigo, dizziness, and other symptoms of Meniere's disease, providing relief and improving quality of life. It is particularly beneficial for those who have not responded well to other treatments or are looking for a well-tolerated option to manage their vestibular symptoms.",

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-BET-16',
    therapeutic:
      'Treatment of Ménière’s disease, vertigo, tinnitus, and inner ear dizziness',
    indication: 'Vertigo, dizziness, Meniere disease, inner ear disorder',
    activeIngredient: 'Betahistine 16mg',
    strength: '16mg per tablet',
    dosage: 'One tablet (16mg) two to three times daily after meals',

    uses: [
      'Vertigo and dizziness relief',
      "Meniere's disease management",
      'Inner ear disorder treatment',
      'Hearing loss associated with vertigo',
      'Tinnitus improvement',
    ],
    sideEffects: [
      'Gastrointestinal upset',
      'Headache',
      'Nausea',
      'Heartburn',
      'Rash (rare)',
    ],
    contraindications: ['Pheochromocytoma', 'Hypersensitivity'],
    safetyAdvice: [
      'Take with meals to prevent GI upset',
      'Results may take several weeks',
      'Not suitable for patients with pheochromocytoma',
      'Avoid before or shortly after meals',
      'May cause drowsiness - avoid driving if affected',
      'Inform doctor of other medications',
    ],
    precautions: [
      'Take with meals',
      'Results take weeks',
      'Avoid driving if drowsy',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from moisture.',
    shelfLife: '24 months',

    avgRating: 4.4,
    reviewCount: 163,
    medicalCategory: 'Vertigo',
    authorName: 'Dr. Arun Sinha, ENT Specialist',
    publicationDate: '2024-01-25',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does RAPVERT 16 help with Vertigo treatment?',
        answer: 'Effective for dizziness and vertigo',
      },
      {
        question:
          'Under what conditions is the 16mg strength of RAPVERT 16 prescribed?',
        answer: 'Standard dose for acute vertigo',
      },
      {
        question: 'How does RAPVERT 16 help with Nausea relief?',
        answer: 'Also relieves associated nausea',
      },
      {
        question:
          'Are there any restrictions on driving while taking RAPVERT 16?',
        answer: 'May cause drowsiness, avoid driving initially',
      },
    ],
  },
  {
    name: 'SITARAP-D',
    slug: 'sitarap-d-dapagliflozin-sitagliptin-diabetes',
    composition: 'Dapagliflozin + Sitagliptin',
    fullComposition:
      'Dapagliflozin IP 10mg + Sitagliptin Phosphate Monohydrate IP 100mg',
    category: 'Tablets',
    therapeuticClass: 'Antidiabetic',
    packaging: '10x10 Alu Alu',
    mrp: 2050,
    imageUrl: '/productswebp/SITARAP-D.webp',
    imageAlt: 'SITARAP-D Dapagliflozin Sitagliptin Diabetes Tablet',
    visualAidUrl:
      '/visualaidswebp/sitarap-d-dapagliflozin-sitagliptin-diabetes-visualaid.webp',
    visualAidAlt: 'SITARAP-D - Dapagliflozin + Sitagliptin Visual Aid',

    // SEO Optimization
    metaTitle: 'SITARAP-D | Dapagliflozin + Sitagliptin - ₹2050',
    metaDescription:
      'SITARAP-D dual-action diabetes tablet with SGLT2 and DPP-4 inhibitors for comprehensive blood sugar control. MRP ₹2050.',
    keywords: [
      'dapagliflozin',
      'sitagliptin',
      'type 2 diabetes',
      'SGLT2 inhibitor',
      'DPP-4',
    ],
    seoHeading: 'SITARAP-D: Dapagliflozin + Sitagliptin for Diabetes Control',

    // Detailed Information
    introduction:
      'SITARAP-D is a combination diabetes medication with SGLT2 inhibitor and DPP-4 inhibitor for comprehensive blood sugar control with cardiovascular benefits. Dapagliflozin promotes glucose excretion through the urine, while sitagliptin enhances insulin secretion and suppresses glucagon release. This dual mechanism provides effective glycemic control, weight management, and cardiovascular protection, making SITARAP-D an ideal choice for patients with type 2 diabetes who require additional blood sugar control or have cardiovascular risk factors.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-DAP-SIT-100',
    therapeutic:
      'Comprehensive dual-action SGLT2/DPP4 glycemic and cardio-renal management in type 2 diabetes',
    indication:
      'Type 2 diabetes, blood glucose control, cardiovascular protection',
    activeIngredient: 'Dapagliflozin 10mg + Sitagliptin 100mg',
    strength: '10mg + 100mg per tablet',
    dosage: 'One tablet once daily in the morning, with or without food',

    uses: [
      'Type 2 diabetes management',
      'Blood glucose control',
      'Cardiovascular protection',
      'Weight management in diabetics',
      'Combination therapy for improved glycemic control',
    ],
    sideEffects: [
      'Genital infections',
      'Urinary frequency',
      'Headache',
      'Hypoglycemia (when with other agents)',
      'Pancreatitis (rare)',
    ],
    contraindications: [
      'Type 1 diabetes',
      'DKA history',
      'Severe renal disease',
    ],
    safetyAdvice: [
      'Take regularly as prescribed',
      'Monitor blood glucose regularly',
      'Maintain good genital hygiene',
      'Report signs of urinary tract infections',
      'Adequate hydration important',
      'Regular medical follow-ups required',
    ],
    precautions: [
      'Monitor blood glucose',
      'Maintain genital hygiene',
      'Adequate hydration',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from moisture.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 196,
    medicalCategory: 'Antidiabetic',
    authorName: 'Dr. Uma Sharma, Diabetes Specialist',
    publicationDate: '2024-03-12',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does SITARAP-D help with Sitagliptin role?',
        answer: 'DPP-4 inhibitor for Type 2 diabetes',
      },
      {
        question: 'How does SITARAP-D help with D combination?',
        answer: 'Often combined with other agents',
      },
      {
        question:
          'Does taking SITARAP-D increase my risk of hypoglycemia (low blood sugar)?',
        answer: 'Lower risk compared to insulin',
      },
      {
        question:
          'What is the recommended daily dosing schedule for SITARAP-D?',
        answer: 'Usually once or twice daily',
      },
    ],
  },
  {
    name: 'SITARAP-M500',
    slug: 'sitarap-m500-sitagliptin-metformin-diabetes',
    composition: 'Sitagliptin + Metformin (SR)',
    fullComposition:
      'Sitagliptin Phosphate Monohydrate IP 50mg + Metformin Hydrochloride IP 500mg (Sustained Release)',
    category: 'Tablets',
    therapeuticClass: 'Antidiabetic',
    packaging: '10x10 Alu Alu',
    mrp: 2400,
    imageUrl: '/productswebp/SITARAP-M500.webp',
    imageAlt: 'SITARAP-M500 Sitagliptin Metformin SR Diabetes Tablet',
    visualAidUrl:
      '/visualaidswebp/sitarap-m500-sitagliptin-metformin-diabetes-visualaid.webp',
    visualAidAlt: 'SITARAP-M500 - Sitagliptin + Metformin (SR) Visual Aid',

    // SEO Optimization
    metaTitle: 'SITARAP-M500 | Sitagliptin + Metformin SR - ₹2400',
    metaDescription:
      'SITARAP-M500 DPP-4 inhibitor and biguanide combination for effective type 2 diabetes management. MRP ₹2400.',
    keywords: [
      'sitagliptin',
      'metformin',
      'type 2 diabetes',
      'DPP-4',
      'blood glucose',
    ],
    seoHeading: 'SITARAP-M500: Sitagliptin + Metformin for Diabetes Management',

    // Detailed Information
    introduction:
      'SITARAP-M500 is a DPP-4 inhibitor and biguanide combination for effective type 2 diabetes management with good tolerability. Sitagliptin enhances insulin secretion and suppresses glucagon release, while metformin improves insulin sensitivity and reduces hepatic glucose production. This combination provides comprehensive glycemic control, weight neutrality, and potential beta cell function improvement, making SITARAP-M500 an ideal choice for patients with type 2 diabetes who require additional blood sugar control or have contraindications to other agents.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-SIT-MET-500',
    therapeutic:
      'Dual therapy glycemic control for adult patients with type 2 diabetes mellitus',
    indication:
      'Type 2 diabetes, blood glucose optimization, combination therapy',
    activeIngredient: 'Sitagliptin 50mg + Metformin 500mg SR',
    strength: '50mg + 500mg SR per tablet',
    dosage: 'One tablet twice daily with meals, as prescribed by physician',

    uses: [
      'Type 2 diabetes management',
      'Blood glucose optimization',
      'Combination therapy initiation',
      'Weight neutral diabetes control',
      'Improved beta cell function',
    ],
    sideEffects: [
      'Headache',
      'Upper respiratory infections',
      'Hypoglycemia (rare, with other agents)',
      'Gastrointestinal upset',
      'Pancreatitis (very rare)',
    ],
    contraindications: [
      'Type 1 diabetes',
      'Severe renal impairment',
      'Acute infections',
    ],
    safetyAdvice: [
      'Take with meals',
      'Monitor blood glucose regularly',
      'Do not crush extended-release tablet',
      'Avoid alcohol consumption',
      'Report persistent headaches',
      'Regular kidney function tests recommended',
    ],
    precautions: [
      'Take with meals',
      'Do not crush SR tablet',
      'Monitor kidney function',
    ],

    storageConditions:
      'Store at temperature not exceeding 25°C. Protect from moisture.',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 217,
    medicalCategory: 'Antidiabetic',
    authorName: 'Dr. Ravi Patel, Clinical Endocrinologist',
    publicationDate: '2024-04-30',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does SITARAP-M500 help with M500 combination?',
        answer: 'Sitagliptin + Metformin 500mg',
      },
      {
        question:
          'How does the dual mechanism of SITARAP-M500 help in glucose control?',
        answer: 'Two routes to glucose control',
      },
      {
        question: 'Does taking SITARAP-M500 have any effect on body weight?',
        answer: 'Usually weight neutral or loss',
      },
      {
        question: 'How does SITARAP-M500 help with Kidney function?',
        answer: 'Monitor creatinine clearance regularly',
      },
    ],
  },
  {
    name: 'VISQURA GEL',
    slug: 'visqura-gel-dry-eye-lubricant-ophthalmic',
    composition: 'Carboxymethylcellulose Sodium + Stabilized Oxychloro Complex',
    fullComposition:
      'Carboxymethylcellulose Sodium IP 0.5% w/v + Stabilized Oxychloro Complex 0.01% w/v per ml',
    category: 'Eye Drops',
    therapeuticClass: 'Ophthalmic',
    packaging: '10ml',
    mrp: 179.6,
    imageUrl: '/productswebp/VISQURA GEL.webp',
    imageAlt: 'VISQURA GEL Dry Eye Lubricant Gel Ophthalmic',
    visualAidUrl:
      '/visualaidswebp/visqura-gel-dry-eye-lubricant-ophthalmic-visualaid.webp',
    visualAidAlt:
      'VISQURA GEL - Carboxymethylcellulose Sodium + Stabilized Oxychloro Complex Visual Aid',

    // SEO Optimization
    metaTitle: 'VISQURA GEL | Dry Eye Lubricant - ₹179.60',
    metaDescription:
      'VISQURA GEL advanced ophthalmic lubricant for dry eye syndrome relief with antimicrobial protection. MRP ₹179.60.',
    keywords: [
      'dry eye',
      'eye lubricant',
      'ophthalmic gel',
      'eye drops',
      'dry eye syndrome',
    ],
    seoHeading: 'VISQURA GEL: Advanced Dry Eye Lubricant Gel',

    // Detailed Information
    introduction:
      'VISQURA GEL is an advanced ophthalmic lubricant gel providing sustained relief from dry eye syndrome with antimicrobial protection. Carboxymethylcellulose sodium acts as a viscous agent to lubricate and protect the ocular surface, while the stabilized oxychloro complex offers antimicrobial properties to reduce the risk of eye infections. This makes VISQURA GEL an ideal choice for patients suffering from dry eye symptoms, corneal abrasions, or those requiring post-operative eye care, providing long-lasting comfort and protection for the eyes.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-VIS-GEL-10',
    therapeutic:
      'Ophthalmic lubrication for dry eye syndrome, burning sensation, and ocular irritation',
    indication: 'Dry eye syndrome, corneal abrasion, post-operative eye care',
    activeIngredient: 'Carboxymethylcellulose + Oxychloro Complex',
    strength: '0.5% + 0.01% per ml',
    dosage:
      'Instill 1 to 2 drops in the affected eye(s) 3-4 times daily as needed or directed by eye specialist',

    uses: [
      'Dry eye syndrome relief',
      'Corneal abrasion lubricant',
      'Post-operative eye care',
      'Computer vision syndrome',
      'Contact lens discomfort reduction',
    ],
    sideEffects: [
      'Temporary blurred vision',
      'Eye irritation (rare)',
      'Allergic reactions (rare)',
      'Temporary burning sensation',
      'Sticky eyelids (rare)',
    ],
    contraindications: [
      'Contact lens wear (before application)',
      'Hypersensitivity',
    ],
    safetyAdvice: [
      'Use as directed by eye care professional',
      'Remove contact lenses before application',
      'Wait 15 minutes before wearing contacts',
      'Do not use if seal is broken',
      'Close cap tightly after use',
      'Store at room temperature',
    ],
    precautions: [
      'Remove contact lenses first',
      'May cause blurred vision',
      'Use as directed',
    ],

    storageConditions: 'Store at room temperature. Keep bottle tightly closed.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 172,
    medicalCategory: 'Ophthalmic',
    authorName: 'Dr. Isha Gupta, Ophthalmologist',
    publicationDate: '2024-02-18',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is VISQURA GEL used for?',
        answer:
          'VISQURA GEL is an ophthalmic lubricant gel used to relieve dry eyes, burning, irritation, and discomfort caused by wind, sun, or computer screens.',
      },
      {
        question: 'How do I apply VISQURA GEL?',
        answer:
          'Instill 1 or 2 drops in the affected eye(s) as needed. Wash your hands before applying, and avoid touching the dropper tip to any surface.',
      },
      {
        question: 'Can I use VISQURA GEL while wearing contact lenses?',
        answer:
          'No, you should remove contact lenses before applying VISQURA GEL. Wait at least 15 minutes after instillation before putting your contact lenses back in.',
      },
      {
        question: 'Does it cause temporary blurred vision?',
        answer:
          'Yes, due to its gel-like viscosity, it can cause brief blurring of vision. Wait for your vision to clear before driving or operating machinery.',
      },
    ],
  },
  {
    name: 'VITABORON',
    slug: 'vitaboron-bone-health-calcium-vitamin-d',
    composition:
      'Calcitriol + Omega-3 + Methylcobalamin + Folic Acid + Boron + Calcium Carbonate',
    fullComposition:
      'Calcitriol IP 0.25mcg + Omega-3 Fatty Acids 100mg + Methylcobalamin IP 1500mcg + Folic Acid IP 400mcg + Boron 1.5mg + Calcium Carbonate IP 250mg per softgel capsule',
    category: 'Capsules',
    therapeuticClass: 'Nutraceutical',
    packaging: '10x1x10 Softgel Capsule',
    mrp: 2500,
    imageUrl: '/productswebp/VITABORON.webp',
    imageAlt: 'VITABORON Bone Health Calcium Vitamin D Supplement',
    visualAidUrl:
      '/visualaidswebp/vitaboron-bone-health-calcium-vitamin-d-visualaid.webp',
    visualAidAlt:
      'VITABORON - Calcitriol + Omega-3 + Methylcobalamin + Folic Acid + Boron + Calcium Carbonate Visual Aid',

    // SEO Optimization
    metaTitle: 'VITABORON | Bone Health + Omega-3 Supplement - ₹2500',
    metaDescription:
      'VITABORON comprehensive bone health supplement with calcium, vitamin D and omega-3 for skeletal and cardiovascular support. MRP ₹2500.',
    keywords: [
      'bone health',
      'calcium',
      'vitamin D',
      'omega-3',
      'osteoporosis prevention',
    ],
    seoHeading:
      'VITABORON: Comprehensive Bone Health & Cardiovascular Supplement',

    // Detailed Information
    introduction:
      'VITABORON is a comprehensive bone health supplement combining calcium, vitamin D, and trace minerals with omega-3 for optimal skeletal and cardiovascular support. Calcitriol enhances calcium absorption, while omega-3 fatty acids provide anti-inflammatory benefits that support bone remodeling and cardiovascular health. The inclusion of boron and B vitamins further promotes bone density and overall metabolic function. This makes VITABORON an ideal choice for individuals looking to maintain strong bones, prevent osteoporosis, and support heart health, especially in post-menopausal women and older adults.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-VIT-BOR-CAL',
    therapeutic: 'Bone mineral density enhancement and osteoporosis prevention',
    indication: 'Bone health, osteoporosis prevention, cardiovascular support',
    activeIngredient: 'Calcium + Vitamin D + Omega-3 + Boron + B vitamins',
    strength: 'Multiple components per capsule',
    dosage: 'One capsule once daily after a meal with a full glass of water',

    uses: [
      'Bone health and osteoporosis prevention',
      'Calcium supplementation',
      'Cardiovascular health support',
      'Neurological function enhancement',
      'Post-menopausal bone loss prevention',
    ],
    sideEffects: [
      'Gastrointestinal upset',
      'Constipation',
      'Nausea (rare)',
      'Hypercalcemia (with overdose)',
      'Metallic taste (rare)',
    ],
    contraindications: ['Hypercalcemia', 'Vitamin A excess'],
    safetyAdvice: [
      'Take with meals for better absorption',
      'Drink adequate water throughout day',
      'Avoid excess calcium from other sources',
      'Regular monitoring of calcium levels recommended',
      'Not suitable for patients with hypercalcemia',
      'Keep away from excessive heat',
    ],
    precautions: [
      'Take with meals',
      'Adequate hydration',
      'Monitor calcium levels',
    ],

    storageConditions: 'Store in cool, dry place away from heat and moisture.',
    shelfLife: '18 months',

    avgRating: 4.8,
    reviewCount: 289,
    medicalCategory: 'Nutraceuticals',
    authorName: 'Dr. Neeta Agarwal, Nutritionist',
    publicationDate: '2024-05-22',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does VITABORON help with Boron content?',
        answer: 'Trace mineral for bone and joint health',
      },
      {
        question: 'How does VITABORON support bone strength and joint health?',
        answer: 'Supports calcium absorption',
      },
      {
        question:
          'Are there different dosing recommendations for men versus women taking VITABORON?',
        answer: 'Beneficial for both sexes',
      },
      {
        question:
          'Is it safe to take VITABORON daily or for a long-term duration?',
        answer: 'Safe for ongoing supplementation',
      },
    ],
  },
  {
    name: 'VITABORON-PLUS',
    slug: 'vitaboron-plus-premium-bone-cardiac-health',
    composition:
      'Calcium Citrate + Calcitriol + EPA + DHA + L-Methylfolate + others',
    fullComposition:
      'Calcium Citrate IP 500mg + Calcitriol IP 0.25mcg + EPA 90mg + DHA 60mg + L-Methylfolate Calcium 400mcg + Multivitamins + Multiminerals per softgel capsule',
    category: 'Capsules',
    therapeuticClass: 'Nutraceutical',
    packaging: '10x1x10 Softgel Capsule',
    mrp: 2500,
    imageUrl: '/productswebp/VITABORON-PLUS.webp',
    imageAlt: 'VITABORON-PLUS Premium Bone Cardiac Health Supplement',
    visualAidUrl:
      '/visualaidswebp/vitaboron-plus-premium-bone-cardiac-health-visualaid.webp',
    visualAidAlt:
      'VITABORON-PLUS - Calcium Citrate + Calcitriol + EPA + DHA + L-Methylfolate + others Visual Aid',

    // SEO Optimization
    metaTitle: 'VITABORON-PLUS | Premium Bone & Cardiac Health - ₹2500',
    metaDescription:
      'VITABORON-PLUS premium supplement with calcium citrate, omega-3 and advanced micronutrients for bone and cardiac health. MRP ₹2500.',
    keywords: [
      'calcium citrate',
      'omega-3',
      'bone health',
      'cardiac health',
      'nutraceutical',
    ],
    seoHeading: 'VITABORON-PLUS: Premium Bone & Cardiovascular Health Formula',

    // Detailed Information
    introduction:
      'VITABORON-PLUS is a premium bone and cardiovascular health formula combining highly absorbable calcium citrate with omega-3s and essential micronutrients. Calcitriol enhances calcium absorption, while EPA and DHA provide potent anti-inflammatory effects that support both bone remodeling and heart health. The inclusion of L-methylfolate and a comprehensive multivitamin blend further promotes overall metabolic function and cardiovascular protection. This makes VITABORON-PLUS an ideal choice for individuals seeking advanced support for bone density, cardiovascular health, and overall wellness, particularly in those with increased nutritional needs or at risk of osteoporosis and heart disease.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-VIT-PLUS-CAL',
    therapeutic:
      'Advanced bone mineralization, arterial calcium clearance, and neuromuscular support',
    indication:
      'Advanced bone health, cardiovascular support, micronutrient supplement',
    activeIngredient:
      'Calcium Citrate + Omega-3 + Calcitriol + Folate + Multivitamins',
    strength: 'Multiple premium components per capsule',
    dosage:
      'One softgel capsule once daily after lunch or dinner, or as directed by physician',

    uses: [
      'Advanced bone health protection',
      'Cardiovascular and brain health support',
      'Post-menopausal women health',
      'Comprehensive micronutrient supplementation',
      'Anti-inflammatory and antioxidant benefits',
    ],
    sideEffects: [
      'Mild gastrointestinal upset',
      'Constipation',
      'Nausea (rare)',
      'Fishy aftertaste (from omega-3)',
      'Allergic reactions to components (very rare)',
    ],
    contraindications: ['Hypercalcemia', 'Fish allergy'],
    safetyAdvice: [
      'Take with food for optimal absorption',
      'Do not exceed recommended dosage',
      'Maintain adequate hydration',
      'Monitor calcium and vitamin D status',
      'Not for patients with hypercalcemia or kidney disease',
      'Store in cool, dry place away from moisture',
    ],
    precautions: [
      'Take with food',
      'Do not exceed dose',
      'Adequate water intake',
    ],

    storageConditions: 'Store in cool, dry place away from excessive heat.',
    shelfLife: '18 months',

    avgRating: 4.7,
    reviewCount: 256,
    medicalCategory: 'Nutraceuticals',
    authorName: 'Dr. Rakesh Nair, Orthopedic Nutritionist',
    publicationDate: '2024-06-10',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does VITABORON-PLUS help with Plus formulation?',
        answer: 'Enhanced with additional bone-supportive nutrients',
      },
      {
        question:
          'How does VITABORON-PLUS help in the prevention of osteoporosis?',
        answer: 'Excellent preventive supplement',
      },
      {
        question:
          'Why is VITABORON-PLUS particularly recommended for post-menopausal women?',
        answer: 'Highly recommended for hormonal changes',
      },
      {
        question: 'How does VITABORON-PLUS work as an effective recovery aid?',
        answer: 'Supports post-fracture healing',
      },
    ],
  },
  {
    name: 'ZYMELYT',
    slug: 'zymelyt-fungal-diastase-pepsin-digestive',
    composition: 'Fungal Diastase + Pepsin',
    fullComposition: 'Fungal Diastase IP 50mg + Pepsin IP 10mg per 5ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Digestive Enzyme',
    packaging: '200ml',
    mrp: 175,
    imageUrl: '/productswebp/ZYMELYT.webp',
    imageAlt: 'ZYMELYT Fungal Diastase Pepsin Digestive Enzyme Syrup',
    visualAidUrl:
      '/visualaidswebp/zymelyt-fungal-diastase-pepsin-digestive-visualaid.webp',
    visualAidAlt: 'ZYMELYT - Fungal Diastase + Pepsin Visual Aid',

    // SEO Optimization
    metaTitle: 'ZYMELYT | Digestive Enzyme Syrup - Diastase Pepsin',
    metaDescription:
      'ZYMELYT digestive enzyme syrup with fungal diastase and pepsin for dyspepsia and indigestion relief. MRP ₹175.',
    keywords: [
      'digestive enzyme',
      'diastase',
      'pepsin',
      'indigestion',
      'dyspepsia',
    ],
    seoHeading: 'ZYMELYT: Digestive Enzyme Syrup for Indigestion Relief',

    // Detailed Information
    introduction:
      'ZYMELYT is a digestive enzyme syrup combining amylase and protease for improved digestion and relief from functional dyspepsia symptoms. Fungal diastase breaks down carbohydrates, while pepsin aids in protein digestion, making ZYMELYT effective for reducing bloating, gas, and post-meal discomfort. This makes ZYMELYT an ideal choice for individuals experiencing indigestion, dyspepsia, or those with enzyme deficiencies that impair digestion, providing symptomatic relief and improved digestive function.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-ZYM-50-10',
    therapeutic:
      'Enzymatic relief of indigestion, dyspepsia, bloating, and post-prandial fullness',
    indication:
      'Indigestion, dyspepsia, bloating, carbohydrate/protein digestion',
    activeIngredient: 'Fungal Diastase 50mg + Pepsin 10mg',
    strength: '50mg + 10mg per 5ml',
    dosage:
      '5-10 ml immediately after meals, twice daily, or as advised by physician',

    uses: [
      'Indigestion and dyspepsia',
      'Flatulence and bloating reduction',
      'Carbohydrate and protein digestion support',
      'Post-meal discomfort relief',
      'Enzyme deficiency replacement',
    ],
    sideEffects: [
      'Gastrointestinal upset (rare)',
      'Nausea (rare)',
      'Abdominal pain (rare)',
      'Diarrhea',
      'Allergic reactions (very rare)',
    ],
    contraindications: ['Severe pancreatic disease'],
    safetyAdvice: [
      'Shake well before use',
      'Take with or shortly after meals',
      'Do not exceed recommended dose',
      'Not suitable for severe pancreatic disease',
      'Store at room temperature',
      'Consult doctor if symptoms persist',
    ],
    precautions: [
      'Shake well before use',
      'Take with meals',
      'Do not exceed dose',
    ],

    storageConditions: 'Store at room temperature away from direct sunlight.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 168,
    medicalCategory: 'Digestive Enzymes',
    authorName: 'Dr. Vikram Verma, Gastroenterologist',
    publicationDate: '2024-03-05',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is ZYMELYT used for?',
        answer:
          'ZYMELYT is a digestive enzyme syrup containing fungal diastase and pepsin, used to treat functional dyspepsia, indigestion, bloating, and gas.',
      },
      {
        question: 'How does ZYMELYT help in digestion?',
        answer:
          'Fungal diastase helps digest complex carbohydrates into simpler sugars, while pepsin breaks down proteins into peptides, easing the load on your stomach.',
      },
      {
        question: 'When should I take ZYMELYT?',
        answer:
          'It should be taken with or immediately after meals to help digest the food you consume.',
      },
      {
        question: 'Can I take ZYMELYT daily?',
        answer:
          'Yes, it can be taken daily as recommended by your doctor, particularly if you have chronic indigestion or functional pancreatic enzyme deficiency.',
      },
    ],
  },
  {
    name: 'ZYLIVIN',
    slug: 'zylivin-liver-tonic-silymarin-hepatic',
    composition:
      'Silymarin + L-Ornithine L-Aspartate + Tricholine Citrate + others',
    fullComposition:
      'Silymarin IP 35mg + L-Ornithine L-Aspartate IP 150mg + Tricholine Citrate IP 250mg + Multivitamins + Multiminerals per 10ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Liver Tonic',
    packaging: '200ml',
    mrp: 190,
    imageUrl: '/productswebp/ZYLIVIN.webp',
    imageAlt: 'ZYLIVIN Liver Tonic Silymarin Hepatic Support Syrup',
    visualAidUrl:
      '/visualaidswebp/zylivin-liver-tonic-silymarin-hepatic-visualaid.webp',
    visualAidAlt:
      'ZYLIVIN - Silymarin + L-Ornithine L-Aspartate + Tricholine Citrate + others Visual Aid',

    // SEO Optimization
    metaTitle: 'ZYLIVIN | Liver Tonic Silymarin - Hepatic Support',
    metaDescription:
      'ZYLIVIN comprehensive liver support with silymarin and amino acids for hepatic health and detoxification. MRP ₹190.',
    keywords: [
      'liver tonic',
      'silymarin',
      'hepatic support',
      'detoxification',
      'liver health',
    ],
    seoHeading: 'ZYLIVIN: Silymarin Liver Tonic for Hepatic Health',

    // Detailed Information
    introduction:
      'ZYLIVIN is a comprehensive liver support tonic combining hepatoprotective herbs with amino acids for liver detoxification and nutritional support. Silymarin provides antioxidant and anti-inflammatory effects that protect liver cells from damage, while L-ornithine L-aspartate helps reduce ammonia levels and supports liver function. The addition of tricholine citrate and essential vitamins further enhances the liver’s ability to detoxify and regenerate. This makes ZYLIVIN an ideal choice for individuals looking to maintain liver health, support detoxification processes, or manage conditions like fatty liver and hepatitis, providing comprehensive hepatic support in a convenient syrup form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-ZYL-LIVER-150',
    therapeutic:
      'Hepatoprotection, hepatic cellular regeneration, and management of fatty liver disease',
    indication: 'Liver health, detoxification, fatty liver, hepatitis support',
    activeIngredient:
      'Silymarin + L-Ornithine L-Aspartate + Tricholine + vitamins',
    strength: 'Multiple components per 10ml',
    dosage:
      '10 ml two to three times daily before meals, or as directed by physician',

    uses: [
      'Liver health and detoxification',
      'Hepatitis and liver disease support',
      'Fatty liver management',
      'Liver enzyme normalization',
      'Nutritional support for liver function',
    ],
    sideEffects: [
      'Gastrointestinal upset (rare)',
      'Nausea (rare)',
      'Diarrhea',
      'Allergen reactions to herbs (rare)',
      'Abdominal discomfort',
    ],
    contraindications: ['Severe acute hepatitis'],
    safetyAdvice: [
      'Shake well before use',
      'Take on empty stomach or as directed',
      'Not suitable for severe acute hepatitis',
      'Avoid exceeding recommended dose',
      'Not recommended during pregnancy without advice',
      'Regular liver function tests advised with use',
    ],
    precautions: [
      'Shake well before use',
      'Not during pregnancy',
      'Avoid excess heat',
    ],

    storageConditions:
      'Store away from direct light and heat. Keep bottle tightly closed.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 184,
    medicalCategory: 'Liver Tonics',
    authorName: 'Dr. Swati Mehta, Hepatologist',
    publicationDate: '2024-04-02',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is ZYLIVIN used for?',
        answer:
          'ZYLIVIN is a liver tonic used to support liver health, treat fatty liver, aid in detoxification, and assist in recovery from hepatitis or liver cirrhosis.',
      },
      {
        question: 'How do Silymarin and L-Ornithine L-Aspartate help?',
        answer:
          'Silymarin protects liver cells from toxins with its antioxidant properties, while L-Ornithine L-Aspartate reduces ammonia levels, preventing hepatic encephalopathy.',
      },
      {
        question: 'Is ZYLIVIN safe during pregnancy?',
        answer:
          'No, ZYLIVIN is not recommended during pregnancy or lactation unless explicitly advised by your doctor.',
      },
      {
        question: 'How should ZYLIVIN be stored?',
        answer:
          'Store in a cool, dry place away from direct sunlight, and keep the bottle tightly closed after use.',
      },
    ],
  },
  {
    name: 'CEFIMELT LB 50',
    slug: 'cefimelt-lb-50-cefixime-lactic-acid-bacillus-pediatric',
    composition: 'Cefixime + Lactic Acid Bacillus',
    fullComposition: 'Cefixime 50Mg/5Ml + Lactic Acid Bacillus 60Ms',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Antibiotic',
    packaging: '30Ml With Water',
    mrp: 75,
    imageUrl: '/productswebp/CEFIMELT-LB-50.webp',
    imageAlt:
      'CEFIMELT LB 50 Cefixime with Lactic Acid Bacillus Pediatric Dry Syrup',
    visualAidUrl:
      '/visualaidswebp/cefimelt-lb-50-cefixime-lactic-acid-bacillus-pediatric-visualaid.webp',
    visualAidAlt: 'CEFIMELT LB 50 - Cefixime + Lactic Acid Bacillus Visual Aid',

    // SEO Optimization
    metaTitle:
      'CEFIMELT LB 50 | Cefixime + Probiotic Syrup - Rapid Pharmaceuticals',
    metaDescription:
      'CEFIMELT LB 50 pediatric dry syrup with Cefixime 50mg and Lactic Acid Bacillus for respiratory and urinary tract infections. MRP ₹75.',
    keywords: [
      'cefimelt lb 50',
      'cefixime syrup',
      'pediatric antibiotic',
      'lactic acid bacillus',
      'cefixime dry syrup',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'CEFIMELT LB 50: Cefixime & Probiotic Pediatric Oral Suspension',

    // Detailed Information
    introduction:
      'CEFIMELT LB 50 is a pediatric cephalosporin syrup with probiotics for treating bacterial infections while maintaining healthy gut flora in children. Cefixime is a third-generation cephalosporin effective against a wide range of bacterial infections, while the addition of lactic acid bacillus helps prevent antibiotic-associated diarrhea by restoring beneficial gut bacteria. This makes CEFIMELT LB 50 an ideal choice for treating common pediatric infections such as respiratory tract infections, otitis media, and urinary tract infections, while also supporting digestive health and reducing the risk of gastrointestinal side effects often associated with antibiotic use in children.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-CFX-LB50',
    therapeutic:
      'Treatment of pediatric bacterial infections with gut flora protection',
    indication:
      'Pediatric respiratory tract infections, otitis media, urinary tract infections',
    activeIngredient:
      'Cefixime 50mg + Lactic Acid Bacillus 60 Million Spores per 5ml',
    strength: '50mg/5ml + 60M Spores',
    dosage:
      '8 mg/kg/day in two divided doses every 12 hours reconstituted with sterile water, or as directed by pediatrician',

    uses: [
      'Pediatric respiratory tract infections',
      'Otitis media in children',
      'Urinary tract infections in children',
      'Skin and soft tissue infections',
      'Prevention of antibiotic-associated diarrhea',
    ],
    sideEffects: [
      'Diarrhea',
      'Nausea',
      'Vomiting',
      'Allergic reactions',
      'Abdominal pain',
    ],
    contraindications: [
      'Hypersensitivity to cephalosporins or penicillins',
      'Severe renal impairment',
    ],
    safetyAdvice: [
      'Shake well before each use',
      'Use carefully measured dropper',
      'Complete full course of antibiotic',
      'Inform doctor of penicillin allergy',
      'Probiotics support healthy gut bacteria',
      'Store in cool place away from light',
    ],
    precautions: [
      'Shake well before use',
      'Complete full prescribed course',
      'Reconstitute only with supplied sterile water',
      'Use within 7 days of reconstitution',
    ],

    storageConditions:
      'Store dry powder below 25°C. After reconstitution, keep refrigerated and use within 7 days.',
    shelfLife: '24 months',

    avgRating: 4.4,
    reviewCount: 156,
    medicalCategory: 'Antibiotics',
    authorName: 'Dr. Priya Kapoor, Pediatric Infectious Disease',
    publicationDate: '2024-02-12',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does CEFIMELT LB 50 help with LB meaning?',
        answer: 'Lactic Bacillus probiotic addition',
      },
      {
        question: 'Is CEFIMELT LB 50 safe and suitable for children?',
        answer: 'Formulated for children lighter weight',
      },
      {
        question:
          'What probiotic benefits does the Lactic Acid Bacillus in CEFIMELT LB 50 add?',
        answer: 'Reduces antibiotic-associated diarrhea',
      },
      {
        question:
          'What is the standard recommended daily dose of CEFIMELT LB 50?',
        answer: 'Weight-based dosing for children',
      },
    ],
  },
  {
    name: 'RAPIPOD DS 50',
    slug: 'rapipod-ds-50-cefpodoxime-pediatric-syrup',
    composition: 'Cefpodoxime Proxetil',
    fullComposition: 'Cefpodoxime Proxetil 50Mg/5Ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Antibiotic',
    packaging: '30Ml With Water',
    mrp: 89,
    imageUrl: '/productswebp/RAPIPOD-DS-50.webp',
    imageAlt: 'RAPIPOD DS 50 Cefpodoxime Proxetil Pediatric Dry Syrup',
    visualAidUrl:
      '/visualaidswebp/rapipod-ds-50-cefpodoxime-pediatric-syrup-visualaid.webp',
    visualAidAlt: 'RAPIPOD DS 50 - Cefpodoxime Proxetil Visual Aid',

    // SEO Optimization
    metaTitle:
      'RAPIPOD DS 50 | Cefpodoxime Pediatric Dry Syrup - Rapid Pharmaceuticals',
    metaDescription:
      'RAPIPOD DS 50 pediatric dry syrup containing Cefpodoxime Proxetil 50mg/5ml for pediatric ear, throat, and chest infections. MRP ₹95.',
    keywords: [
      'rapipod ds 50',
      'cefpodoxime syrup',
      'pediatric dry syrup',
      'cefpodoxime 50mg',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'RAPIPOD DS 50: Cefpodoxime Proxetil 50mg/5ml Pediatric Oral Suspension',

    // Detailed Information
    introduction:
      'RAPIPOD DS 50 is a pediatric third-generation cephalosporin for treating bacterial infections in children with excellent palatability and dosing flexibility. Cefpodoxime proxetil is effective against a broad spectrum of gram-positive and gram-negative bacteria, making it suitable for treating common pediatric infections such as respiratory tract infections, otitis media, urinary tract infections, skin infections, and gastrointestinal infections. The double strength formulation allows for more convenient dosing schedules, while the syrup form ensures ease of administration for children. This makes RAPIPOD DS 50 an ideal choice for parents and healthcare providers seeking an effective and child-friendly antibiotic option for managing bacterial infections in pediatric patients.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-RPD-DS50',
    therapeutic:
      'Treatment of acute pediatric respiratory, ENT, and urinary infections',
    indication:
      'Acute otitis media, pharyngitis, tonsillitis, community-acquired pneumonia, uncomplicated UTIs',
    activeIngredient: 'Cefpodoxime Proxetil 50mg per 5ml',
    strength: '50mg/5ml',
    dosage:
      '5 mg/kg body weight every 12 hours with meals, or as directed by pediatrician',

    uses: [
      'Pediatric respiratory tract infections',
      'Urinary tract infections in children',
      'Otitis media and ear infections',
      'Skin and soft tissue infections',
      'Gastrointestinal infections',
    ],
    sideEffects: [
      'Diarrhea (common)',
      'Nausea',
      'Vomiting',
      'Rash',
      'Allergic reactions (rare)',
    ],
    contraindications: [
      'Hypersensitivity to cephalosporins',
      'Severe penicillin allergy',
    ],
    safetyAdvice: [
      'Shake suspension well before use',
      'Measure dose with provided cup',
      'Take with or without food',
      'Complete full antibiotic course',
      'Inform doctor of penicillin allergy',
      'Refrigerate after mixing if needed',
    ],
    precautions: [
      'Administer with meals for maximum absorption',
      'Reconstitute with boiled and cooled sterile water',
      'Store reconstituted suspension in refrigerator',
    ],

    storageConditions:
      'Store dry powder in a cool, dry place below 25°C. Keep reconstituted suspension in refrigerator and discard after 7 days.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 171,
    medicalCategory: 'Antibiotics',
    authorName: 'Dr. Anjali Rao, Pediatrician',
    publicationDate: '2024-03-18',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is RAPIPOD DS 50 used for?',
        answer:
          'RAPIPOD DS 50 is a double-strength pediatric antibiotic suspension used to treat bacterial infections like otitis media, tonsillitis, and respiratory tract infections in children.',
      },
      {
        question: 'How do I prepare the suspension?',
        answer:
          'Slowly add sterile water (provided) up to the ring mark on the bottle, shake vigorously, and let it stand. Adjust volume if needed. Use within 7-10 days of reconstitution.',
      },
      {
        question: 'Can I stop giving it to my child once fever is gone?',
        answer:
          'No, you must complete the full prescribed course of antibiotics even if the child feels better, to prevent bacterial resistance.',
      },
      {
        question: 'How should the reconstituted suspension be stored?',
        answer:
          'Once mixed with water, it is best stored in a refrigerator (2-8°C). Do not freeze it.',
      },
    ],
  },
  {
    name: 'BESLINE',
    slug: 'besline-bacillus-clausii-spores-probiotic',
    composition: 'Bacillus Clausii Spores',
    fullComposition: 'Bacillus Clausii Spores 2Billions',
    category: 'Respules',
    therapeuticClass: 'Probiotic',
    packaging: '10x5Ml',
    mrp: 750,
    imageUrl: '/productswebp/BESLINE.webp',
    imageAlt: 'BESLINE Bacillus Clausii 2 Billion Spores Oral Mini Bottles',
    visualAidUrl:
      '/visualaidswebp/besline-bacillus-clausii-spores-probiotic-visualaid.webp',
    visualAidAlt: 'BESLINE - Bacillus Clausii Spores Visual Aid',

    // SEO Optimization
    metaTitle:
      'BESLINE | Bacillus Clausii 2 Billion Spores Mini Bottles - Rapid Pharmaceuticals',
    metaDescription:
      'BESLINE oral suspension with Bacillus Clausii 2 Billion Spores for diarrhea management and intestinal microflora restoration. MRP ₹490.',
    keywords: [
      'besline',
      'bacillus clausii',
      'probiotic respules',
      'diarrhea treatment',
      'gut microflora',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'BESLINE: Bacillus Clausii Spores 2 Billion/5ml Oral Probiotic Suspension',

    // Detailed Information
    introduction:
      'BESLINE is a spore-based probiotic with excellent stability for restoring beneficial gut bacteria and supporting digestive health. Bacillus clausii spores are resistant to gastric acid and bile, allowing them to reach the intestines alive where they can colonize and exert their beneficial effects. This makes BESLINE an ideal choice for individuals looking to prevent or manage antibiotic-associated diarrhea, support intestinal flora restoration, improve digestive health, enhance immune function, or prevent traveler’s diarrhea. The convenient syrup form also ensures ease of administration for both adults and children.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-BSL-2B',
    therapeutic:
      'Restoration of intestinal flora and treatment of acute diarrhea',
    indication:
      'Acute diarrhea, antibiotic-associated diarrhea, intestinal dysbiosis, gut immunity enhancement',
    activeIngredient: 'Bacillus Clausii Spores 2 Billion CFU per 5ml',
    strength: '2 Billion Spores / 5ml',
    dosage:
      'Adults: 2-3 mini bottles per day; Children: 1-2 mini bottles per day orally, or as directed by physician',

    uses: [
      'Antibiotic-associated diarrhea prevention',
      'Intestinal flora restoration',
      'Digestive health improvement',
      'Immune system enhancement',
      "Traveler's diarrhea prevention",
    ],
    sideEffects: [
      'Mild gastrointestinal symptoms initially',
      'Bloating (temporary)',
      'Flatulence',
      'Constipation (rare)',
      'Allergic reactions (very rare)',
    ],
    contraindications: ['Hypersensitivity to Bacillus Clausii spores'],
    safetyAdvice: [
      'Take as directed with meals',
      'Do not mix with hot water',
      'Complete course recommended',
      'Keep away from heat and moisture',
      'Initially may experience mild GI symptoms',
      'Consult doctor if symptoms persist',
    ],
    precautions: [
      'For oral use only, do not inject',
      'Shake well before opening',
      'Administer between doses of antibiotics',
      'Consume promptly after opening mini bottle',
    ],

    storageConditions:
      'Store below 30°C in a dry place. Protect from heat and direct sunlight.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 193,
    medicalCategory: 'Probiotics',
    authorName: 'Dr. Vikas Sinha, Gastroenterologist',
    publicationDate: '2024-04-25',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is BESLINE used for?',
        answer:
          'BESLINE is a probiotic used to restore beneficial gut bacteria, prevent antibiotic-associated diarrhea, and support overall digestive health.',
      },
      {
        question: 'How do I take BESLINE respules?',
        answer:
          'BESLINE respules can be taken directly or mixed with water, milk, or orange juice. Shake well before use.',
      },
      {
        question: 'Can BESLINE be taken with antibiotics?',
        answer:
          'Yes, Bacillus clausii spores are resistant to most common antibiotics, so BESLINE can be taken during antibiotic therapy to prevent diarrhea.',
      },
      {
        question: 'Is BESLINE safe for children?',
        answer:
          'Yes, BESLINE is safe and pediatric-friendly. It is commonly prescribed to restore intestinal flora in infants and children.',
      },
    ],
  },
  {
    name: 'OMERIZE - D',
    slug: 'omerize-d-omeprazole-domperidone-gerd',
    composition: 'Omeprazole + Domperidone',
    fullComposition: 'Omeprazole Ip 20Mg + Domperidone 10Mg',
    category: 'Tablets',
    therapeuticClass: 'Gastrointestinal',
    packaging: '15x10 Strip',
    mrp: 1170,
    imageUrl: '/productswebp/OMERIZE-D.webp',
    imageAlt: 'OMERIZE - D Omeprazole 20mg and Domperidone 10mg Tablets',
    visualAidUrl:
      '/visualaidswebp/omerize-d-omeprazole-domperidone-gerd-visualaid.webp',
    visualAidAlt: 'OMERIZE - D - Omeprazole + Domperidone Visual Aid',

    // SEO Optimization
    metaTitle:
      'OMERIZE - D | Omeprazole 20mg + Domperidone 10mg - Rapid Pharmaceuticals',
    metaDescription:
      'OMERIZE - D tablets combining Omeprazole 20mg and Domperidone 10mg for acid reflux, GERD, heartburn, and nausea relief. MRP ₹750.',
    keywords: [
      'omerize d',
      'omeprazole domperidone',
      'gerd relief',
      'acid reflux tablet',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'OMERIZE - D: Omeprazole & Domperidone Tablets for GERD & Dyspepsia',

    // Detailed Information
    introduction:
      'OMERIZE-D combines a proton pump inhibitor with a prokinetic agent for effective GERD and gastric motility disorder management. Omeprazole reduces stomach acid production, providing relief from acid-related symptoms and promoting healing of the esophagus, while domperidone enhances gastric emptying and reduces nausea and vomiting associated with reflux. This makes OMERIZE-D an ideal choice for patients suffering from gastroesophageal reflux disease (GERD), peptic ulcer disease, functional dyspepsia, or those experiencing nausea and vomiting related to reflux, providing comprehensive symptom relief and improved quality of life.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-OMR-D20',
    therapeutic:
      'Treatment of gastroesophageal reflux disease, dyspepsia, and nausea',
    indication:
      'Gastroesophageal reflux disease (GERD), peptic ulcer, heartburn, acid indigestion, nausea',
    activeIngredient: 'Omeprazole 20mg + Domperidone 10mg',
    strength: '20mg + 10mg per tablet',
    dosage:
      'One tablet once daily in the morning 30 minutes before breakfast with a glass of water',

    uses: [
      'Gastroesophageal reflux disease (GERD)',
      'Peptic ulcer disease',
      'Functional dyspepsia',
      'Nausea and vomiting associated with reflux',
      'Gastritis relief',
    ],
    sideEffects: [
      'Headache',
      'Diarrhea',
      'Abdominal pain',
      'Dizziness',
      'Hypomagnesemia (long-term use)',
    ],
    contraindications: [
      'Hypersensitivity to omeprazole or domperidone',
      'Gastrointestinal hemorrhage or perforation',
      'Prolactin-releasing pituitary tumor',
    ],
    safetyAdvice: [
      'Take 30 minutes before breakfast',
      'Do not crush or chew tablets',
      'Long-term use requires regular monitoring',
      'Monitor magnesium levels periodically',
      'May interfere with certain medications',
      'Report persistent symptoms',
    ],
    precautions: [
      'Take on an empty stomach before breakfast',
      'Swallow whole without chewing or crushing',
      'Consult physician if symptoms persist beyond 14 days',
    ],

    storageConditions:
      'Store in a cool, dry place below 25°C. Protect from moisture and direct light.',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 207,
    medicalCategory: 'Antacids',
    authorName: 'Dr. Seema Nair, Gastroenterologist',
    publicationDate: '2024-05-14',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is OMERIZE - D used for?',
        answer:
          'OMERIZE - D is a combination of Omeprazole and Domperidone used to treat acid reflux (GERD), heartburn, indigestion, and nausea.',
      },
      {
        question: 'When should I take OMERIZE - D?',
        answer:
          'It should be taken 30 minutes before breakfast on an empty stomach for maximum effectiveness.',
      },
      {
        question: 'How does OMERIZE - D work?',
        answer:
          'Omeprazole reduces stomach acid production, while Domperidone increases upper gut motility, preventing acid reflux and nausea.',
      },
      {
        question: 'How does OMERIZE - D help with Can I take it long-term?',
        answer:
          'Long-term use should be under medical supervision as it can affect magnesium levels and calcium absorption.',
      },
    ],
  },
  {
    name: 'ZACTOCOLD',
    slug: 'zactocold-paracetamol-cold-cough-syrup',
    composition: 'Paracetamol + Phenylephrine + Chlorpheniramine Maleate',
    fullComposition:
      'Paracetamol 250Mg + Phenylephrine Hcl 5Mg + Chlorpheniramine Maleate 2Mg/5Ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Cough & Cold',
    packaging: '60Ml',
    mrp: 82,
    imageUrl: '/productswebp/ZACTOCOLD.webp',
    imageAlt: 'ZACTOCOLD Paracetamol, Phenylephrine & CPM Cold and Cough Syrup',
    visualAidUrl:
      '/visualaidswebp/zactocold-paracetamol-cold-cough-syrup-visualaid.webp',
    visualAidAlt:
      'ZACTOCOLD - Paracetamol + Phenylephrine + Chlorpheniramine Maleate Visual Aid',

    // SEO Optimization
    metaTitle:
      'ZACTOCOLD | Cold, Fever & Cough Relief Syrup - Rapid Pharmaceuticals',
    metaDescription:
      'ZACTOCOLD suspension with Paracetamol 250mg, Phenylephrine 5mg, and CPM 2mg for fast relief of common cold, congestion, and fever. MRP ₹65.',
    keywords: [
      'zactocold',
      'cold syrup',
      'paracetamol phenylephrine',
      'pediatric cold cough',
      'decongestant',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'ZACTOCOLD: Paracetamol, Phenylephrine & Chlorpheniramine Maleate Suspension',

    // Detailed Information
    introduction:
      'ZACTOCOLD is a comprehensive cold and cough relief syrup combining antipyretic, decongestant, and antihistamine for complete symptom management. It provides relief from nasal congestion, runny nose, sneezing, and other cold and flu symptoms. Paracetamol reduces fever and alleviates aches, phenylephrine relieves nasal congestion, and chlorpheniramine maleate addresses allergic symptoms. This makes ZACTOCOLD an ideal choice for individuals seeking effective relief from common cold and flu symptoms, allowing them to recover comfortably and quickly.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-ZCT-CLD',
    therapeutic:
      'Multi-symptom relief from common cold, fever, nasal congestion, and allergic rhinitis',
    indication:
      'Common cold symptoms, fever, nasal congestion, runny nose, sneezing, body aches',
    activeIngredient:
      'Paracetamol 250mg + Phenylephrine HCl 5mg + Chlorpheniramine Maleate 2mg per 5ml',
    strength: '250mg + 5mg + 2mg per 5ml',
    dosage:
      'Children: 5 ml every 6 to 8 hours as prescribed by physician; Adults: 10 ml three times daily',

    uses: [
      'Common cold and flu symptoms',
      'Nasal congestion relief',
      'Fever reduction',
      'Rhinitis and allergic symptoms',
      'Sneezing and runny nose',
    ],
    sideEffects: [
      'Drowsiness',
      'Dry mouth',
      'Dizziness',
      'Nervousness (rare)',
      'Gastric upset',
    ],
    contraindications: [
      'Severe hypertension',
      'Severe hepatic impairment',
      'Narrow-angle glaucoma',
      'Concurrent MAO inhibitor therapy',
    ],
    safetyAdvice: [
      'May cause drowsiness - avoid driving',
      'Not for children under 2 years',
      'Do not exceed recommended dose',
      'Avoid alcohol',
      'Measure with provided cup',
      'Store at room temperature',
    ],
    precautions: [
      'Do not exceed recommended dose',
      'May cause mild drowsiness',
      'Avoid combining with other paracetamol-containing products',
    ],

    storageConditions:
      'Store in a cool and dry place below 25°C. Protect from light. Keep bottle tightly closed.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 179,
    medicalCategory: 'Cough & Cold',
    authorName: 'Dr. Harish Gupta, Pulmonologist',
    publicationDate: '2024-02-28',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does ZACTOCOLD help with Cold symptoms?',
        answer: 'Comprehensive relief for all cold symptoms',
      },
      {
        question:
          'How does ZACTOCOLD work to provide effective cough suppression?',
        answer: 'Effective for both dry and productive cough',
      },
      {
        question: 'How does ZACTOCOLD help with Duration?',
        answer: 'Continue for 7-10 days or until symptom relief',
      },
      {
        question:
          'Does ZACTOCOLD provide fast relief from chest and nasal congestion?',
        answer: 'Decongestant component included',
      },
    ],
  },
  {
    name: 'RAPINAK-GEL',
    slug: 'rapinak-gel-diclofenac-pain-relief-topical',
    composition:
      'Linseed Oil + Diclofenac + Methyl Salicylate + Menthol + Benzyl Alcohol',
    fullComposition:
      'Linseed Oil Bp 3%W/V + Diclofenac Diethlamine Bp 1.16%W/V + Diclofenac Sodium Ip 1%W/V + Methyl Salicylate Ip 10%W/V + Menthol Ip 5%W/V + Benzyl Alcohol Ip 1%W/V',
    category: 'Gel/Ointment',
    therapeuticClass: 'Analgesic',
    packaging: '30Gm',
    mrp: 125,
    imageUrl: '/productswebp/RAPINAK-GEL.webp',
    imageAlt: 'RAPINAK-GEL Diclofenac Topical Pain Relief Gel 30gm',
    visualAidUrl:
      '/visualaidswebp/rapinak-gel-diclofenac-pain-relief-topical-visualaid.webp',
    visualAidAlt:
      'RAPINAK-GEL - Linseed Oil + Diclofenac + Methyl Salicylate + Menthol + Benzyl Alcohol Visual Aid',

    // SEO Optimization
    metaTitle:
      'RAPINAK-GEL | Diclofenac Topical Pain Relief Gel - Rapid Pharmaceuticals',
    metaDescription:
      'RAPINAK-GEL topical analgesic gel with Diclofenac, Methyl Salicylate, Menthol, and Linseed Oil for instant muscle, joint, and back pain relief. MRP ₹125.',
    keywords: [
      'rapinak gel',
      'diclofenac gel',
      'topical pain relief',
      'muscle pain gel',
      'joint pain ointment',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'RAPINAK-GEL: Diclofenac & Methyl Salicylate Topical Pain Relief Gel',

    // Detailed Information
    introduction:
      'RAPINAK-GEL is a topical analgesic gel combining NSAIDs with warming agents for effective relief of muscular pain and inflammation. Diclofenac provides potent anti-inflammatory and analgesic effects, while methyl salicylate and menthol create a warming sensation that helps relax muscles and improve blood flow to the affected area. The addition of linseed oil offers moisturizing properties that can soothe irritated skin. This makes RAPINAK-GEL an ideal choice for individuals seeking fast-acting relief from muscle pain, joint pain, sports injuries, or post-operative discomfort, providing targeted pain management with added skin benefits.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-RPN-GEL',
    therapeutic:
      'Targeted topical relief of muscular pain, backache, joint stiffness, and sports injuries',
    indication:
      'Musculoskeletal pain, sprains, strains, osteoarthritis joint pain, backache, neck pain',
    activeIngredient:
      'Linseed Oil 3% + Diclofenac Diethylamine 1.16% + Methyl Salicylate 10% + Menthol 5%',
    strength: '30g Topical Gel',
    dosage:
      'Gently massage a small amount onto the affected area 3 to 4 times daily, or as directed by physician',

    uses: [
      'Muscle pain and soreness relief',
      'Back pain management',
      'Joint pain and arthritis',
      'Sports injuries and strains',
      'Post-operative topical pain relief',
    ],
    sideEffects: [
      'Local skin irritation or redness',
      'Burning sensation',
      'Allergic reactions (rare)',
      'Photosensitivity (rare)',
      'Systemic absorption (minimal)',
    ],
    contraindications: [
      'Hypersensitivity to diclofenac, NSAIDs, or salicylates',
      'Broken, infected, or open skin wounds',
    ],
    safetyAdvice: [
      'Apply topically to intact skin only',
      'Wash hands after application unless treating hands',
      'Avoid contact with eyes and mucous membranes',
      'Not for use on broken or damaged skin',
      'Avoid sun exposure after application',
      'Use sparingly and as directed',
    ],
    precautions: [
      'For external use only',
      'Wash hands after application unless hands are the treated site',
      'Avoid contact with eyes and mucous membranes',
    ],

    storageConditions:
      'Store below 25°C. Do not freeze. Keep tube tightly closed after use.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 185,
    medicalCategory: 'Analgesics',
    authorName: 'Dr. Mira Patel, Sports Medicine',
    publicationDate: '2024-03-22',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does RAPINAK-GEL help with Gel benefit?',
        answer: 'Quick absorption, no residue',
      },
      {
        question:
          'Can RAPINAK-GEL gel be applied directly to manage joint pain?',
        answer: 'Ideal for knee, elbow, wrist pain',
      },
      {
        question: 'How frequently should RAPINAK-GEL be taken?',
        answer: 'Apply 3-4 times daily',
      },
      {
        question:
          'Can RAPINAK-GEL gel be applied before sports or physical exercise?',
        answer: 'Can apply before sports for prevention',
      },
    ],
  },
  {
    name: 'VORARAP-AQ',
    slug: 'vorarap-aq-diclofenac-injection-pain',
    composition: 'Diclofenac Sodium',
    fullComposition: 'Diclofenac Sodium 75Mg/1Ml Aq Painless Formula',
    category: 'Injections',
    therapeuticClass: 'Analgesic',
    packaging: '10x1Ml Ampoule',
    mrp: 600,
    imageUrl: '/productswebp/VORARAP-AQ.webp',
    imageAlt:
      'VORARAP-AQ Diclofenac Sodium 75mg/1ml Aqueous Painless Injection',
    visualAidUrl:
      '/visualaidswebp/vorarap-aq-diclofenac-injection-pain-visualaid.webp',
    visualAidAlt: 'VORARAP-AQ - Diclofenac Sodium Visual Aid',

    // SEO Optimization
    metaTitle:
      'VORARAP-AQ | Diclofenac Sodium 75mg/1ml Injection - Rapid Pharmaceuticals',
    metaDescription:
      'VORARAP-AQ painless aqueous Diclofenac Sodium 75mg/1ml injection for acute post-operative pain, renal colic, and severe musculoskeletal pain. MRP ₹600.',
    keywords: [
      'vorarap aq',
      'diclofenac injection',
      'painless injection',
      'diclofenac 75mg',
      'acute pain injection',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'VORARAP-AQ: Diclofenac Sodium 75mg/1ml Aqueous Injection for Acute Pain',

    // Detailed Information
    introduction:
      'VORARAP-AQ is a rapid-acting injectable NSAID formulated for painless administration in acute pain management and post-operative pain relief. Diclofenac sodium provides potent anti-inflammatory and analgesic effects, while the aqueous formulation minimizes injection site discomfort, making it suitable for intramuscular administration. This makes VORARAP-AQ an ideal choice for healthcare providers seeking an effective and well-tolerated option for managing moderate to severe pain in various clinical settings, including post-operative care, musculoskeletal injuries, and acute pain episodes.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-VRR-AQ75',
    therapeutic:
      'Rapid parenteral relief of acute severe pain, renal colic, and post-surgical inflammation',
    indication:
      'Post-operative pain, acute renal colic, biliary colic, severe rheumatoid arthritis flare-ups, trauma pain',
    activeIngredient: 'Diclofenac Sodium 75mg per 1ml Aqueous Solution',
    strength: '75mg/1ml',
    dosage:
      '75 mg (one ampoule) administered deep intramuscularly into the gluteal muscle or by slow IV infusion, once or twice daily',

    uses: [
      'Acute pain relief (moderate to severe)',
      'Post-operative pain management',
      'Biliary and renal colic',
      'Migraine pain relief',
      'Traumatic pain management',
    ],
    sideEffects: [
      'Gastrointestinal upset',
      'Dizziness',
      'Headache',
      'Injection site reactions',
      'Allergic reactions (rare)',
    ],
    contraindications: [
      'Active peptic ulcer or GI bleeding',
      'Severe heart failure',
      'History of asthma or NSAID-induced bronchospasm',
      'Severe hepatic or renal impairment',
    ],
    safetyAdvice: [
      'Administer by intramuscular injection only',
      'Use under medical supervision',
      'Not suitable for prolonged use',
      'Contraindicated in GI ulcer disease',
      'Monitor blood pressure',
      'Report severe allergic reactions immediately',
    ],
    precautions: [
      'To be administered by a registered medical practitioner only',
      'Maintain adequate hydration in patients',
      'Monitor renal and cardiovascular function',
    ],

    storageConditions:
      'Store in a cool place below 25°C. Protect from light. Do not freeze.',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 219,
    medicalCategory: 'Analgesics',
    authorName: 'Dr. Sunita Verma, Pain Specialist',
    publicationDate: '2024-04-10',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is VORARAP-AQ used for?',
        answer:
          'VORARAP-AQ is an injectable painless formulation of Diclofenac Sodium used for rapid relief of acute moderate-to-severe pain, post-operative pain, and colic.',
      },
      {
        question:
          'How does VORARAP-AQ help with How is VORARAP-AQ administered?',
        answer:
          'It is administered strictly via intramuscular (IM) injection by a healthcare professional.',
      },
      {
        question: 'How does VORARAP-AQ work to relieve acute pain?',
        answer:
          'It uses a specialized aqueous formulation that reduces the localized pain and burning sensation commonly associated with standard diclofenac injections.',
      },
      {
        question:
          'Is it safe to take VORARAP-AQ daily or for a long-term duration?',
        answer:
          'It is intended for short-term acute pain management and should not be used long-term without medical supervision due to risk of gastric ulcers.',
      },
    ],
  },
  {
    name: 'PROARGIRAP',
    slug: 'proargirap-l-arginine-proanthocyanidin-supplement',
    composition: 'L-Arginine + Proanthocyanidin',
    fullComposition: 'L-Arginine 60% + Proanthocyanidin 10%',
    category: 'Sachets',
    therapeuticClass: 'Nutraceutical',
    packaging: '20x5Gm',
    mrp: 1200,
    imageUrl: '/productswebp/PROARGIRAP.webp',
    imageAlt: 'PROARGIRAP L-Arginine and Proanthocyanidin Sugar-Free Sachets',
    visualAidUrl:
      '/visualaidswebp/proargirap-l-arginine-proanthocyanidin-supplement-visualaid.webp',
    visualAidAlt: 'PROARGIRAP - L-Arginine + Proanthocyanidin Visual Aid',

    // SEO Optimization
    metaTitle:
      'PROARGIRAP | L-Arginine + Proanthocyanidin Sachets - Rapid Pharmaceuticals',
    metaDescription:
      'PROARGIRAP sugar-free sachets combining L-Arginine and Proanthocyanidin for pregnancy support, fetal growth, and cardiovascular vascular health. MRP ₹1200.',
    keywords: [
      'proargirap',
      'l arginine sachet',
      'proanthocyanidin',
      'pregnancy supplement',
      'fetal growth',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'PROARGIRAP: L-Arginine & Proanthocyanidin Sachets for Vascular & Pregnancy Health',

    // Detailed Information
    introduction:
      'PROARGIRAP is a targeted nutritional supplement combining L-arginine with antioxidants for vascular and endothelial health support. L-arginine is a precursor to nitric oxide, which helps relax blood vessels and improve circulation, while proanthocyanidins provide potent antioxidant effects that protect the endothelium from oxidative stress. This makes PROARGIRAP an ideal choice for individuals seeking to enhance cardiovascular health, improve blood flow, support athletic performance, boost immune function, or address erectile dysfunction, providing comprehensive vascular support in a convenient sachet form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-PRG-ARG',
    therapeutic:
      'Vascular endothelial support, uteroplacental blood flow enhancement, and antioxidant protection',
    indication:
      'Intrauterine growth restriction (IUGR), oligohydramnios, pre-eclampsia prevention, cardiovascular endothelial support',
    activeIngredient: 'L-Arginine 3g + Proanthocyanidin 75mg per 5g Sachet',
    strength: '5g Sachet',
    dosage:
      'Dissolve one sachet (5g) in half a glass of water (approx. 100ml) and consume once or twice daily, or as directed by physician',

    uses: [
      'Cardiovascular and endothelial health',
      'Blood circulation improvement',
      'Athletic performance enhancement',
      'Immune system support',
      'Erectile dysfunction support',
    ],
    sideEffects: [
      'Gastrointestinal upset',
      'Nausea',
      'Abdominal pain',
      'Diarrhea',
      'Allergic reactions (rare)',
    ],
    contraindications: [
      'Hypersensitivity to L-Arginine or grape seed extract',
      'Severe hypotension',
      'Recent myocardial infarction',
    ],
    safetyAdvice: [
      'Mix sachet content with water or juice',
      'Take regularly for best results',
      'May take several weeks for effect',
      'Consult doctor before use with medications',
      'Not suitable for patients with herpes simplex',
      'Keep sachets in cool, dry place',
    ],
    precautions: [
      'Consume immediately after dissolving',
      'Not for parenteral use',
      'Use during pregnancy under obstetrician supervision',
    ],

    storageConditions:
      'Store in a cool, dry place below 25°C. Protect from moisture and direct sunlight.',
    shelfLife: '18 months',

    avgRating: 4.5,
    reviewCount: 161,
    medicalCategory: 'Gynaecological',
    authorName: 'Dr. Ravi Gupta, Cardiovascular',
    publicationDate: '2024-05-08',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question:
          'What is the specific cardiovascular role of L-Arginine in PROARGIRAP?',
        answer: 'Amino acid for blood vessel function',
      },
      {
        question: 'How does PROARGIRAP help with BP control?',
        answer: 'Supports natural BP regulation',
      },
      {
        question: 'How does PROARGIRAP help with With other BP meds?',
        answer: 'Can combine with standard BP medications',
      },
      {
        question: 'How does PROARGIRAP help with Duration?',
        answer: 'Take consistently for 2-3 weeks',
      },
    ],
  },
  {
    name: 'DOXY B6',
    slug: 'doxy-b6-doxylamine-pyridoxine-pregnancy-nausea',
    composition: 'Doxylamine Succinate + Pyridoxine + Folic Acid',
    fullComposition:
      'Doxylamine Succinate 10Mg + Pyridoxine 10Mg + Folic Acid 5Mg',
    category: 'Tablets',
    therapeuticClass: 'Gynaecological',
    packaging: '10x10 Alu Alu',
    mrp: 950,
    imageUrl: '/productswebp/DOXY-B6.webp',
    imageAlt:
      'DOXY B6 Doxylamine, Pyridoxine & Folic Acid Tablets for Pregnancy Nausea',
    visualAidUrl:
      '/visualaidswebp/doxy-b6-doxylamine-pyridoxine-pregnancy-nausea-visualaid.webp',
    visualAidAlt:
      'DOXY B6 - Doxylamine Succinate + Pyridoxine + Folic Acid Visual Aid',

    // SEO Optimization
    metaTitle:
      'DOXY B6 | Doxylamine + Pyridoxine + Folic Acid - Rapid Pharmaceuticals',
    metaDescription:
      'DOXY B6 tablets with Doxylamine Succinate 10mg, Pyridoxine 10mg, and Folic Acid 5mg for morning sickness and pregnancy-related nausea relief. MRP ₹950.',
    keywords: [
      'doxy b6',
      'morning sickness',
      'pregnancy nausea',
      'doxylamine pyridoxine',
      'folic acid tablet',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'DOXY B6: Doxylamine Succinate, Pyridoxine & Folic Acid for Pregnancy Nausea',

    // Detailed Information
    introduction:
      'DOXY B6 combines an antihistamine with B vitamins for pregnancy-related nausea and vomiting relief with nutritional support. Doxylamine succinate provides effective antiemetic action, while pyridoxine (vitamin B6) and folic acid offer essential nutritional support that can help reduce nausea and support fetal development. This makes DOXY B6 an ideal choice for pregnant individuals experiencing morning sickness or nausea and vomiting during pregnancy, providing both symptom relief and important nutritional benefits in a convenient tablet form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-DOX-B6',
    therapeutic:
      'Management of morning sickness, nausea and vomiting of pregnancy (NVP)',
    indication:
      'Nausea and vomiting during pregnancy (morning sickness), hyperemesis gravidarum support, folic acid supplementation',
    activeIngredient:
      'Doxylamine Succinate 10mg + Pyridoxine Hydrochloride 10mg + Folic Acid 5mg',
    strength: '10mg + 10mg + 5mg per tablet',
    dosage:
      'One to two tablets at bedtime; additional one tablet in morning or afternoon if needed, as directed by gynaecologist',

    uses: [
      'Morning sickness and pregnancy nausea',
      'Nausea and vomiting relief',
      'Antihistamine action',
      'Nutritional supplementation during pregnancy',
      'General nausea management',
    ],
    sideEffects: [
      'Drowsiness',
      'Dry mouth',
      'Dizziness',
      'Headache',
      'Constipation',
    ],
    contraindications: [
      'Hypersensitivity to doxylamine, pyridoxine, or antihistamines',
      'Concurrent use with MAO inhibitors',
    ],
    safetyAdvice: [
      'Take with food or as directed',
      'May cause drowsiness - avoid machinery',
      'Safe in pregnancy (FDA approved)',
      'Take at bedtime if drowsiness occurs',
      'Do not exceed recommended dose',
      'Report persistent symptoms',
    ],
    precautions: [
      'May cause drowsiness; avoid driving or operating machinery',
      'Take on an empty stomach with water',
      'Follow gynaecologist guidance throughout pregnancy',
    ],

    storageConditions:
      'Store in a cool, dry place protected from light and moisture at a temperature below 25°C.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 176,
    medicalCategory: 'Gynaecological',
    authorName: 'Dr. Anita Joshi, Gynecologist',
    publicationDate: '2024-03-15',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is DOXY B6 used for?',
        answer:
          'DOXY B6 is used to treat pregnancy-induced nausea and vomiting (morning sickness) while providing essential folic acid support.',
      },
      {
        question: 'Is DOXY B6 safe during pregnancy?',
        answer:
          'Yes, Doxylamine and Pyridoxine combination is FDA-approved and clinically proven to be safe for both the mother and the fetus during pregnancy.',
      },
      {
        question: 'Does DOXY B6 cause drowsiness?',
        answer:
          'Yes, Doxylamine is an antihistamine that can cause drowsiness. It is typically taken at bedtime to help manage this effect.',
      },
      {
        question: 'Why is Folic Acid included in DOXY B6?',
        answer:
          'Folic Acid is a vital nutrient during early pregnancy that prevents neural tube birth defects in the developing baby.',
      },
    ],
  },
  {
    name: 'PRO FC',
    slug: 'pro-fc-iron-folic-acid-zinc-syrup',
    composition: 'Ferrous Ascorbate + Folic Acid + Zinc',
    fullComposition:
      'Ferrous Ascorbate 30Mg + Folic Acid 140Mcg + Zinc Sulphate 22.5Mg/5Ml Suspension',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Nutritional Supplement',
    packaging: '200Ml',
    mrp: 190,
    imageUrl: '/productswebp/PRO-FC_SYP.webp',
    imageAlt:
      'PRO FC Ferrous Ascorbate, Folic Acid & Zinc Oral Suspension 200ml',
    visualAidUrl:
      '/visualaidswebp/pro-fc-iron-folic-acid-zinc-syrup-visualaid.webp',
    visualAidAlt: 'PRO FC - Ferrous Ascorbate + Folic Acid + Zinc Visual Aid',

    // SEO Optimization
    metaTitle:
      'PRO FC Suspension | Ferrous Ascorbate + Folic Acid + Zinc - Rapid Pharmaceuticals',
    metaDescription:
      'PRO FC oral iron suspension with Ferrous Ascorbate 30mg, Folic Acid 140mcg, and Zinc Sulphate 22.5mg for anemia treatment in children and adults. MRP ₹190.',
    keywords: [
      'pro fc syrup',
      'ferrous ascorbate suspension',
      'iron syrup',
      'folic acid zinc',
      'anemia syrup',
      'Rapid Pharmaceuticals',
    ],
    seoHeading: 'PRO FC: Ferrous Ascorbate, Folic Acid & Zinc Oral Suspension',

    // Detailed Information
    introduction:
      'PRO FC syrup is an iron and micronutrient supplement for treating anemia and supporting nutritional needs during pregnancy and recovery. Ferrous ascorbate provides a highly bioavailable form of iron for effective anemia treatment, while folic acid supports red blood cell production and fetal development. The addition of zinc enhances immune function and overall nutritional status. This makes PRO FC an ideal choice for individuals with iron deficiency anemia, pregnant women needing nutritional support, or those recovering from surgery or malnutrition, providing comprehensive micronutrient supplementation in a convenient syrup form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-PFC-SYP200',
    therapeutic:
      'Treatment of iron deficiency anemia and nutritional enhancement',
    indication:
      'Iron deficiency anemia, nutritional deficiency in growing children and pregnancy, post-operative convalescence',
    activeIngredient:
      'Elemental Iron (as Ferrous Ascorbate) 30mg + Folic Acid 140mcg + Zinc Sulphate 22.5mg per 5ml',
    strength: '30mg + 140mcg + 22.5mg per 5ml',
    dosage:
      'Children: 2.5-5 ml once or twice daily; Adults: 5-10 ml once or twice daily after meals, or as directed by physician',

    uses: [
      'Iron deficiency anemia treatment',
      'Pregnancy anemia prevention',
      'Post-operative recovery nutritional support',
      'Malnutrition and protein deficiency',
      'Immune system enhancement',
    ],
    sideEffects: [
      'Constipation or diarrhea',
      'Nausea',
      'Black stools (normal)',
      'Abdominal discomfort',
      'Allergic reactions (rare)',
    ],
    contraindications: [
      'Hemochromatosis, hemosiderosis',
      'Active peptic ulcer disease',
      'Non-iron deficiency anemias',
    ],
    safetyAdvice: [
      'Take with vitamin C for better absorption',
      'Avoid tea and coffee with dose',
      'May darken stools - this is normal',
      'Take 2 hours apart from other medicines',
      'Shake well before use',
      'Keep away from children (iron toxicity risk)',
    ],
    precautions: [
      'Shake bottle well before each use',
      'Take after meals to minimize gastrointestinal discomfort',
      'Keep out of reach of young children',
    ],

    storageConditions:
      'Store in a cool and dry place below 25°C. Protect from direct sunlight.',
    shelfLife: '18 months',

    avgRating: 4.6,
    reviewCount: 134,
    medicalCategory: 'Nutritional Supplements',
    authorName: 'Dr. Pooja Rao, Nutritionist',
    publicationDate: '2024-03-24',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is PRO FC syrup used for?',
        answer:
          'PRO FC syrup is an iron, folic acid, and zinc supplement used to treat nutritional deficiency anemias, especially in women, children, and during pregnancy.',
      },
      {
        question: 'How does PRO FC syrup compare to iron tablets?',
        answer:
          'PRO FC syrup offers a highly bioavailable liquid formulation (Ferrous Ascorbate), which is easier to digest and often causes less gastric irritation and constipation than traditional iron tablets.',
      },
      {
        question: 'Can it cause darkening of stools?',
        answer:
          'Yes, iron supplements naturally cause stools to turn black. This is standard and completely harmless.',
      },
      {
        question: 'Are there any food restrictions when taking PRO FC?',
        answer:
          'Yes, avoid taking it with tea, coffee, milk, or antacids, as they can significantly reduce iron absorption.',
      },
    ],
  },
  {
    name: 'CEFIMELT 1GM',
    slug: 'cefimelt-1gm-ceftriaxone-injection-antibiotic',
    composition: 'Ceftriaxone Sodium',
    fullComposition: 'Ceftriaxone Sodium Ip 1000Mg/Vial',
    category: 'Injections',
    therapeuticClass: 'Antibiotic',
    packaging: 'Single Vial',
    mrp: 71.8,
    imageUrl: '/productswebp/CEFIMELT-1GM.webp',
    imageAlt: 'CEFIMELT 1GM Ceftriaxone Sodium 1000mg Injection Vial',
    visualAidUrl:
      '/visualaidswebp/cefimelt-1gm-ceftriaxone-injection-antibiotic-visualaid.webp',
    visualAidAlt: 'CEFIMELT 1GM - Ceftriaxone Sodium Visual Aid',

    // SEO Optimization
    metaTitle:
      'CEFIMELT 1GM | Ceftriaxone 1000mg Injection - Rapid Pharmaceuticals',
    metaDescription:
      'CEFIMELT 1GM third-generation cephalosporin Ceftriaxone Sodium 1000mg sterile injection for meningitis, pneumonia, and severe bacterial infections. MRP ₹71.80.',
    keywords: [
      'cefimelt 1gm',
      'ceftriaxone injection',
      'ceftriaxone 1000mg',
      'broad spectrum antibiotic injection',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'CEFIMELT 1GM: Ceftriaxone Sodium 1000mg Sterile Powder for Injection',

    // Detailed Information
    introduction:
      'CEFIMELT 1GM is a third-generation cephalosporin injection for treating serious bacterial infections in hospitalized patients. Ceftriaxone sodium provides broad-spectrum antibacterial activity against a wide range of gram-positive and gram-negative pathogens, making it effective for treating severe infections such as sepsis, pneumonia, meningitis, and hospital-acquired infections. The single vial formulation allows for convenient dosing and administration in clinical settings. This makes CEFIMELT 1GM an ideal choice for healthcare providers seeking a potent and reliable antibiotic option for managing serious bacterial infections in hospitalized patients.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-CFM-1GM',
    therapeutic:
      'Broad-spectrum parenteral therapy for serious hospital and community-acquired bacterial infections',
    indication:
      'Bacterial meningitis, pneumonia, intra-abdominal sepsis, complicated urinary tract infections, bone and joint infections',
    activeIngredient: 'Ceftriaxone Sodium IP equivalent to Ceftriaxone 1000mg',
    strength: '1000mg per vial',
    dosage:
      '1g to 2g once daily (or in equally divided doses twice daily) administered IV slowly or deep IM after reconstitution, as directed by physician',

    uses: [
      'Serious gram-negative infections',
      'Hospital-acquired infections',
      'Sepsis and severe pneumonia',
      'Meningitis treatment',
      'Cardiac prosthesis endocarditis prophylaxis',
    ],
    sideEffects: [
      'Pain at injection site',
      'Phlebitis',
      'Diarrhea',
      'Nausea',
      'Allergic reactions (rare)',
    ],
    contraindications: [
      'Hypersensitivity to cephalosporins or beta-lactams',
      'Premature neonates or hyperbilirubinemic neonates',
      'Concomitant IV calcium solutions',
    ],
    safetyAdvice: [
      'For intravenous or intramuscular use',
      'Use under medical supervision only',
      'Reconstitute with sterile water',
      'Administer within specified time',
      'Monitor for hypersensitivity',
      'Check allergy history before administration',
    ],
    precautions: [
      'Reconstitute with sterile water for IV or lidocaine solution for IM use only',
      'Perform sensitivity test prior to administration',
      'Administer under medical supervision',
    ],

    storageConditions:
      'Store dry powder below 25°C. Protect from light. Reconstituted solutions should be used immediately.',
    shelfLife: '24 months',

    avgRating: 4.4,
    reviewCount: 147,
    medicalCategory: 'Antibiotics',
    authorName: 'Dr. Pooja Singh, Infectious Disease',
    publicationDate: '2024-02-20',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question:
          'When is the high-strength 1GM dose of CEFIMELT 1GM preferred?',
        answer: 'High-dose cephalosporin',
      },
      {
        question:
          'Is CEFIMELT 1GM effective in treating serious systemic infections?',
        answer: 'For moderate to serious infections',
      },
      {
        question:
          'Is CEFIMELT 1GM mainly reserved for hospital settings and clinical use?',
        answer: 'Often used in hospital settings',
      },
      {
        question:
          'Why is CEFIMELT 1GM administered via intravenous injection in a hospital setting?',
        answer: 'Injectable formulation',
      },
    ],
  },
  {
    name: 'METHYRAP PLUS',
    slug: 'methyrap-plus-methylcobalamin-injection-b-complex',
    composition: 'Methylcobalamin + Vitamin B6 + Niacinamide',
    fullComposition:
      'Methylcobalamin 1500 Mcg + Vitamin B6 100Mg + Niacinamide 100Mg',
    category: 'Injections',
    therapeuticClass: 'Nutritional Supplement',
    packaging: '1x2Ml Combination Pack',
    mrp: 85,
    imageUrl: '/productswebp/METHYRAP-PLUS_INJ.webp',
    imageAlt:
      'METHYRAP PLUS Methylcobalamin 1500mcg, Vitamin B6 & Niacinamide Injection 2ml',
    visualAidUrl:
      '/visualaidswebp/methyrap-plus-methylcobalamin-injection-b-complex-visualaid.webp',
    visualAidAlt:
      'METHYRAP PLUS - Methylcobalamin + Vitamin B6 + Niacinamide Visual Aid',

    // SEO Optimization
    metaTitle:
      'METHYRAP PLUS Injection | Methylcobalamin 1500mcg + B-Complex - Rapid Pharmaceuticals',
    metaDescription:
      'METHYRAP PLUS injection with Methylcobalamin 1500mcg, Vitamin B6 100mg, and Niacinamide 100mg for peripheral neuropathy and vitamin deficiencies. MRP ₹85.',
    keywords: [
      'methyrap plus injection',
      'methylcobalamin injection',
      'vitamin b12 injection',
      'neuropathy injection',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'METHYRAP PLUS: Methylcobalamin 1500mcg & B-Complex Injection for Neuropathy',

    // Detailed Information
    introduction:
      'METHYRAP PLUS is a B-complex injection for rapid correction of vitamin B deficiencies and neurotrophic support. Methylcobalamin provides active vitamin B12 for nerve health and red blood cell production, while vitamin B6 and niacinamide support energy metabolism and neurological function. This makes METHYRAP PLUS an ideal choice for individuals with vitamin B deficiencies, peripheral neuropathy, or those needing nutritional support for neurological disorders, providing comprehensive B-vitamin supplementation in a convenient injectable form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-MTR-INJ2ML',
    therapeutic:
      'Regeneration of injured peripheral nerves and treatment of severe vitamin B12 deficiencies',
    indication:
      'Diabetic peripheral neuropathy, megaloblastic anemia, sciatica, neuralgia, alcoholic neuropathy, B-complex deficiencies',
    activeIngredient:
      'Methylcobalamin 1500mcg + Pyridoxine HCl 100mg + Niacinamide 100mg per 2ml',
    strength: '1500mcg + 100mg + 100mg per 2ml',
    dosage:
      '2 ml administered intramuscularly or intravenously alternate days or as prescribed by physician',

    uses: [
      'Vitamin B12 deficiency treatment',
      'Neuropathic pain relief',
      'Neurological disorder support',
      'Fatigue and weakness',
      'Metabolic support',
    ],
    sideEffects: [
      'Injection site reactions',
      'Headache',
      'Nausea (rare)',
      'Dizziness (rare)',
      'Hypersensitivity (very rare)',
    ],
    contraindications: [
      'Hypersensitivity to cobalamin or any ingredient in formulation',
      'Early Leber’s hereditary optic neuropathy',
    ],
    safetyAdvice: [
      'Administer intramuscularly as prescribed',
      'Use under medical supervision',
      'Monitor injection site',
      'Report allergic reactions',
      'Store in cool place',
      'Use aseptic technique during injection',
    ],
    precautions: [
      'Administer slowly if given intravenously',
      'Discontinue if hypersensitivity allergic symptoms develop',
      'Use under clinical supervision',
    ],

    storageConditions:
      'Store protected from light and moisture at a temperature not exceeding 25°C. Do not freeze.',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 203,
    medicalCategory: 'Nutritional Supplements',
    authorName: 'Dr. Suresh Patel, Neurologist',
    publicationDate: '2024-04-03',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does METHYRAP PLUS help with Plus ingredients?',
        answer: 'Methyl B12 plus other neuro-protective vitamins',
      },
      {
        question: 'How does METHYRAP PLUS help with Nerve damage?',
        answer: 'Helpful for diabetic neuropathy',
      },
      {
        question: 'How does METHYRAP PLUS help with Energy boost?',
        answer: 'B12 improves energy and metabolism',
      },
      {
        question: 'How does METHYRAP PLUS help with Duration?',
        answer: 'Regular use for chronic neuropathy',
      },
    ],
  },
  {
    name: 'METHYRAP-P SR 75',
    slug: 'methyrap-p-sr-75-pregabalin-methylcobalamin-neuropathy',
    composition: 'Pregabalin + Methylcobalamin',
    fullComposition: 'Pregabalin 75 Mg SR + Methylcobalamin 750 Mcg',
    category: 'Tablets',
    therapeuticClass: 'Neuropathic Pain',
    packaging: '10x10 Alu Alu',
    mrp: 1900,
    imageUrl: '/productswebp/METHYRAP-P-SR-75.webp',
    imageAlt:
      'METHYRAP-P SR 75 Pregabalin 75mg SR and Methylcobalamin 750mcg Tablets',
    visualAidUrl:
      '/visualaidswebp/methyrap-p-sr-75-pregabalin-methylcobalamin-neuropathy-visualaid.webp',
    visualAidAlt: 'METHYRAP-P SR 75 - Pregabalin + Methylcobalamin Visual Aid',

    // SEO Optimization
    metaTitle:
      'METHYRAP-P SR 75 | Pregabalin 75mg SR + Methylcobalamin - Rapid Pharmaceuticals',
    metaDescription:
      'METHYRAP-P SR 75 sustained-release tablets with Pregabalin 75mg and Methylcobalamin 750mcg for neuropathic pain, sciatica, and fibromyalgia. MRP ₹1900.',
    keywords: [
      'methyrap p sr 75',
      'pregabalin methylcobalamin',
      'neuropathic pain',
      'sciatica relief',
      'nerve pain tablet',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'METHYRAP-P SR 75: Pregabalin 75mg SR & Methylcobalamin Sustained Release Tablets',

    // Detailed Information
    introduction:
      'METHYRAP-P SR 75 is a sustained-release formulation combining pregabalin with B12 for effective neuropathic pain management with neurological support. Pregabalin provides potent analgesic effects for neuropathic pain, while methylcobalamin supports nerve health and regeneration. This makes METHYRAP-P SR 75 an ideal choice for individuals suffering from neuropathic pain conditions such as diabetic peripheral neuropathy, post-herpetic neuralgia, or spinal cord injury pain, providing comprehensive symptom relief and neurological support in a convenient sustained-release tablet form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-MP-SR75',
    therapeutic: 'Management of peripheral neuropathic pain and nerve repair',
    indication:
      'Diabetic peripheral neuropathy, post-herpetic neuralgia, spinal nerve injury pain, fibromyalgia, sciatica',
    activeIngredient:
      'Pregabalin 75mg (Sustained Release) + Methylcobalamin 750mcg',
    strength: '75mg SR + 750mcg per tablet',
    dosage:
      'One tablet once daily at bedtime, or as directed by neurologist/physician',

    uses: [
      'Neuropathic pain relief',
      'Diabetic peripheral neuropathy',
      'Post-herpetic neuralgia',
      'Spinal cord injury pain',
      'Neurological support',
    ],
    sideEffects: [
      'Dizziness',
      'Drowsiness',
      'Weight gain',
      'Peripheral edema',
      'Blurred vision (rare)',
    ],
    contraindications: [
      'Hypersensitivity to pregabalin or methylcobalamin',
      'Severe congestive heart failure',
    ],
    safetyAdvice: [
      'Do not crush or chew SR tablet',
      'May impair driving ability',
      'Report significant weight gain',
      'Monitor renal function',
      'Gradual dose reduction needed when stopping',
      'Avoid alcohol',
    ],
    precautions: [
      'May cause dizziness or somnolence; avoid operating heavy machinery',
      'Do not discontinue abruptly; taper gradually under medical advice',
      'Swallow whole without crushing or chewing',
    ],

    storageConditions:
      'Store in a cool, dry place below 25°C. Protect from moisture and direct light.',
    shelfLife: '24 months',

    avgRating: 4.8,
    reviewCount: 231,
    medicalCategory: 'Neuropathic Pain',
    authorName: 'Dr. Vikram Thakur, Neuropathy Specialist',
    publicationDate: '2024-05-20',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question:
          'What is the role of the Paracetamol (P) component in METHYRAP-P SR 75?',
        answer: 'Pregabalin for neuropathic pain',
      },
      {
        question: 'How does METHYRAP-P SR 75 help with SR formulation?',
        answer: 'Sustained release for consistent effect',
      },
      {
        question:
          'What specific types of neuropathy does METHYRAP-P SR 75 treat?',
        answer: 'Diabetic, peripheral, post-herpetic',
      },
      {
        question: 'How quickly does METHYRAP-P SR 75 start showing results?',
        answer: '1-2 weeks for initial relief',
      },
    ],
  },
  {
    name: 'RAPMOX CV',
    slug: 'rapmox-cv-amoxicillin-clavulanic-acid-powder',
    composition: 'Amoxycillin + Clavulanic Acid',
    fullComposition: 'Amoxycillin 200mg + Clavulanic Acid 28.5mg',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Antibiotic',
    packaging: '30Ml With Water',
    mrp: 69.21,
    imageUrl: '/productswebp/RAPMOX-CV-DRY.webp',
    imageAlt:
      'RAPMOX CV Amoxicillin and Clavulanic Acid Pediatric Dry Syrup 30ml',
    visualAidUrl:
      '/visualaidswebp/rapmox-cv-amoxicillin-clavulanic-acid-powder-visualaid.webp',
    visualAidAlt: 'RAPMOX CV - Amoxycillin + Clavulanic Acid Visual Aid',

    // SEO Optimization
    metaTitle:
      'RAPMOX CV Dry Syrup | Amoxicillin + Clavulanic Acid - Rapid Pharmaceuticals',
    metaDescription:
      'RAPMOX CV pediatric dry syrup with Amoxicillin 200mg and Clavulanic Acid 28.5mg/5ml for resistant pediatric bacterial infections. MRP ₹69.21.',
    keywords: [
      'rapmox cv dry syrup',
      'amoxicillin clavulanic acid syrup',
      'pediatric antibiotic syrup',
      'amox clav suspension',
      'Rapid Pharmaceuticals',
    ],
    seoHeading: 'RAPMOX CV: Amoxicillin & Clavulanic Acid Pediatric Dry Syrup',

    // Detailed Information
    introduction:
      'RAPMOX CV is a pediatric antibiotic suspension combining amoxicillin with beta-lactamase inhibitor for treating resistant bacterial infections in children. Amoxicillin provides broad-spectrum antibacterial activity, while clavulanic acid inhibits beta-lactamase enzymes produced by resistant bacteria, enhancing the antibiotic’s effectiveness. This makes RAPMOX CV an ideal choice for treating common pediatric infections such as respiratory tract infections, urinary tract infections, skin infections, and otitis media, providing effective symptom relief and bacterial eradication in a child-friendly syrup form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-RMX-DS30',
    therapeutic:
      'Treatment of beta-lactamase producing bacterial infections in children',
    indication:
      'Pediatric otitis media, acute sinusitis, tonsillitis, bronchopneumonia, urinary and skin infections',
    activeIngredient:
      'Amoxicillin Trihydrate equivalent to Amoxicillin 200mg + Potassium Clavulanate equivalent to Clavulanic Acid 28.5mg per 5ml',
    strength: '200mg + 28.5mg per 5ml',
    dosage:
      '25-45 mg/kg/day (based on amoxicillin component) in two divided doses every 12 hours with meals, or as directed by pediatrician',

    uses: [
      'Pediatric respiratory tract infections',
      'Resistant bacterial infections in children',
      'Urinary tract infections',
      'Skin and soft tissue infections',
      'Otitis media and ear infections',
    ],
    sideEffects: [
      'Diarrhea (common)',
      'Nausea and vomiting',
      'Rash',
      'Allergic reactions',
      'Abdominal pain',
    ],
    contraindications: [
      'Hypersensitivity to penicillins or clavulanate',
      'History of amoxicillin-clavulanate associated jaundice or hepatic impairment',
    ],
    safetyAdvice: [
      'Shake well before use',
      'Measure dose with provided cup',
      'Complete full antibiotic course',
      'Take with or without food',
      'Refrigerate after mixing if instructed',
      'Report severe diarrhea',
    ],
    precautions: [
      'Administer at the start of a meal to enhance absorption and reduce GI upset',
      'Reconstitute only with sterile water provided',
      'Keep reconstituted suspension in refrigerator and use within 7 days',
    ],

    storageConditions:
      'Store dry powder in a cool, dry place below 25°C. After reconstitution, store between 2°C and 8°C in a refrigerator and use within 7 days.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 142,
    medicalCategory: 'Antibiotics',
    authorName: 'Dr. Anjali Rao, Pediatrician',
    publicationDate: '2024-04-05',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is RAPMOX CV used for?',
        answer:
          'RAPMOX CV is a pediatric antibiotic suspension containing Amoxicillin and Clavulanic Acid, used to treat bacterial infections of the ear, nose, throat, chest, skin, and urinary tract in children.',
      },
      {
        question: 'How do I prepare the suspension?',
        answer:
          'Slowly add sterile water up to the ring mark on the bottle, shake the bottle vigorously, and let it stand. Re-adjust volume if needed and use the prepared suspension within 7-10 days.',
      },
      {
        question: 'Should I store RAPMOX CV in the fridge?',
        answer:
          'Yes, once mixed with water, the reconstituted suspension must be stored in the refrigerator (2-8°C) and kept out of the freezer.',
      },
      {
        question: 'Should my child complete the full course?',
        answer:
          'Yes, always complete the entire antibiotic course prescribed by your pediatrician, even if your child feels better after a few days, to prevent bacterial resistance.',
      },
    ],
  },
  {
    name: 'PICOFIX-PLUS',
    slug: 'picofix-plus-laxative-picosulfate-liquid-paraffin',
    composition: 'Sodium Picosulfate + Liquid Paraffin + Milk of Magnesia',
    fullComposition:
      'Sodium Picosulfate 3.33mg + Liquid Paraffin 1.25mg + Milk of Magnesia 3.75ml/15Ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Gastrointestinal',
    packaging: '170ml',
    mrp: 175,
    imageUrl: '/productswebp/PICOFIX-PLUS.webp',
    imageAlt:
      'PICOFIX-PLUS Sodium Picosulfate, Liquid Paraffin & Milk of Magnesia Laxative 170ml',
    visualAidUrl:
      '/visualaidswebp/picofix-plus-laxative-picosulfate-liquid-paraffin-visualaid.webp',
    visualAidAlt:
      'PICOFIX-PLUS - Sodium Picosulfate + Liquid Paraffin + Milk of Magnesia Visual Aid',

    // SEO Optimization
    metaTitle:
      'PICOFIX-PLUS | Triple Action Laxative Emulsion - Rapid Pharmaceuticals',
    metaDescription:
      'PICOFIX-PLUS laxative emulsion with Sodium Picosulfate, Liquid Paraffin, and Milk of Magnesia for chronic constipation and bowel clearance. MRP ₹175.',
    keywords: [
      'picofix plus',
      'laxative syrup',
      'sodium picosulfate',
      'liquid paraffin',
      'milk of magnesia',
      'constipation relief',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'PICOFIX-PLUS: Triple-Action Laxative Suspension for Constipation Relief',

    // Detailed Information
    introduction:
      'PICOFIX-PLUS is a gentle laxative syrup combining stimulant and osmotic agents with stool softeners for effective constipation relief without straining. Sodium picosulfate stimulates bowel movements, while liquid paraffin and milk of magnesia soften stools and draw water into the intestines, making it easier to pass stools without discomfort. This makes PICOFIX-PLUS an ideal choice for individuals seeking relief from constipation due to various causes such as dietary changes, medication side effects, or post-operative recovery, providing effective and gentle relief in a convenient syrup form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-PCF-PLS170',
    therapeutic:
      'Gentle, predictable relief of chronic and acute constipation and bowel preparation',
    indication:
      'Short-term relief of severe or chronic constipation, painful anorectal conditions (piles, fissures), pre-diagnostic bowel evacuation',
    activeIngredient:
      'Sodium Picosulfate 3.33mg + Liquid Paraffin 1.25ml + Magnesium Hydroxide (Milk of Magnesia) 3.75ml per 15ml',
    strength: '3.33mg + 1.25ml + 3.75ml per 15ml',
    dosage:
      'Adults: 10-15 ml at bedtime with a glass of water; Children (over 5 years): 5 ml at bedtime, or as directed by physician',

    uses: [
      'Constipation relief',
      'Pre-operative bowel preparation',
      'Gentle stool softening',
      'Hemorrhoid relief support',
      'Post-operative constipation',
    ],
    sideEffects: [
      'Abdominal cramping',
      'Diarrhea (excessive use)',
      'Nausea',
      'Flatulence',
      'Electrolyte imbalance (long-term use)',
    ],
    contraindications: [
      'Acute abdominal surgery, intestinal obstruction, undiagnosed abdominal pain',
      'Severe dehydration',
    ],
    safetyAdvice: [
      'Take with adequate water',
      'Not for long-term use without medical advice',
      'Do not use if abdominal pain present',
      'Measure dose carefully',
      'Results usually within 6-24 hours',
      'Store at room temperature',
    ],
    precautions: [
      'Shake well before use',
      'Drink plenty of water throughout the day',
      'Not recommended for prolonged continuous use without medical advice',
    ],

    storageConditions:
      'Store in a cool, dry place below 25°C. Protect from direct sunlight. Do not freeze.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 158,
    medicalCategory: 'Gastrointestinal',
    authorName: 'Dr. Neeta Deshmukh, Nutritionist',
    publicationDate: '2024-03-08',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does PICOFIX-PLUS help with Constipation relief?',
        answer: 'Natural ingredients for gentle relief',
      },
      {
        question: 'How does PICOFIX-PLUS help with Safe children?',
        answer: 'Mild formulation for children acceptable',
      },
      {
        question:
          'Is there a risk of PICOFIX-PLUS becoming habit-forming or addictive?',
        answer: 'Non-addictive, safe long-term',
      },
      {
        question: 'How frequently should PICOFIX-PLUS be taken?',
        answer: 'As needed, typically 1-2 times daily',
      },
    ],
  },
  {
    name: 'RAPICITA 10',
    slug: 'rapicita-10-escitalopram-antidepressant-ssri',
    composition: 'Escitalopram Oxalate',
    fullComposition: 'Escitalopram Oxalate 10mg',
    category: 'Tablets',
    therapeuticClass: 'Psychiatric',
    packaging: '10x10 Blister',
    mrp: 1100,
    imageUrl: '/productswebp/RAPICITA-10.webp',
    imageAlt: 'RAPICITA 10 Escitalopram Oxalate 10mg Film-Coated Tablets',
    visualAidUrl:
      '/visualaidswebp/rapicita-10-escitalopram-antidepressant-ssri-visualaid.webp',
    visualAidAlt: 'RAPICITA 10 - Escitalopram Oxalate Visual Aid',

    // SEO Optimization
    metaTitle:
      'RAPICITA 10 | Escitalopram 10mg Antidepressant - Rapid Pharmaceuticals',
    metaDescription:
      'RAPICITA 10 tablets with Escitalopram Oxalate 10mg SSRI for major depressive disorder, generalized anxiety disorder, and panic disorder. MRP ₹1100.',
    keywords: [
      'rapicita 10',
      'escitalopram 10mg',
      'antidepressant tablet',
      'anxiety relief',
      'ssri medication',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'RAPICITA 10: Escitalopram Oxalate 10mg Tablets for Depression & Anxiety',

    // Detailed Information
    introduction:
      'RAPICITA 10 is an SSRI antidepressant for treating major depression, anxiety disorders, and panic disorder with good tolerability. Escitalopram works by increasing serotonin levels in the brain, which helps improve mood and reduce anxiety. This makes RAPICITA 10 an ideal choice for individuals seeking effective relief from symptoms of depression and anxiety, providing comprehensive symptom management and improved quality of life in a convenient tablet form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-RPC-10',
    therapeutic:
      'Treatment of major depressive disorder and generalized anxiety disorder',
    indication:
      'Major depressive episodes, generalized anxiety disorder (GAD), panic disorder with or without agoraphobia, social anxiety disorder',
    activeIngredient: 'Escitalopram Oxalate equivalent to Escitalopram 10mg',
    strength: '10mg',
    dosage:
      '10 mg once daily, in the morning or evening with or without food; may be increased to 20 mg daily as directed by psychiatrist',

    uses: [
      'Major depression treatment',
      'Generalized anxiety disorder',
      'Panic disorder management',
      'Social anxiety disorder',
      'Obsessive-compulsive disorder support',
    ],
    sideEffects: [
      'Sexual dysfunction',
      'Nausea',
      'Insomnia or drowsiness',
      'Headache',
      'Weight changes',
    ],
    contraindications: [
      'Hypersensitivity to escitalopram',
      'Concomitant use of monoamine oxidase inhibitors (MAOIs)',
      'Known QT interval prolongation',
    ],
    safetyAdvice: [
      'Take at same time daily',
      'Results may take 2-4 weeks',
      'Do not stop abruptly - gradual tapering required',
      'Avoid alcohol',
      'Report suicidal thoughts immediately',
      'Regular follow-up with psychiatrist advised',
    ],
    precautions: [
      'Do not stop taking medication abruptly',
      'Monitor mood and behavioral changes during initial weeks',
      'Consult psychiatrist before adjusting dosage',
    ],

    storageConditions:
      'Store in a cool, dry place below 25°C. Protect from moisture and light.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 182,
    medicalCategory: 'Psychiatric',
    authorName: 'Dr. Harish Malhotra, Psychiatrist',
    publicationDate: '2024-04-12',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is RAPICITA 10 used for?',
        answer:
          'RAPICITA 10 contains Escitalopram, which is used to treat major depressive disorder, generalized anxiety disorder, and panic disorder.',
      },
      {
        question: 'How long does it take for RAPICITA 10 to work?',
        answer:
          'It typically takes 2 to 4 weeks to start feeling the full benefits of RAPICITA 10, though some improvement may be noticed earlier.',
      },
      {
        question: 'Can I stop taking RAPICITA 10 suddenly?',
        answer:
          'No, you should not stop taking RAPICITA 10 abruptly as it can cause withdrawal symptoms. Always consult your doctor for a gradual tapering schedule.',
      },
      {
        question: 'What is the best time to take RAPICITA 10?',
        answer:
          'It can be taken with or without food, usually once daily in the morning or evening. It is best to take it at the same time each day.',
      },
    ],
  },
  {
    name: 'UTERAP',
    slug: 'uterap-ayurvedic-herbal-women-health-tonic',
    composition: 'Ayurvedic Uterine Tonic',
    fullComposition: 'Ayurvedic Uterine Tonic (Herbal blend)',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Gynaecological',
    packaging: '200ml',
    mrp: 190,
    imageUrl: '/productswebp/UTERAP.webp',
    imageAlt: 'UTERAP Ayurvedic Herbal Uterine Health Tonic Syrup 200ml',
    visualAidUrl:
      '/visualaidswebp/uterap-ayurvedic-herbal-women-health-tonic-visualaid.webp',
    visualAidAlt: 'UTERAP - Ayurvedic Uterine Tonic Visual Aid',

    // SEO Optimization
    metaTitle:
      'UTERAP | Ayurvedic Uterine Health Tonic - Rapid Pharmaceuticals',
    metaDescription:
      'UTERAP Ayurvedic uterine tonic formulated with herbal extracts like Ashok, Lodhra, and Shatavari for menstrual regularity and female wellness. MRP ₹190.',
    keywords: [
      'uterap',
      'uterine tonic',
      'ayurvedic women health',
      'menstrual irregularity',
      'herbal tonic',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'UTERAP: Ayurvedic Herbal Uterine Tonic for Women’s Health & Hormonal Balance',

    // Detailed Information
    introduction:
      "UTERAP is a traditional Ayurvedic uterine tonic formulated to support women's reproductive health and hormonal balance during various life stages. This herbal blend contains ingredients known for their potential benefits in regulating the menstrual cycle, supporting uterine health, and alleviating pre-menstrual symptoms. UTERAP is designed to provide natural support for women's reproductive wellness, making it an ideal choice for individuals seeking holistic care for menstrual health, fertility support, and general reproductive well-being in a convenient tonic form.",

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-UTR-200',
    therapeutic:
      'Herbal uterine tonic for menstrual cycle regulation and reproductive wellness',
    indication:
      'Irregular menstruation, dysmenorrhea, menorrhagia, leucorrhea, premenstrual syndrome (PMS), general female debility',
    activeIngredient:
      'Standardized Ayurvedic Extracts of Ashok Chaal, Lodhra, Shatavari, Dashmool, and Ashwagandha',
    strength: '200ml Herbal Syrup',
    dosage:
      '10-15 ml twice daily after meals with warm water, or as recommended by Ayurvedic practitioner',

    uses: [
      'Menstrual cycle regulation',
      'Uterine health support',
      'Pre-menstrual symptom relief',
      'Fertility support',
      'General reproductive wellness',
    ],
    sideEffects: [
      'Mild gastrointestinal upset (rare)',
      'Allergic reactions to herbal components (rare)',
      'Headache (rare)',
      'Diarrhea (rare)',
      'Nausea (rare)',
    ],
    contraindications: [
      'Do not use during pregnancy',
      'Hypersensitivity to any herbal ingredient',
    ],
    safetyAdvice: [
      'Shake well before each use',
      'Take with food or as directed',
      'Not during pregnancy without medical consultation',
      'May interact with hormonal medications',
      'Avoid if allergic to any herbal components',
      'Store away from light and heat',
    ],
    precautions: [
      'Shake well before use',
      'Consume regularly for at least 3 months for optimal hormonal balance',
      'Consult physician if irregular bleeding persists',
    ],

    storageConditions:
      'Store in a cool, dry and dark place. Keep away from direct sunlight and heat.',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 194,
    medicalCategory: 'Gynaecological',
    authorName: 'Dr. Meera Sharma, Gynecologist',
    publicationDate: '2024-05-25',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does UTERAP help with Women health?',
        answer: 'Supports uterine and reproductive health',
      },
      {
        question:
          'Is UTERAP effective in providing fast relief from menstrual cramps?',
        answer: 'Helps with cramping and discomfort',
      },
      {
        question: 'How does UTERAP support reproductive health and fertility?',
        answer: 'May support reproductive wellness',
      },
      {
        question: 'Is UTERAP a completely natural, plant-based formulation?',
        answer: 'Natural ingredients formulation',
      },
    ],
  },
  {
    name: 'CITRARAP',
    slug: 'citrarap-disodium-hydrogen-citrate-uric-acid',
    composition: 'Disodium Hydrogen Citrate',
    fullComposition: 'Disodium Hydrogen Citrate 1.25g/5ml',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Gastrointestinal',
    packaging: '100ml',
    mrp: 125,
    imageUrl: '/productswebp/CITRARAP.webp',
    imageAlt:
      'CITRARAP Disodium Hydrogen Citrate 1.25g/5ml Urinary Alkalinizer Syrup 100ml',
    visualAidUrl:
      '/visualaidswebp/citrarap-disodium-hydrogen-citrate-uric-acid-visualaid.webp',
    visualAidAlt: 'CITRARAP - Disodium Hydrogen Citrate Visual Aid',

    // SEO Optimization
    metaTitle:
      'CITRARAP | Disodium Hydrogen Citrate 1.25g/5ml Syrup - Rapid Pharmaceuticals',
    metaDescription:
      'CITRARAP systemic urinary alkalinizer syrup containing Disodium Hydrogen Citrate 1.25g/5ml for burning micturition, gout, and kidney stones. MRP ₹125.',
    keywords: [
      'citrarap',
      'disodium hydrogen citrate',
      'urinary alkalinizer',
      'burning micturition',
      'kidney stone syrup',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'CITRARAP: Disodium Hydrogen Citrate 1.25g/5ml Urinary Alkalinizer Solution',

    // Detailed Information
    introduction:
      'CITRARAP is a pH buffer solution used for treating acidic urine and supporting urinary tract health, particularly useful in preventing kidney stones. Disodium hydrogen citrate works by alkalinizing the urine, which can help prevent the formation of uric acid and calcium oxalate stones, as well as providing relief from urinary tract irritation. This makes CITRARAP an ideal choice for individuals seeking to manage acidic urine, prevent kidney stone formation, or support overall urinary tract health in a convenient syrup form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-CTR-100',
    therapeutic:
      'Urinary alkalinization and treatment of painful burning micturition and hyperuricemia',
    indication:
      'Burning micturition (dysuria), urinary tract infections adjunctive relief, uric acid kidney stones, gout management',
    activeIngredient: 'Disodium Hydrogen Citrate 1.25g per 5ml',
    strength: '1.25g/5ml',
    dosage:
      'Adults: 10-15 ml diluted in a full glass of water three times daily after meals; Children: 5 ml diluted in water twice daily',

    uses: [
      'Urinary pH neutralization',
      'Kidney stone prevention',
      'Uric acid crystallization prevention',
      'UTI supportive treatment',
      'Post-urologic procedure care',
    ],
    sideEffects: [
      'Nausea and vomiting',
      'Gastrointestinal upset',
      'Diarrhea',
      'Alkalosis (with excessive doses)',
      'Electrolyte imbalance',
    ],
    contraindications: [
      'Severe renal impairment with oliguria or azotemia',
      'Hyperkalemia, untreated Addison’s disease',
      'Severe sodium restriction diet',
    ],
    safetyAdvice: [
      'Take with adequate water (200ml)',
      "Follow doctor's recommendations on dosage",
      'Do not exceed recommended daily dose',
      'Monitor urine pH as directed',
      'Report persistent symptoms',
      'Store in cool, dry place',
    ],
    precautions: [
      'Always dilute in a full glass of water before drinking to avoid gastric irritation',
      'Maintain generous daily fluid intake',
      'Monitor urinary pH during extended therapy',
    ],

    storageConditions:
      'Store in a cool, dry place below 25°C. Protect from direct sunlight.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 165,
    medicalCategory: 'Urology',
    authorName: 'Dr. Arun Kapoor, Urologist',
    publicationDate: '2024-03-18',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does CITRARAP help with UTI prevention?',
        answer: 'Citrate compounds for urinary alkalinity',
      },
      {
        question:
          'Does taking CITRARAP help in dissolving or preventing kidney stones?',
        answer: 'May help prevent stone formation',
      },
      {
        question:
          'Can CITRARAP be used as an alternative to cranberry supplements?',
        answer: 'Similar mechanism to cranberry products',
      },
      {
        question:
          'Why is maintaining high hydration important while taking CITRARAP?',
        answer: 'Combine with adequate water intake',
      },
    ],
  },
  {
    name: 'OFLARAP OZ',
    slug: 'oflarap-oz-ofloxacin-ornidazole-antibiotic',
    composition: 'Ofloxacin + Ornidazole',
    fullComposition: 'Ofloxacin 200mg + Ornidazole 500mg',
    category: 'Tablets',
    therapeuticClass: 'Antibiotic',
    packaging: '10x10 Blister',
    mrp: 1100,
    imageUrl: '/productswebp/OFLARAP-OZ.webp',
    imageAlt: 'OFLARAP OZ Ofloxacin 200mg & Ornidazole 500mg Tablets',
    visualAidUrl:
      '/visualaidswebp/oflarap-oz-ofloxacin-ornidazole-antibiotic-visualaid.webp',
    visualAidAlt: 'OFLARAP OZ - Ofloxacin + Ornidazole Visual Aid',

    // SEO Optimization
    metaTitle:
      'OFLARAP OZ | Ofloxacin 200mg + Ornidazole 500mg - Rapid Pharmaceuticals',
    metaDescription:
      'OFLARAP OZ tablets combining Ofloxacin 200mg and Ornidazole 500mg for gastrointestinal infections, amoebiasis, diarrhea, and pelvic infections. MRP ₹1100.',
    keywords: [
      'oflarap oz',
      'ofloxacin ornidazole',
      'antibiotic for diarrhea',
      'amoebiasis tablet',
      'gastrointestinal infection',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'OFLARAP OZ: Ofloxacin 200mg & Ornidazole 500mg Tablets for GI Infections',

    // Detailed Information
    introduction:
      "OFLARAP OZ is a combination antibiotic for treating mixed bacterial and parasitic infections, particularly effective for gastrointestinal and genitourinary infections. Ofloxacin provides broad-spectrum antibacterial activity, while ornidazole offers potent antiprotozoal effects, making this combination ideal for treating infections such as traveler's diarrhea, bacterial dysentery, urinary tract infections, and gynecological infections. This makes OFLARAP OZ an effective choice for healthcare providers seeking a comprehensive antibiotic option for managing complex infections in various clinical settings.",

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-OFL-OZ',
    therapeutic:
      'Treatment of mixed aerobic and anaerobic gastrointestinal and pelvic bacterial infections',
    indication:
      'Acute bacterial diarrhea, amoebic dysentery, dental infections, gynecological infections, mixed intra-abdominal infections',
    activeIngredient: 'Ofloxacin 200mg + Ornidazole 500mg',
    strength: '200mg + 500mg per tablet',
    dosage:
      'One tablet twice daily after meals for 3 to 5 days, or as directed by physician',

    uses: [
      "Traveler's diarrhea treatment",
      'Bacterial dysentery',
      'Urinary tract infections',
      'Gynecological infections',
      'Mixed bacterial-parasitic infections',
    ],
    sideEffects: [
      'Gastrointestinal disturbance',
      'Nausea and vomiting',
      'Diarrhea',
      'Dizziness',
      'Headache',
    ],
    contraindications: [
      'Hypersensitivity to fluoroquinolones or nitroimidazoles',
      'History of tendinitis or tendon rupture',
      'Epilepsy or CNS disorders',
    ],
    safetyAdvice: [
      'Take with food to minimize GI upset',
      'Complete full course even if better',
      'Stay well hydrated',
      'Avoid alcohol during treatment',
      'Use sunscreen (photosensitivity risk)',
      'Report severe diarrhea or black stools',
    ],
    precautions: [
      'Complete the full course of treatment',
      'Avoid alcohol consumption during treatment and for 48 hours after stopping',
      'Avoid excessive exposure to direct sunlight',
    ],

    storageConditions:
      'Store in a cool, dry place below 25°C. Protect from direct light and moisture.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 189,
    medicalCategory: 'Antibiotics',
    authorName: 'Dr. Sonia Desai, Infection Medicine',
    publicationDate: '2024-04-20',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does OFLARAP OZ help with OZ combination?',
        answer: 'Ofloxacin plus additional antimicrobial',
      },
      {
        question:
          'Does OFLARAP OZ provide broad-spectrum coverage against bacterial infections?',
        answer: 'Covers variety of bacterial infections',
      },
      {
        question:
          'Are there any specific warnings associated with fluoroquinolone use in OFLARAP OZ?',
        answer: 'Second or third-line for resistant infections',
      },
      {
        question: 'What is the general safety profile of OFLARAP OZ?',
        answer: 'Generally well-tolerated antibiotic',
      },
    ],
  },
  {
    name: 'PREDIRAP 4',
    slug: 'predirap-4-methylprednisolone-corticosteroid',
    composition: 'Methylprednisolone',
    fullComposition: 'Methylprednisolone 4mg',
    category: 'Tablets',
    therapeuticClass: 'Steroid',
    packaging: '10x10 Alu Alu',
    mrp: 650,
    imageUrl: '/productswebp/PREDIRAP-4.webp',
    imageAlt: 'PREDIRAP 4 Methylprednisolone 4mg Corticosteroid Tablets',
    visualAidUrl:
      '/visualaidswebp/predirap-4-methylprednisolone-corticosteroid-visualaid.webp',
    visualAidAlt: 'PREDIRAP 4 - Methylprednisolone Visual Aid',

    // SEO Optimization
    metaTitle:
      'PREDIRAP 4 | Methylprednisolone 4mg Tablets - Rapid Pharmaceuticals',
    metaDescription:
      'PREDIRAP 4 corticosteroid tablets with Methylprednisolone 4mg for severe inflammatory disorders, arthritis, asthma, and allergic conditions. MRP ₹650.',
    keywords: [
      'predirap 4',
      'methylprednisolone 4mg',
      'corticosteroid tablet',
      'anti inflammatory steroid',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'PREDIRAP 4: Methylprednisolone 4mg Anti-Inflammatory Corticosteroid Tablets',

    // Detailed Information
    introduction:
      'PREDIRAP 4 is a systemic corticosteroid for treating various inflammatory and autoimmune conditions with intermediate duration of action. Methylprednisolone provides potent anti-inflammatory and immunosuppressive effects, making it effective for managing conditions such as rheumatoid arthritis, allergic reactions, respiratory inflammation, and autoimmune diseases. This makes PREDIRAP 4 an ideal choice for healthcare providers seeking a reliable corticosteroid option for controlling inflammation and modulating immune responses in a convenient tablet form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-PRD-4',
    therapeutic: 'Systemic anti-inflammatory and immunosuppressive therapy',
    indication:
      'Rheumatoid arthritis, severe allergic reactions, bronchial asthma, systemic lupus erythematosus (SLE), dermatological inflammations',
    activeIngredient: 'Methylprednisolone IP 4mg',
    strength: '4mg',
    dosage:
      '4 mg to 16 mg daily as a single dose or divided doses, strictly as prescribed by physician',

    uses: [
      'Inflammatory disorders',
      'Autoimmune disease management',
      'Rheumatoid arthritis',
      'Allergic reactions (severe)',
      'Respiratory inflammation',
    ],
    sideEffects: [
      'Increased appetite',
      'Insomnia',
      'Mood changes',
      'Hypertension',
      'Immunosuppression',
    ],
    contraindications: [
      'Systemic fungal infections',
      'Known hypersensitivity to methylprednisolone',
      'Administration of live vaccines while on immunosuppressive doses',
    ],
    safetyAdvice: [
      'Take with food',
      'Do not stop abruptly - gradual tapering required',
      'Monitor blood pressure regularly',
      'Adequate calcium and vitamin D intake',
      'Avoid live vaccines',
      'Report infections immediately',
    ],
    precautions: [
      'Take with food or milk to minimize gastric irritation',
      'Do not discontinue medication abruptly; taper dose gradually under medical supervision',
      'Monitor blood pressure, blood glucose, and bone density on long-term therapy',
    ],

    storageConditions:
      'Store in a cool and dry place below 25°C. Protect from moisture and light.',
    shelfLife: '24 months',

    avgRating: 4.4,
    reviewCount: 172,
    medicalCategory: 'Steroids',
    authorName: 'Dr. Rajesh Dixit, Rheumatologist',
    publicationDate: '2024-02-14',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is PREDIRAP 4 used for?',
        answer:
          'PREDIRAP 4 contains Methylprednisolone, a corticosteroid used to treat inflammatory conditions, severe allergies, asthma, and autoimmune diseases.',
      },
      {
        question: 'Does PREDIRAP 4 affect blood sugar levels?',
        answer:
          'Yes, corticosteroids like PREDIRAP 4 can increase blood sugar levels. Diabetic patients should monitor their blood glucose closely.',
      },
      {
        question: 'Should PREDIRAP 4 be taken with food?',
        answer:
          'Yes, take it with food or milk to prevent gastrointestinal irritation and stomach upset.',
      },
      {
        question: 'What are the precautions for long-term use?',
        answer:
          'Long-term use requires monitoring of blood pressure, bone density, and eye health. Calcium and vitamin D supplementation is often recommended.',
      },
    ],
  },
  {
    name: 'FEBURAP 40',
    slug: 'feburap-40-febuxostat-gout-uric-acid',
    composition: 'Febuxostat',
    fullComposition: 'Febuxostat 40mg',
    category: 'Tablets',
    therapeuticClass: 'Gout Management',
    packaging: '10x10 Alu Alu',
    mrp: 1100,
    imageUrl: '/productswebp/FEBURAP-40.webp',
    imageAlt: 'FEBURAP 40 Febuxostat 40mg Tablets for Chronic Gout',
    visualAidUrl:
      '/visualaidswebp/feburap-40-febuxostat-gout-uric-acid-visualaid.webp',
    visualAidAlt: 'FEBURAP 40 - Febuxostat Visual Aid',

    // SEO Optimization
    metaTitle:
      'FEBURAP 40 | Febuxostat 40mg Gout Treatment - Rapid Pharmaceuticals',
    metaDescription:
      'FEBURAP 40 tablets with Febuxostat 40mg potent xanthine oxidase inhibitor for lowering uric acid levels in chronic gout and hyperuricemia. MRP ₹1100.',
    keywords: [
      'feburap 40',
      'febuxostat 40mg',
      'gout medication',
      'uric acid lowering',
      'hyperuricemia treatment',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'FEBURAP 40: Febuxostat 40mg Tablets for Hyperuricemia & Chronic Gout',

    // Detailed Information
    introduction:
      'FEBURAP 40 is a selective xanthine oxidase inhibitor for chronic uric acid reduction and long-term prevention of gout attacks. Febuxostat works by inhibiting the enzyme responsible for uric acid production, effectively lowering serum urate levels and preventing the formation of urate crystals that cause gout flares. This makes FEBURAP 40 an ideal choice for individuals with chronic gout or hyperuricemia who require long-term management to reduce the frequency and severity of gout attacks, providing effective uric acid control in a convenient tablet form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-FBR-40',
    therapeutic:
      'Chronic management of hyperuricemia and prevention of gout flare-ups',
    indication:
      'Chronic hyperuricemia in adult patients with gout, prevention of recurrent gouty arthritis attacks',
    activeIngredient: 'Febuxostat 40mg',
    strength: '40mg',
    dosage:
      'One tablet (40mg) once daily with or without food; may be increased to 80mg daily if uric acid target is not reached after 2-4 weeks',

    uses: [
      'Chronic gout prevention',
      'Uric acid reduction',
      'Hyperuricemia management',
      'Prevention of urate crystal deposition',
      'Gout flare reduction during therapy',
    ],
    sideEffects: [
      'Liver enzyme elevation',
      'Gastrointestinal upset',
      'Rash',
      'Headache',
      'Acute gout flare (initial treatment)',
    ],
    contraindications: [
      'Hypersensitivity to febuxostat',
      'Concurrent treatment with azathioprine or mercaptopurine',
    ],
    safetyAdvice: [
      'Requires regular liver function monitoring',
      'Prophylactic colchicine initially recommended',
      'Continue during gout attacks',
      'Target serum urate level: <6mg/dL',
      'Adequate hydration important',
      'Avoid abrupt discontinuation',
    ],
    precautions: [
      'Not recommended during an acute gout flare-up; initiate after attack has resolved',
      'Monitor serum uric acid levels periodically',
      'Consult physician if cardiovascular symptoms occur',
    ],

    storageConditions:
      'Store in a cool, dry place below 25°C. Protect from light and moisture.',
    shelfLife: '24 months',

    avgRating: 4.7,
    reviewCount: 213,
    medicalCategory: 'Gout Management',
    authorName: 'Dr. Vikram Nair, Rheumatologist',
    publicationDate: '2024-03-25',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does FEBURAP 40 help with Gout management?',
        answer: 'Febuxostat for chronic gout prevention',
      },
      {
        question: 'How does FEBURAP 40 help with 40mg dose?',
        answer: 'Standard starting dose',
      },
      {
        question: 'Can FEBURAP 40 be started during an acute gout flare-up?',
        answer: 'Not for acute,Continue for prevention',
      },
      {
        question:
          'How frequently should I monitor my health levels while on FEBURAP 40?',
        answer: 'Uric acid levels monthly initially',
      },
    ],
  },
  {
    name: 'PANTORIZE - D',
    slug: 'pantorize-d-pantoprazole-domperidone-gerd-ppi',
    composition: 'Pantoprazole + Domperidone',
    fullComposition: 'Pantoprazole 40mg + Domperidone 10mg',
    category: 'Tablets',
    therapeuticClass: 'Gastrointestinal',
    packaging: '10x10 Alu Alu',
    mrp: 1100,
    imageUrl: '/productswebp/PANTORIZE-D.webp',
    imageAlt: 'PANTORIZE - D Pantoprazole 40mg & Domperidone 10mg Tablets',
    visualAidUrl:
      '/visualaidswebp/pantorize-d-pantoprazole-domperidone-gerd-ppi-visualaid.webp',
    visualAidAlt: 'PANTORIZE - D - Pantoprazole + Domperidone Visual Aid',

    // SEO Optimization
    metaTitle:
      'PANTORIZE - D | Pantoprazole 40mg + Domperidone 10mg - Rapid Pharmaceuticals',
    metaDescription:
      'PANTORIZE - D tablets combining Pantoprazole 40mg and Domperidone 10mg for acid reflux, peptic ulcers, heartburn, and nausea relief. MRP ₹1100.',
    keywords: [
      'pantorize d',
      'pantoprazole domperidone',
      'gerd relief tablet',
      'heartburn treatment',
      'anti ulcer tablet',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'PANTORIZE - D: Pantoprazole & Domperidone Tablets for GERD & Acid Reflux',

    // Detailed Information
    introduction:
      'PANTORIZE-D combines a potent proton pump inhibitor with a prokinetic agent for comprehensive GERD and functional dyspepsia management. Pantoprazole provides effective acid suppression to relieve symptoms of gastroesophageal reflux disease (GERD) and promote healing of esophagitis, while domperidone enhances gastric motility and reduces nausea, making this combination ideal for individuals seeking relief from GERD symptoms, functional dyspepsia, and associated gastrointestinal discomfort, providing comprehensive symptom control in a convenient tablet form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-PNT-D40',
    therapeutic:
      'Treatment of gastroesophageal reflux disease, gastric ulcers, and associated nausea',
    indication:
      'Gastroesophageal reflux disease (GERD), erosive esophagitis, peptic and duodenal ulcers, nausea and fullness associated with acid reflux',
    activeIngredient: 'Pantoprazole Sodium 40mg + Domperidone 10mg',
    strength: '40mg + 10mg per tablet',
    dosage:
      'One tablet once daily in the morning, 30 to 60 minutes before breakfast with a glass of water',

    uses: [
      'GERD symptom relief',
      'Peptic ulcer disease',
      'Functional dyspepsia',
      'Nausea and vomiting',
      'Gastric motility improvement',
    ],
    sideEffects: [
      'Headache',
      'Diarrhea or constipation',
      'Nausea',
      'Dizziness',
      'Rash (rare)',
    ],
    contraindications: [
      'Hypersensitivity to pantoprazole or substituted benzimidazoles',
      'Gastrointestinal bleeding or mechanical obstruction',
      'Severe hepatic impairment',
    ],
    safetyAdvice: [
      'Take 30-60 minutes before breakfast',
      'Do not chew or crush tablet',
      'Long-term users need B12 monitoring',
      'May interfere with other drug absorption',
      'Report yellowing of skin/eyes',
      'Avoid taking with other PPIs',
    ],
    precautions: [
      'Swallow whole without crushing or chewing',
      'Take before morning breakfast for optimal acid suppression',
      'Inform doctor if symptoms persist after 2 weeks',
    ],

    storageConditions:
      'Store in a dry place below 25°C. Protect from moisture and direct light.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 176,
    medicalCategory: 'Antacids',
    authorName: 'Dr. Isha Patel, Gastroenterology',
    publicationDate: '2024-04-08',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does PANTORIZE - D help with PPI action?',
        answer: 'Pantoprazole reduces stomach acid',
      },
      {
        question: 'What does the D component represent in PANTORIZE - D?',
        answer: 'Often includes domperidone for motility',
      },
      {
        question: 'How does PANTORIZE - D help with GERD treatment?',
        answer: 'First-line for acid reflux',
      },
      {
        question: 'How does PANTORIZE - D help with Duration?',
        answer: 'Typically 4-8 weeks, sometimes longer',
      },
    ],
  },
  {
    name: 'DROTAVIL - M',
    slug: 'drotavil-m-drotaverine-mefenamic-acid-pain',
    composition: 'Drotaverine + Mefenamic Acid',
    fullComposition: 'Drotaverine 100mg + Mefenamic Acid 250mg',
    category: 'Tablets',
    therapeuticClass: 'Gastrointestinal',
    packaging: '10x10 Blister',
    mrp: 1100,
    imageUrl: '/productswebp/DROTAVIL-M.webp',
    imageAlt: 'DROTAVIL - M Drotaverine 100mg and Mefenamic Acid 250mg Tablets',
    visualAidUrl:
      '/visualaidswebp/drotavil-m-drotaverine-mefenamic-acid-pain-visualaid.webp',
    visualAidAlt: 'DROTAVIL - M - Drotaverine + Mefenamic Acid Visual Aid',

    // SEO Optimization
    metaTitle:
      'DROTAVIL - M | Drotaverine 100mg + Mefenamic Acid 250mg - Rapid Pharmaceuticals',
    metaDescription:
      'DROTAVIL - M antispasmodic and analgesic tablets with Drotaverine 100mg and Mefenamic Acid 250mg for abdominal cramps, colicky pain, and period pain. MRP ₹1100.',
    keywords: [
      'drotavil m',
      'drotaverine mefenamic acid',
      'spasmodic pain relief',
      'abdominal cramps tablet',
      'period pain relief',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'DROTAVIL - M: Drotaverine & Mefenamic Acid Tablets for Spasmodic Pain',

    // Detailed Information
    introduction:
      'DROTAVIL-M combines antispasmodic and analgesic-anti-inflammatory properties for effective relief of muscle cramps and menstrual pain. Drotaverine provides smooth muscle relaxation to alleviate spasms, while mefenamic acid offers potent analgesic and anti-inflammatory effects, making this combination ideal for individuals seeking relief from conditions such as dysmenorrhea, muscle cramps, intestinal colic, and abdominal pain, providing comprehensive symptom control in a convenient tablet form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-DRT-M100',
    therapeutic:
      'Relief of smooth muscle spasms, abdominal colic, and spasmodic dysmenorrhea',
    indication:
      'Abdominal pain due to smooth muscle spasm, renal colic, biliary colic, primary dysmenorrhea, irritable bowel syndrome cramps',
    activeIngredient: 'Drotaverine Hydrochloride 100mg + Mefenamic Acid 250mg',
    strength: '100mg + 250mg per tablet',
    dosage:
      'One tablet two to three times daily after food, as directed by physician',

    uses: [
      'Dysmenorrhea (menstrual pain)',
      'Muscle cramps and spasms',
      'Intestinal colic',
      'Abdominal pain relief',
      'Menstrual migraine support',
    ],
    sideEffects: [
      'Gastrointestinal disturbance',
      'Nausea',
      'Headache',
      'Dizziness',
      'Rash (rare)',
    ],
    contraindications: [
      'Active gastrointestinal ulceration or bleeding',
      'Severe renal or hepatic failure',
      'Severe heart failure',
    ],
    safetyAdvice: [
      'Take with food',
      'Do not exceed maximum daily dose',
      'Avoid in peptic ulcer disease',
      'Not suitable for renal impairment patients',
      'May mask serious abdominal conditions',
      'Report persistent pain',
    ],
    precautions: [
      'Take with or immediately after meals to avoid stomach irritation',
      'Do not exceed prescribed duration',
      'Use with caution in asthmatic patients',
    ],

    storageConditions:
      'Store in a cool, dry place below 25°C. Protect from light and moisture.',
    shelfLife: '24 months',

    avgRating: 4.6,
    reviewCount: 191,
    medicalCategory: 'Gastrointestinal',
    authorName: 'Dr. Harish Kumar, GI Surgeon',
    publicationDate: '2024-05-12',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does DROTAVIL - M help with Spasm relief?',
        answer: 'Rapid relief from intestinal spasms',
      },
      {
        question: 'How does DROTAVIL - M help with M component?',
        answer: 'May include mebeverine for smooth muscle',
      },
      {
        question: 'How does DROTAVIL - M help with IBS benefit?',
        answer: 'Specifically helpful for IBS cramping',
      },
      {
        question: 'How does DROTAVIL - M help with With fiber?',
        answer: 'Combine with adequate dietary fiber',
      },
    ],
  },
  {
    name: 'RAPINAK - MR',
    slug: 'rapinak-mr-aceclofenac-muscle-relaxant-pain',
    composition: 'Aceclofenac + Paracetamol + Chlorzoxazone',
    fullComposition:
      'Aceclofenac 100mg + Paracetamol 500mg + Chlorzoxazone 250mg',
    category: 'Tablets',
    therapeuticClass: 'Analgesic',
    packaging: '10x10 Alu Alu',
    mrp: 1200,
    imageUrl: '/productswebp/RAPINAK-MR.webp',
    imageAlt:
      'RAPINAK - MR Aceclofenac 100mg, Paracetamol 500mg & Chlorzoxazone 250mg Tablets',
    visualAidUrl:
      '/visualaidswebp/rapinak-mr-aceclofenac-muscle-relaxant-pain-visualaid.webp',
    visualAidAlt:
      'RAPINAK - MR - Aceclofenac + Paracetamol + Chlorzoxazone Visual Aid',

    // SEO Optimization
    metaTitle:
      'RAPINAK - MR | Aceclofenac + Paracetamol + Muscle Relaxant - Rapid Pharmaceuticals',
    metaDescription:
      'RAPINAK - MR triple combination tablets with Aceclofenac 100mg, Paracetamol 500mg, and Chlorzoxazone 250mg for acute muscle spasms, back pain, and stiffness. MRP ₹1200.',
    keywords: [
      'rapinak mr',
      'aceclofenac muscle relaxant',
      'chlorzoxazone paracetamol',
      'back spasm tablet',
      'muscle pain relief',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'RAPINAK - MR: Aceclofenac, Paracetamol & Chlorzoxazone Muscle Relaxant Tablets',

    // Detailed Information
    introduction:
      'RAPINAK-MR is a triple-action pain relief formula combining NSAID, analgesic, and muscle relaxant for comprehensive pain management in musculoskeletal conditions. Aceclofenac provides potent anti-inflammatory effects, paracetamol offers effective analgesia, and chlorzoxazone relaxes muscle spasms, making this combination ideal for individuals seeking relief from conditions such as musculoskeletal pain with spasm, back pain with muscle tension, neck stiffness, post-operative muscle pain, and sports injuries, providing comprehensive symptom control in a convenient tablet form.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-RPN-MR',
    therapeutic:
      'Relief of painful musculoskeletal spasms, acute backache, and stiff neck',
    indication:
      'Acute muscle spasm, low back pain, cervical spondylosis stiffness, torticollis, sprains and sports muscle trauma',
    activeIngredient:
      'Aceclofenac 100mg + Paracetamol 500mg + Chlorzoxazone 250mg',
    strength: '100mg + 500mg + 250mg per tablet',
    dosage:
      'One tablet twice daily after meals with a glass of water, as directed by physician',

    uses: [
      'Musculoskeletal pain with spasm',
      'Back pain and muscle tension',
      'Neck stiffness relief',
      'Post-operative muscle pain',
      'Sports injury pain management',
    ],
    sideEffects: [
      'Gastrointestinal upset',
      'Nausea and vomiting',
      'Dizziness',
      'Drowsiness',
      'Liver toxicity (overdose)',
    ],
    contraindications: [
      'Active peptic ulcer or GI bleeding',
      'Severe liver or renal disease',
      'Hypersensitivity to NSAIDs, paracetamol, or chlorzoxazone',
    ],
    safetyAdvice: [
      'Take with food or milk',
      'Avoid driving/machinery if drowsy',
      'Do not exceed recommended dose',
      'Not for prolonged use',
      'Monitor liver function',
      'Report allergic reactions immediately',
    ],
    precautions: [
      'Take strictly with or after food',
      'May cause drowsiness; avoid driving or operating machinery',
      'Do not combine with alcohol or other paracetamol preparations',
    ],

    storageConditions:
      'Store in a cool, dry place below 25°C. Protect from direct light and moisture.',
    shelfLife: '24 months',

    avgRating: 4.5,
    reviewCount: 168,
    medicalCategory: 'Analgesics',
    authorName: 'Dr. Swati Rao, Pain Management',
    publicationDate: '2024-03-30',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'How does RAPINAK - MR help with MR formulation?',
        answer: 'Modified Release for extended pain control',
      },
      {
        question: 'How does RAPINAK - MR help with All-day relief?',
        answer: 'Covers pain throughout day',
      },
      {
        question: 'How does RAPINAK - MR help with Morning dose?',
        answer: 'Take in morning for full-day benefit',
      },
      {
        question: 'Can I crush, split, or chew RAPINAK - MR tablets?',
        answer: 'Do not crush, maintain modified release',
      },
    ],
  },
  {
    name: 'METHYRAP-PLUS',
    slug: 'methyrap-plus-alpha-lipoic-acid-methylcobalamin-capsules',
    composition:
      'Alpha Lipoic Acid + Folic Acid + Methylcobalamin + Pyridoxine + Thiamine',
    fullComposition:
      'Alpha Lipoic Acid 100mg + Folic Acid 1.5mg + Methylcobalamin 1500mcg + Pyridoxine Hydrochloride 3mg + Thiamine Mononitrate 10mg',
    category: 'Capsules',
    therapeuticClass: 'Nutritional Supplement',
    packaging: '10x10 Alu Alu',
    mrp: 1500,
    imageUrl: '/productswebp/METHYRAP-PLUS CAP.webp',
    imageAlt: 'METHYRAP-PLUS Alpha Lipoic Acid Methylcobalamin Capsules',
    visualAidUrl:
      '/visualaidswebp/methyrap-plus-alpha-lipoic-acid-methylcobalamin-capsules-visualaid.webp',
    visualAidAlt:
      'METHYRAP-PLUS - Alpha Lipoic Acid + Folic Acid + Methylcobalamin + Pyridoxine + Thiamine Visual Aid',

    // SEO Optimization
    metaTitle:
      'METHYRAP-PLUS | Alpha Lipoic Acid + Methylcobalamin - Rapid Pharmaceuticals',
    metaDescription:
      'METHYRAP-PLUS capsules with Alpha Lipoic Acid 100mg, Methylcobalamin 1500mcg and B-Complex for diabetic neuropathy and nerve health. MRP ₹1500.',
    keywords: [
      'methyrap plus capsules',
      'alpha lipoic acid',
      'methylcobalamin',
      'folic acid',
      'nerve support',
    ],
    seoHeading:
      'METHYRAP-PLUS: Alpha Lipoic Acid & Methylcobalamin Capsules for Neuropathy',

    // Detailed Information
    introduction:
      'METHYRAP-PLUS is a comprehensive nerve rejuvenating and neuroprotective formula in capsule form. It combines Alpha Lipoic Acid (a powerful antioxidant), Methylcobalamin (active form of Vitamin B12), Folic Acid, Pyridoxine, and Thiamine. This synergistic blend is highly effective in relieving symptoms of diabetic neuropathy, peripheral neuropathy, and nerve pain by promoting nerve regeneration, reducing oxidative stress, and enhancing nerve conduction. This makes METHYRAP-PLUS an ideal choice for healthcare providers seeking a reliable and complete therapy for patients with neuropathy and nerve-related disorders.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-MTR-PLS-CAP',
    therapeutic:
      'Management of diabetic neuropathy, nerve regeneration, and peripheral nerve pain',
    indication:
      'Peripheral neuropathy, diabetic neuropathy, B-complex deficiencies',
    activeIngredient:
      'Alpha Lipoic Acid 100mg + Methylcobalamin 1500mcg + Folic Acid 1.5mg + Pyridoxine Hydrochloride 3mg + Thiamine Mononitrate 10mg',
    strength: '100mg + 1500mcg + 1.5mg + 3mg + 10mg per capsule',
    dosage:
      'One capsule once daily with water after meals, or as directed by physician',

    uses: [
      'Treatment of diabetic and peripheral neuropathy',
      'Relief from burning pain, tingling, and numbness in limbs',
      'Management of nutritional B-vitamin deficiencies',
      'Promoting nerve cell health and regeneration',
      'Reducing oxidative stress in nerve tissues',
    ],
    sideEffects: [
      'Nausea or mild stomach upset',
      'Headache',
      'Dizziness',
      'Skin rash (rare)',
    ],
    contraindications: ['Hypersensitivity to any component of the formulation'],
    safetyAdvice: [
      'Take one capsule daily or as directed by the physician',
      'Take preferably with meals to avoid stomach upset',
      'Regularly monitor blood glucose as Alpha Lipoic Acid may lower blood sugar',
      'Do not exceed the recommended daily dose',
      'Store below 25°C in a dry place',
    ],
    precautions: [
      'Monitor blood sugar in diabetic patients',
      'Consult doctor if pregnant/breastfeeding',
    ],

    storageConditions:
      'Store in a cool, dry place. Protect from light and moisture.',
    shelfLife: '18 months',

    avgRating: 4.8,
    reviewCount: 142,
    medicalCategory: 'Nutritional Supplements',
    authorName: 'Dr. Sandeep Nandi, Neurologist',
    publicationDate: '2024-06-10',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is METHYRAP-PLUS used for?',
        answer:
          'METHYRAP-PLUS is used to treat peripheral neuropathy, diabetic neuropathy, and B-vitamin deficiencies. It helps restore nerve health and relieves pain, numbness, and tingling.',
      },
      {
        question: 'How should METHYRAP-PLUS be taken?',
        answer:
          'The recommended dose is one capsule daily, preferably with or after meals, or as prescribed by your doctor.',
      },
      {
        question: 'What is the role of Alpha Lipoic Acid in METHYRAP-PLUS?',
        answer:
          'Alpha Lipoic Acid is a strong antioxidant that protects nerves from damage caused by high blood sugar and oxidative stress, improving nerve function and blood flow.',
      },
      {
        question: 'Does it have side effects?',
        answer:
          'METHYRAP-PLUS is generally well-tolerated. Some people may experience mild nausea, stomach upset, or headache, which usually resolve on their own.',
      },
    ],
  },
  {
    name: 'CALZIRAP D3',
    slug: 'calzirap-d3-calcium-carbonate-vitamin-d3-suspension',
    composition: 'Calcium Carbonate + Vitamin D3',
    fullComposition:
      'Calcium Carbonate Equivalent to Elemental Calcium 250mg + Vitamin D3 200 IU per 5ml Suspension',
    category: 'Syrup/Suspension',
    therapeuticClass: 'Calcium & Vitamin D3 Supplement',
    packaging: '200Ml',
    mrp: 150,
    imageUrl: '/productswebp/CALZIRAP-D3.webp',
    imageAlt: 'CALZIRAP D3 Calcium Carbonate Vitamin D3 Suspension',
    visualAidUrl:
      '/visualaidswebp/calzirap-d3-calcium-carbonate-vitamin-d3-suspension-visualaid.webp',
    visualAidAlt:
      'CALZIRAP D3 - Calcium Carbonate + Vitamin D3 Suspension Visual Aid',

    // SEO Optimization
    metaTitle:
      'CALZIRAP D3 | Calcium Carbonate + Vitamin D3 Suspension - Rapid Pharmaceuticals',
    metaDescription:
      'CALZIRAP D3 suspension with Calcium Carbonate and Vitamin D3 for calcium supplementation, bone health and prevention of nutritional deficiencies. 200ml suspension by Rapid Pharmaceuticals.',
    keywords: [
      'calzirap d3 suspension',
      'calzirap d3',
      'calcium carbonate suspension',
      'vitamin d3 suspension',
      'calcium and vitamin d3',
      'calcium supplement',
      'vitamin d3 supplement',
      'bone health supplement',
    ],
    seoHeading:
      'CALZIRAP D3: Calcium Carbonate & Vitamin D3 Suspension for Bone Health',

    // Detailed Information
    introduction:
      'CALZIRAP D3 is a calcium and vitamin D3 suspension formulated to support healthy bones and teeth and help maintain adequate calcium levels in the body. Calcium is an essential mineral required for normal bone formation, muscle function, and nerve transmission, while Vitamin D3 helps improve calcium absorption and utilization. CALZIRAP D3 provides nutritional supplementation for individuals with increased calcium and vitamin D requirements and may be used to support bone health and help prevent nutritional deficiencies. Its convenient suspension formulation makes it easy to administer as directed by a healthcare professional.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-CAL-D3-SYP',
    therapeutic:
      'Pediatric and adult calcium and Vitamin D3 supplementation for bone and teeth health',
    indication:
      'Calcium and Vitamin D3 deficiency, nutritional supplementation, bone health support',
    activeIngredient:
      'Calcium Carbonate Equivalent to Elemental Calcium 500mg + Vitamin D3 200 IU per 5ml',
    strength: 'Elemental Calcium 500mg + Vitamin D3 200 IU per 5ml',
    dosage:
      '5-10 ml once or twice daily after meals, or as prescribed by physician',

    uses: [
      'Calcium and Vitamin D3 supplementation',
      'Prevention and management of calcium deficiency',
      'Support for healthy bones and teeth',
      'Nutritional support during increased calcium requirements',
      'Support for normal muscle and nerve function',
    ],
    sideEffects: [
      'Nausea or vomiting',
      'Constipation',
      'Abdominal discomfort',
      'Bloating',
      'Rarely, allergic reactions',
    ],
    contraindications: [
      'Hypersensitivity to any component of the formulation',
      'Hypercalcemia',
      'Hypercalciuria',
    ],
    safetyAdvice: [
      'Shake well before use',
      'Take as directed by the physician',
      'Do not exceed the recommended dose',
      'Maintain a suitable gap from medicines that may interact with calcium',
      'Consult a doctor if you have kidney disease or a history of kidney stones',
      'Store in a cool, dry place away from direct sunlight',
      'Keep out of reach of children',
    ],
    precautions: [
      'Consult a doctor before use in patients with kidney disease or a history of kidney stones',
      'Use during pregnancy and breastfeeding only as advised by a healthcare professional',
      'Maintain an appropriate gap from medicines whose absorption may be affected by calcium',
    ],

    storageConditions:
      'Store in a cool, dry place. Protect from direct sunlight. Keep out of reach of children.',
    shelfLife: '18 months',

    avgRating: 4.7,
    reviewCount: 128,
    medicalCategory: 'Vitamin Supplements',
    authorName: 'Dr. Pooja Rao, Nutritionist',
    publicationDate: '2024-06-15',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What is CALZIRAP D3 suspension used for?',
        answer:
          'CALZIRAP D3 is used as a calcium and Vitamin D3 supplement to support healthy bones and teeth and help prevent or manage nutritional deficiencies of calcium and Vitamin D.',
      },
      {
        question: 'What is the role of Vitamin D3 in CALZIRAP D3?',
        answer:
          'Vitamin D3 helps the body absorb and utilize calcium, supporting normal bone mineralization and overall bone health.',
      },
      {
        question: 'How should CALZIRAP D3 suspension be taken?',
        answer:
          'CALZIRAP D3 should be taken in the dose and duration recommended by your doctor. Shake the bottle well before use.',
      },
      {
        question: 'Can CALZIRAP D3 be taken during pregnancy?',
        answer:
          'Calcium and Vitamin D3 supplements may be recommended during pregnancy when required. Pregnant women should use CALZIRAP D3 only on the advice of their healthcare professional.',
      },
      {
        question: 'Can CALZIRAP D3 cause constipation?',
        answer:
          'Yes, some people taking calcium supplements may experience constipation, bloating, or mild abdominal discomfort. If symptoms persist or become severe, consult a healthcare professional.',
      },
    ],
  },
  {
    name: 'RAPINOVA DROPS',
    slug: 'rapinova-drops-multivitamin-multiminerals-l-lysine-biotin-drops',
    composition: 'Multivitamin, Multiminerals & L-Lysine with Biotin Drops',
    fullComposition:
      'Each ml contains: Vitamin A (as Palmitate) 2500 IU + Vitamin D3 200 IU + Vitamin E Acetate 2.5 IU + Vitamin B1 (Thiamine HCl) 1mg + Vitamin B2 (Riboflavin Sodium Phosphate) 1mg + Vitamin B6 (Pyridoxine HCl) 1mg + Nicotinamide (Vitamin B3) 10mg + D-Panthenol 2.5mg + Biotin (Vitamin B7) 10mcg + L-Lysine Hydrochloride 20mg + Zinc Gluconate Equivalent to Elemental Zinc 3mg + Manganese Chloride 0.5mg + Potassium Iodide Equivalent to Elemental Iodine 50mcg + Copper Sulphate 100mcg',
    category: 'Drops',
    therapeuticClass: 'Pediatric Nutritional Supplement',
    packaging: '30ml with Dropper',
    mrp: 84.75,
    imageUrl: '/productswebp/RAPINOVADROPS.webp',
    imageAlt:
      'RAPINOVA DROPS Multivitamin Multimineral L-Lysine and Biotin Oral Drops',
    visualAidUrl:
      '/visualaidswebp/rapinova-drops-multivitamin-multiminerals-l-lysine-biotin-drops-visualaid.webp',
    visualAidAlt:
      'RAPINOVA DROPS Multivitamin Multimineral L-Lysine and Biotin Visual Aid',

    // SEO Optimization
    metaTitle:
      'RAPINOVA Drops | Multivitamin, Multiminerals, L-Lysine & Biotin Drops',
    metaDescription:
      'RAPINOVA Drops is a pediatric multivitamin, multimineral, L-Lysine and Biotin supplement that supports healthy growth, appetite, immunity, cognitive development and overall nutrition in infants and children. Available in 30ml dropper bottle from Rapid Pharmaceuticals.',
    keywords: [
      'rapinova drops',
      'multivitamin drops',
      'multimineral drops',
      'l lysine drops',
      'biotin drops',
      'multivitamin drops for babies',
      'multivitamin drops for infants',
      'multivitamin drops for toddlers',
      'pediatric multivitamin drops',
      'growth drops for children',
      'appetite booster drops for kids',
      'lysine drops for children',
      'baby vitamin drops',
      'infant nutritional supplement',
      'zinc drops for children',
      'immune support drops',
      'vitamin d3 drops for babies',
      'child nutrition supplement',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'RAPINOVA Drops: Pediatric Multivitamin, Multiminerals, L-Lysine & Biotin Supplement',

    // Detailed Information
    introduction:
      'RAPINOVA Drops is a pediatric nutritional supplement containing essential vitamins, minerals, L-Lysine and Biotin that helps support normal growth and development in infants and children. The formulation provides key micronutrients that contribute to healthy immune function, energy metabolism, bone development and overall wellbeing. L-Lysine supports normal protein synthesis and growth, while Biotin and B-complex vitamins contribute to metabolic processes and nervous system health. RAPINOVA Drops helps bridge nutritional gaps and support daily nutritional requirements when used as directed by a healthcare professional.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-RPN-DRP30',
    therapeutic:
      'Pediatric nutritional supplementation for healthy growth, appetite support, immune function and overall development',
    indication:
      'Nutritional deficiencies, poor appetite, growth support, convalescence after illness, immune support and routine pediatric nutritional supplementation',
    activeIngredient:
      'Multivitamins + Multiminerals + L-Lysine Hydrochloride 20mg + Biotin 10mcg per ml',
    strength:
      'L-Lysine Hydrochloride 20mg + Biotin 10mcg with Vitamins A, D3, E, B-Complex and Essential Trace Minerals per ml',
    dosage:
      'Infants (below 1 year): 0.5ml daily. Children (1-3 years): 1ml daily or as directed by the pediatrician. Administer using the calibrated dropper.',
    uses: [
      'Supports healthy growth and development in infants and children',
      'Helps prevent and manage nutritional deficiencies',
      'Supports healthy appetite and nutritional intake',
      'Supports normal immune function',
      'Contributes to healthy bone and teeth development',
      'Supports cognitive and nervous system development',
      'Provides nutritional support during recovery from illness',
      'Helps meet daily vitamin and mineral requirements',
    ],
    sideEffects: [
      'Generally well tolerated when used as recommended',
      'Mild stomach discomfort',
      'Nausea',
      'Temporary digestive disturbances',
      'Rarely, allergic reactions in sensitive individuals',
    ],
    contraindications: [
      'Hypersensitivity to any ingredient of the formulation',
      'Hypervitaminosis A',
      'Hypervitaminosis D',
    ],
    safetyAdvice: [
      'Use only the supplied calibrated dropper',
      'Administer as directed by the pediatrician',
      'Do not exceed the recommended dosage',
      'Can be given directly or mixed with milk, juice or food if advised by the physician',
      'Keep the bottle tightly closed after use',
      'Store in a cool and dry place',
      'Keep out of reach of children',
    ],
    precautions: [
      'Shake well before use',
      'Consult a healthcare professional before use in premature infants',
      'Do not use as a substitute for a balanced diet',
      'Follow the prescribed dosage instructions',
      'Avoid accidental overdose by keeping out of reach of children',
    ],
    storageConditions:
      'Store below 25°C in a cool and dry place. Protect from heat, moisture and direct sunlight. Keep out of reach of children.',
    shelfLife: '18 months',
    avgRating: 4.8,
    reviewCount: 98,
    medicalCategory: 'Nutritional Supplements',
    authorName: 'Dr. Vikram Chopra, Pediatric Health Specialist',
    publicationDate: '2026-03-15',
    updatedDate: '2026-10-10',
    faqItems: [
      {
        question: 'What are RAPINOVA Drops used for?',
        answer:
          'RAPINOVA Drops are used as a pediatric nutritional supplement to support healthy growth, development, immunity and overall nutritional wellbeing in infants and children.',
      },
      {
        question: 'How should RAPINOVA Drops be administered?',
        answer:
          'RAPINOVA Drops should be administered using the provided calibrated dropper in the dose recommended by your pediatrician. They may be given directly or mixed with food or beverages if advised.',
      },
      {
        question: 'Why is L-Lysine included in RAPINOVA Drops?',
        answer:
          'L-Lysine is an essential amino acid that supports normal growth, protein synthesis and healthy nutritional development in growing children.',
      },
      {
        question: 'What role does Biotin play in RAPINOVA Drops?',
        answer:
          'Biotin supports normal metabolism and contributes to healthy skin, hair and nervous system function.',
      },
      {
        question: 'Can RAPINOVA Drops improve appetite in children?',
        answer:
          'RAPINOVA Drops contains L-Lysine, which may help support healthy appetite and nutritional intake in children when used as part of a balanced diet.',
      },
      {
        question: 'At what age can RAPINOVA Drops be used?',
        answer:
          'RAPINOVA Drops may be recommended for infants and young children. The appropriate dosage and duration should be determined by a pediatrician.',
      },
      {
        question: 'Do RAPINOVA Drops contain Vitamin D3?',
        answer:
          'Yes. RAPINOVA Drops contains Vitamin D3 along with other essential vitamins and minerals that help support bone growth and immune function.',
      },
      {
        question: 'Can RAPINOVA Drops be used during recovery from illness?',
        answer:
          'Yes. RAPINOVA Drops may be recommended as nutritional support during recovery from illness to help replenish essential vitamins and minerals.',
      },
      {
        question: 'Are RAPINOVA Drops safe for daily use?',
        answer:
          'When used in the recommended dosage under medical supervision, RAPINOVA Drops are generally safe for daily pediatric nutritional supplementation.',
      },
    ],
  },
  {
    name: 'RAPIBIOTIC',
    slug: 'rapibiotic-multistrain-prebiotic-probiotic-capsules',
    composition:
      'Multi-Strain Prebiotic & Probiotic Capsules Fortified with FOS',
    fullComposition:
      'Each Hard Gelatin Capsule Contains: Lactobacillus Acidophilus 0.5 Billion Spores + Lactobacillus Rhamnosus 0.5 Billion Spores + Bifidobacterium Longum 0.5 Billion Spores + Saccharomyces Boulardii 0.5 Billion Spores + Streptococcus Thermophilus 0.25 Billion Spores + Fructo Oligosaccharides (FOS) 100mg',
    category: 'Capsules',
    therapeuticClass: 'Probiotic & Gut Health Supplement',
    packaging: '10x10 Alu Alu',
    mrp: 2100,
    imageUrl: '/productswebp/RAPIBIOTIC.webp',
    imageAlt: 'RAPIBIOTIC Multi-Strain Prebiotic and Probiotic Capsules',
    visualAidUrl:
      '/visualaidswebp/rapibiotic-multistrain-prebiotic-probiotic-capsules-visualaid.webp',
    visualAidAlt:
      'RAPIBIOTIC Multi-Strain Prebiotic and Probiotic Capsules Visual Aid',
    // SEO Optimization

    metaTitle:
      'RAPIBIOTIC Capsules | Multi-Strain Prebiotic & Probiotic with FOS',
    metaDescription:
      'RAPIBIOTIC Capsules contain a multi-strain probiotic blend with Lactobacillus, Bifidobacterium, Saccharomyces Boulardii and FOS to support digestive health, gut flora balance and intestinal wellness.',
    keywords: [
      'rapibiotic capsules',
      'probiotic capsules',
      'prebiotic probiotic capsules',
      'multistrain probiotic capsules',
      'probiotic with fos',
      'gut health capsules',
      'digestive health capsules',
      'lactobacillus acidophilus capsules',
      'lactobacillus rhamnosus capsules',
      'bifidobacterium longum capsules',
      'saccharomyces boulardii capsules',
      'intestinal flora supplement',
      'gut microbiome supplement',
      'probiotic after antibiotics',
      'capsules for loose motions',
      'capsules for gut health',
      'best probiotic capsules',
      'Rapid Pharmaceuticals',
    ],
    seoHeading:
      'RAPIBIOTIC Capsules: Multi-Strain Prebiotic & Probiotic Formula with FOS',

    // Detailed Information
    introduction:
      'RAPIBIOTIC Capsules are a scientifically formulated multi-strain prebiotic and probiotic supplement fortified with Fructo Oligosaccharides (FOS). The formulation combines beneficial probiotic strains including Lactobacillus Acidophilus, Lactobacillus Rhamnosus, Bifidobacterium Longum, Saccharomyces Boulardii and Streptococcus Thermophilus to support healthy intestinal microflora. FOS acts as a prebiotic, nourishing beneficial gut bacteria and promoting their growth. RAPIBIOTIC Capsules help maintain digestive balance, support gut microbiome health and contribute to overall gastrointestinal wellness.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-RPB-CAP',
    therapeutic:
      'Digestive health support, intestinal flora restoration and gut microbiome maintenance',
    indication:
      'Gut flora imbalance, digestive wellness, antibiotic-associated dysbiosis, intestinal health support and probiotic supplementation',
    activeIngredient:
      'Lactobacillus Acidophilus + Lactobacillus Rhamnosus + Bifidobacterium Longum + Saccharomyces Boulardii + Streptococcus Thermophilus + Fructo Oligosaccharides (FOS)',
    strength: '2.25 Billion CFU Probiotic Blend with FOS 100mg per Capsule',
    dosage:
      'One capsule once or twice daily after meals or as directed by the healthcare professional.',
    uses: [
      'Supports healthy intestinal microflora',
      'Promotes digestive wellness',
      'Helps restore gut flora during and after antibiotic therapy',
      'Supports gastrointestinal health',
      'Maintains healthy gut microbiome balance',
      'Supports intestinal function and digestive comfort',
      'Provides beneficial probiotic supplementation',
      'Supports overall digestive wellbeing',
    ],
    sideEffects: [
      'Mild bloating',
      'Temporary abdominal discomfort',
      'Flatulence',
      'Mild digestive disturbances',
      'Rare allergic reactions',
    ],
    contraindications: [
      'Hypersensitivity to any ingredient of the formulation',
      'Use under medical supervision in severely immunocompromised individuals',
    ],
    safetyAdvice: [
      'Take after meals for best tolerance',
      'Do not exceed recommended dosage',
      'Maintain adequate hydration',
      'Store in a cool and dry place',
      'Protect from heat and moisture',
      'Keep out of reach of children',
    ],
    precautions: [
      'Consult your physician before use if you have underlying medical conditions',
      'Use cautiously in immunocompromised patients',
      'Consult a healthcare professional during pregnancy or breastfeeding',
      'Seek medical advice if symptoms persist',
    ],
    storageConditions:
      'Store below 25°C in a cool, dry place. Protect from moisture and direct sunlight.',
    shelfLife: '24 Months',
    avgRating: 4.8,
    reviewCount: 112,
    medicalCategory: 'Probiotics',
    authorName: 'Dr. Pooja Rao, Clinical Nutritionist',
    publicationDate: '2024-06-15',
    updatedDate: '2025-04-15',
    faqItems: [
      {
        question: 'What are RAPIBIOTIC Capsules used for?',
        answer:
          'RAPIBIOTIC Capsules are used to support digestive health, maintain healthy gut flora and promote a balanced intestinal microbiome.',
      },
      {
        question: 'Can RAPIBIOTIC Capsules be taken with antibiotics?',
        answer:
          'RAPIBIOTIC Capsules are commonly used during or after antibiotic therapy to help maintain beneficial gut bacteria and support intestinal microbial balance.',
      },
      {
        question: 'What probiotic strains are present in RAPIBIOTIC Capsules?',
        answer:
          'RAPIBIOTIC contains Lactobacillus Acidophilus, Lactobacillus Rhamnosus, Bifidobacterium Longum, Saccharomyces Boulardii and Streptococcus Thermophilus along with FOS.',
      },
      {
        question: 'What is the role of FOS in RAPIBIOTIC Capsules?',
        answer:
          'Fructo Oligosaccharides (FOS) act as a prebiotic and help nourish beneficial probiotic bacteria, supporting their growth and activity in the digestive tract.',
      },
      {
        question: 'Can RAPIBIOTIC Capsules support gut health?',
        answer:
          'Yes, RAPIBIOTIC Capsules help maintain healthy intestinal microflora and support overall digestive wellbeing.',
      },
      {
        question: 'How should RAPIBIOTIC Capsules be taken?',
        answer:
          'Take RAPIBIOTIC Capsules after meals in the dose and duration prescribed by your healthcare professional.',
      },
      {
        question: 'Can RAPIBIOTIC Capsules be taken daily?',
        answer:
          'Yes, RAPIBIOTIC Capsules may be used daily when recommended by a healthcare professional.',
      },
      {
        question:
          'What makes RAPIBIOTIC different from regular probiotic supplements?',
        answer:
          'RAPIBIOTIC combines multiple probiotic strains with FOS prebiotic support, helping provide comprehensive gut microbiome and digestive health support.',
      },
    ],
  },
  {
    name: 'RAPISULAN SR',
    slug: 'rapisulan-0-4-sr-tamsulosin-modified-release-capsules',
    composition: 'Tamsulosin Hydrochloride 0.4mg Modified Release Capsules',
    fullComposition:
      'Each Modified Release Capsule Contains: Tamsulosin Hydrochloride 0.4mg',
    category: 'Capsules',
    therapeuticClass: 'Urology',
    packaging: '10x10 Blister',
    mrp: 1600,
    imageUrl: '/productswebp/RAPISULAN-SR.webp',
    imageAlt:
      'RAPISULAN 0.4 SR Tamsulosin Hydrochloride 0.4mg Modified Release Capsules',
    visualAidUrl:
      '/visualaidswebp/rapisulan-0-4-sr-tamsulosin-modified-release-capsules-visualaid.webp',
    visualAidAlt:
      'RAPISULAN 0.4 SR Tamsulosin 0.4mg Modified Release Capsules Visual Aid',

    // SEO Optimization
    metaTitle:
      'RAPISULAN 0.4 SR | Tamsulosin Hydrochloride 0.4mg Modified Release Capsules',
    metaDescription:
      'RAPISULAN 0.4 SR contains Tamsulosin Hydrochloride 0.4mg modified release capsules used for the management of lower urinary tract symptoms associated with benign prostatic hyperplasia (BPH).',
    keywords: [
      'rapisulan 0.4 sr',
      'tamsulosin 0.4 mg capsule',
      'tamsulosin modified release capsules',
      'tamsulosin hydrochloride 0.4mg',
      'bph treatment',
      'benign prostatic hyperplasia treatment',
      'prostate enlargement medicine',
      'urinary symptoms treatment',
      'urology medicine',
      'difficulty urination treatment',
      'alpha blocker capsules',
      'tamsulosin capsule',
      'rapid pharmaceuticals',
      'lower urinary tract symptoms',
      'prostate health medicine',
    ],
    seoHeading:
      'RAPISULAN 0.4 SR: Tamsulosin Hydrochloride 0.4mg Modified Release Capsules',

    // Detailed Information
    introduction:
      'RAPISULAN 0.4 SR contains Tamsulosin Hydrochloride 0.4mg in a modified release formulation. Tamsulosin is a selective alpha-1 adrenergic receptor blocker that helps relax the smooth muscles of the prostate gland and bladder neck, thereby improving urinary flow and reducing lower urinary tract symptoms associated with benign prostatic hyperplasia (BPH). The modified release formulation provides controlled drug release for sustained therapeutic effect throughout the day.',

    // Structured Data
    manufacturer: 'Rapid Pharmaceuticals',
    productCode: 'RPH-RPS-04SR',
    therapeutic:
      'Management of lower urinary tract symptoms associated with benign prostatic hyperplasia (BPH)',
    indication:
      'Benign prostatic hyperplasia (BPH), enlarged prostate, urinary hesitancy, weak urinary stream, incomplete bladder emptying, increased urinary frequency and nocturia',
    activeIngredient: 'Tamsulosin Hydrochloride 0.4mg',
    strength: 'Tamsulosin Hydrochloride 0.4mg Modified Release',
    dosage:
      'One capsule once daily after the same meal each day or as directed by the physician.',
    uses: [
      'Management of benign prostatic hyperplasia (BPH)',
      'Helps improve urinary flow',
      'Reduces urinary hesitancy',
      'Helps decrease incomplete bladder emptying',
      'Provides relief from lower urinary tract symptoms',
      'Helps reduce urinary frequency and nocturia',
    ],
    sideEffects: [
      'Dizziness',
      'Headache',
      'Weakness',
      'Orthostatic hypotension',
      'Runny or blocked nose',
      'Abnormal ejaculation',
      'Rare allergic reactions',
    ],
    contraindications: [
      'Hypersensitivity to Tamsulosin or any component of the formulation',
      'History of severe orthostatic hypotension',
      'Patients with known allergy to Tamsulosin',
    ],
    safetyAdvice: [
      'Take the capsule after the same meal each day',
      'Swallow the capsule whole without crushing or chewing',
      'Avoid sudden standing from a sitting or lying position',
      'Use caution while driving if dizziness occurs',
      'Take only as prescribed by your physician',
      'Keep out of reach of children',
    ],
    precautions: [
      'Use with caution in patients with severe liver impairment',
      'Inform your ophthalmologist before cataract or glaucoma surgery',
      'Monitor for dizziness or low blood pressure, especially during treatment initiation',
      'Consult your doctor regarding concurrent use with antihypertensive medicines',
    ],
    storageConditions:
      'Store in a cool, dry place below 25°C. Protect from moisture and direct sunlight.',
    shelfLife: '24 Months',
    avgRating: 4.8,
    reviewCount: 84,
    medicalCategory: 'Urology',
    authorName: 'Dr. Rajeev Sharma, Consultant Urologist',
    publicationDate: '2024-07-01',
    updatedDate: '2025-05-15',
    faqItems: [
      {
        question: 'What is RAPISULAN 0.4 SR used for?',
        answer:
          'RAPISULAN 0.4 SR is used for the management of lower urinary tract symptoms caused by benign prostatic hyperplasia (BPH), also known as prostate enlargement.',
      },
      {
        question: 'How does Tamsulosin work?',
        answer:
          'Tamsulosin relaxes the muscles in the prostate gland and bladder neck, helping urine flow more easily and reducing urinary symptoms.',
      },
      {
        question: 'When should RAPISULAN 0.4 SR be taken?',
        answer:
          'RAPISULAN 0.4 SR is usually taken once daily after the same meal each day or as directed by the physician.',
      },
      {
        question: 'Can RAPISULAN 0.4 SR cure enlarged prostate?',
        answer:
          'RAPISULAN 0.4 SR helps manage and relieve symptoms of enlarged prostate but does not cure the underlying condition.',
      },
      {
        question: 'Can RAPISULAN 0.4 SR cause dizziness?',
        answer:
          'Yes. Some patients may experience dizziness, especially when standing up quickly. Rising slowly from sitting or lying positions may help reduce this effect.',
      },
      {
        question:
          'Can RAPISULAN 0.4 SR be taken with blood pressure medicines?',
        answer:
          'Tamsulosin may interact with certain blood pressure medicines. Consult your physician before taking them together.',
      },
      {
        question: 'What should I do if I miss a dose?',
        answer:
          'Take the missed dose as soon as you remember. If it is almost time for the next dose, skip the missed dose and continue your regular schedule. Do not take a double dose.',
      },
      {
        question: 'Is RAPISULAN 0.4 SR suitable for women?',
        answer:
          'RAPISULAN 0.4 SR is primarily prescribed for adult male patients with benign prostatic hyperplasia and should only be used as directed by a healthcare professional.',
      },
    ],
  },
];
