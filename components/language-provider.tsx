"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

const translations = {
  en: {
    home: "Home", campsNav: "Health Camps", explore: "Explore Camps", about: "About Us",
    register: "Register", admin: "Admin", heroTag: "YOUR WELLNESS, OUR PRIORITY",
    heroTitle: "Care That Begins", heroTitleAccent: "With You.",
    heroDescription: "Your journey to better health starts here. Discover healthcare services, explore health camps and take a step towards a healthier tomorrow.",
    registerNow: "Register Now", exploreCamps: "Explore Health Camps", ourServices: "Our Services", servicesTitle: "Our health camps",
    servicesIntro: "Join our community health initiatives and take care of your health.",
    blood: "Blood Donation Camp", bloodDesc: "Donate blood and help save lives in your community.",
    eye: "Eye Checkup Camp", eyeDesc: "Get your eyes examined and receive basic eye care guidance.",
    general: "General Health Checkup", generalDesc: "Get basic health examinations and monitor your overall well-being.",
    aboutTitle: "About our mission", aboutDesc: "WellNest helps make healthcare more accessible. Discover health camps, register for medical services, and take part in wellness programs. We believe everyone deserves access to quality healthcare and a healthier community.",
    ctaTitle: "Your health matters!", ctaDesc: "Take the first step towards a healthier life. Register for an upcoming community health camp.",
    ctaButton: "Register for a Health Camp", homeFooter: "Building healthier communities.",
    campsTitle: "Explore our health camps", campsDesc: "Discover healthcare services and wellness programs for everyone.",
    campsSubTitle: "Our health camps and programs", campsSubDesc: "Choose a program and register to participate.",
    doctor: "Doctor Consultation", doctorDesc: "Get medical advice and guidance from qualified doctors.",
    screening: "Free Health Screening", screeningDesc: "Basic health examinations to monitor your health.",
    skin: "Dermatology Care", skinDesc: "Get guidance and consultations for healthy skin.",
    dental: "Dental Care", dentalDesc: "Dental examinations and guidance for better oral health.",
    women: "Women's Care", womenDesc: "Healthcare awareness and wellness support for women.",
    yoga: "Yoga and Mindfulness", yogaDesc: "Yoga, meditation, and mindfulness activities for all age groups.",
    patientRegistration: "Patient registration", formIntro: "Register for your preferred health camp.",
    fullName: "Full name", email: "Email address", phone: "Phone number", age: "Age",
    gender: "Gender", chooseGender: "Select gender", male: "Male", female: "Female", other: "Other",
    chooseCamp: "Select health camp", submit: "Register now", submitting: "Submitting...",
    requiredName: "Enter your full name", requiredEmail: "Enter your email",
    requiredPhone: "Enter 10-digit phone number", requiredAge: "Enter your age",
    registrationSlip: "Health camp registration slip", registrationSuccess: "Registration completed successfully!",
    registrationId: "Registration ID", patientName: "Patient name", healthCamp: "Health camp",
    status: "Status", qrTitle: "Registration QR code", qrHelp: "Scan this code to view your registration details.",
    keepCode: "Keep this code for future reference.", shareWhatsApp: "Share via WhatsApp",
    shareSms: "Share via SMS", printSlip: "Print registration slip", backHome: "Back to home",
    footer: "WellNest | Smart Community Health Camp Management System",
  },
  kn: {
    home: "ಮುಖಪುಟ", campsNav: "ಆರೋಗ್ಯ ಶಿಬಿರಗಳು", explore: "ಶಿಬಿರಗಳನ್ನು ವೀಕ್ಷಿಸಿ", about: "ನಮ್ಮ ಬಗ್ಗೆ",
    register: "ನೋಂದಣಿ", admin: "ನಿರ್ವಾಹಕರು", heroTag: "ನಿಮ್ಮ ಕ್ಷೇಮ, ನಮ್ಮ ಆದ್ಯತೆ",
    heroTitle: "ನಿಮ್ಮಿಂದ ಆರಂಭವಾಗುವ", heroTitleAccent: "ಆರೈಕೆ.",
    heroDescription: "ಉತ್ತಮ ಆರೋಗ್ಯದ ನಿಮ್ಮ ಪ್ರಯಾಣ ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ. ಆರೋಗ್ಯ ಸೇವೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ, ಶಿಬಿರಗಳನ್ನು ವೀಕ್ಷಿಸಿ ಮತ್ತು ಆರೋಗ್ಯಕರ ನಾಳೆಯತ್ತ ಹೆಜ್ಜೆ ಇಡಿ.",
    registerNow: "ಈಗ ನೋಂದಾಯಿಸಿ", exploreCamps: "ಆರೋಗ್ಯ ಶಿಬಿರಗಳನ್ನು ವೀಕ್ಷಿಸಿ", ourServices: "ನಮ್ಮ ಸೇವೆಗಳು", servicesTitle: "ನಮ್ಮ ಆರೋಗ್ಯ ಶಿಬಿರಗಳು",
    servicesIntro: "ನಮ್ಮ ಸಮುದಾಯ ಆರೋಗ್ಯ ಕಾರ್ಯಕ್ರಮಗಳಲ್ಲಿ ಭಾಗವಹಿಸಿ ನಿಮ್ಮ ಆರೋಗ್ಯವನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಿ.",
    blood: "ರಕ್ತದಾನ ಶಿಬಿರ", bloodDesc: "ರಕ್ತದಾನ ಮಾಡಿ ಮತ್ತು ಸಮುದಾಯದ ಜೀವಗಳನ್ನು ಉಳಿಸಲು ಸಹಾಯ ಮಾಡಿ.",
    eye: "ಕಣ್ಣಿನ ತಪಾಸಣೆ ಶಿಬಿರ", eyeDesc: "ಕಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ ಮತ್ತು ಆರೈಕೆ ಸಲಹೆಗಳನ್ನು ಪಡೆಯಿರಿ.",
    general: "ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ತಪಾಸಣೆ", generalDesc: "ಮೂಲಭೂತ ಆರೋಗ್ಯ ತಪಾಸಣೆ ಮಾಡಿಸಿ ನಿಮ್ಮ ಆರೋಗ್ಯವನ್ನು ಗಮನದಲ್ಲಿಡಿ.",
    aboutTitle: "ನಮ್ಮ ಉದ್ದೇಶ", aboutDesc: "ಆರೋಗ್ಯ ಸೇವೆಗಳನ್ನು ಎಲ್ಲರಿಗೂ ಸುಲಭವಾಗಿ ತಲುಪಿಸಲು WellNest ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಆರೋಗ್ಯ ಶಿಬಿರಗಳನ್ನು ಹುಡುಕಿ, ವೈದ್ಯಕೀಯ ಸೇವೆಗಳಿಗೆ ನೋಂದಾಯಿಸಿ ಮತ್ತು ಕ್ಷೇಮ ಕಾರ್ಯಕ್ರಮಗಳಲ್ಲಿ ಭಾಗವಹಿಸಿ. ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಗುಣಮಟ್ಟದ ಆರೋಗ್ಯ ಸೇವೆ ದೊರೆಯಬೇಕು ಎಂಬುದು ನಮ್ಮ ನಂಬಿಕೆ.",
    ctaTitle: "ನಿಮ್ಮ ಆರೋಗ್ಯ ಮುಖ್ಯ!", ctaDesc: "ಆರೋಗ್ಯಕರ ಜೀವನದತ್ತ ಮೊದಲ ಹೆಜ್ಜೆ ಇಡಿ. ಮುಂಬರುವ ಆರೋಗ್ಯ ಶಿಬಿರಗಳಿಗೆ ನೋಂದಾಯಿಸಿ.",
    ctaButton: "ಆರೋಗ್ಯ ಶಿಬಿರಕ್ಕೆ ನೋಂದಾಯಿಸಿ", homeFooter: "ಆರೋಗ್ಯಕರ ಸಮುದಾಯಗಳನ್ನು ನಿರ್ಮಿಸೋಣ.",
    campsTitle: "ನಮ್ಮ ಆರೋಗ್ಯ ಶಿಬಿರಗಳನ್ನು ಅನ್ವೇಷಿಸಿ", campsDesc: "ಎಲ್ಲರಿಗಾಗಿ ಆರೋಗ್ಯ ಸೇವೆಗಳು ಮತ್ತು ಕ್ಷೇಮ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ತಿಳಿಯಿರಿ.",
    campsSubTitle: "ನಮ್ಮ ಆರೋಗ್ಯ ಶಿಬಿರಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು", campsSubDesc: "ಕಾರ್ಯಕ್ರಮವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಭಾಗವಹಿಸಲು ನೋಂದಾಯಿಸಿ.",
    doctor: "ವೈದ್ಯರ ಸಮಾಲೋಚನೆ", doctorDesc: "ಅರ್ಹ ವೈದ್ಯರಿಂದ ವೈದ್ಯಕೀಯ ಸಲಹೆ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ.",
    screening: "ಉಚಿತ ಆರೋಗ್ಯ ತಪಾಸಣೆ", screeningDesc: "ನಿಮ್ಮ ಆರೋಗ್ಯವನ್ನು ಪರಿಶೀಲಿಸಲು ಮೂಲಭೂತ ಪರೀಕ್ಷೆಗಳು.",
    skin: "ಚರ್ಮದ ಆರೈಕೆ", skinDesc: "ಆರೋಗ್ಯಕರ ಚರ್ಮಕ್ಕಾಗಿ ಸಲಹೆ ಮತ್ತು ಸಮಾಲೋಚನೆ ಪಡೆಯಿರಿ.",
    dental: "ದಂತ ಆರೈಕೆ", dentalDesc: "ಉತ್ತಮ ಬಾಯಿಯ ಆರೋಗ್ಯಕ್ಕಾಗಿ ದಂತ ಪರೀಕ್ಷೆ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ.",
    women: "ಮಹಿಳೆಯರ ಆರೈಕೆ", womenDesc: "ಮಹಿಳೆಯರಿಗಾಗಿ ಆರೋಗ್ಯ ಜಾಗೃತಿ ಮತ್ತು ಕ್ಷೇಮ ಬೆಂಬಲ.",
    yoga: "ಯೋಗ ಮತ್ತು ಧ್ಯಾನ", yogaDesc: "ಎಲ್ಲಾ ವಯಸ್ಸಿನವರಿಗಾಗಿ ಯೋಗ, ಧ್ಯಾನ ಮತ್ತು ಮನಸ್ಸಿನ ಏಕಾಗ್ರತಾ ಚಟುವಟಿಕೆಗಳು.",
    patientRegistration: "ರೋಗಿಯ ನೋಂದಣಿ", formIntro: "ನಿಮ್ಮ ಇಷ್ಟದ ಆರೋಗ್ಯ ಶಿಬಿರಕ್ಕೆ ನೋಂದಾಯಿಸಿ.",
    fullName: "ಪೂರ್ಣ ಹೆಸರು", email: "ಇಮೇಲ್ ವಿಳಾಸ", phone: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ", age: "ವಯಸ್ಸು",
    gender: "ಲಿಂಗ", chooseGender: "ಲಿಂಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ", male: "ಪುರುಷ", female: "ಮಹಿಳೆ", other: "ಇತರೆ",
    chooseCamp: "ಆರೋಗ್ಯ ಶಿಬಿರವನ್ನು ಆಯ್ಕೆಮಾಡಿ", submit: "ಈಗ ನೋಂದಾಯಿಸಿ", submitting: "ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...",
    requiredName: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ", requiredEmail: "ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ",
    requiredPhone: "10 ಅಂಕಿಯ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ", requiredAge: "ನಿಮ್ಮ ವಯಸ್ಸನ್ನು ನಮೂದಿಸಿ",
    registrationSlip: "ಆರೋಗ್ಯ ಶಿಬಿರ ನೋಂದಣಿ ಚೀಟಿ", registrationSuccess: "ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ!",
    registrationId: "ನೋಂದಣಿ ಸಂಖ್ಯೆ", patientName: "ರೋಗಿಯ ಹೆಸರು", healthCamp: "ಆರೋಗ್ಯ ಶಿಬಿರ",
    status: "ಸ್ಥಿತಿ", qrTitle: "ನೋಂದಣಿ QR ಕೋಡ್", qrHelp: "ನೋಂದಣಿ ವಿವರಗಳನ್ನು ನೋಡಲು ಈ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.",
    keepCode: "ಭವಿಷ್ಯದ ಬಳಕೆಗಾಗಿ ಈ ಕೋಡ್ ಉಳಿಸಿಕೊಳ್ಳಿ.", shareWhatsApp: "WhatsApp ಮೂಲಕ ಹಂಚಿಕೊಳ್ಳಿ",
    shareSms: "SMS ಮೂಲಕ ಹಂಚಿಕೊಳ್ಳಿ", printSlip: "ನೋಂದಣಿ ಚೀಟಿ ಮುದ್ರಿಸಿ", backHome: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    footer: "WellNest | ಸಮುದಾಯ ಆರೋಗ್ಯ ಶಿಬಿರ ನಿರ್ವಹಣಾ ವ್ಯವಸ್ಥೆ",
  },
  hi: {
    home: "होम", campsNav: "स्वास्थ्य शिविर", explore: "शिविर देखें", about: "हमारे बारे में",
    register: "पंजीकरण", admin: "एडमिन", heroTag: "आपका स्वास्थ्य, हमारी प्राथमिकता",
    heroTitle: "देखभाल जो शुरू होती है", heroTitleAccent: "आपसे।",
    heroDescription: "बेहतर स्वास्थ्य की आपकी यात्रा यहीं से शुरू होती है। स्वास्थ्य सेवाएं जानें, शिविर देखें और स्वस्थ भविष्य की ओर कदम बढ़ाएं।",
    registerNow: "अभी पंजीकरण करें", exploreCamps: "स्वास्थ्य शिविर देखें", ourServices: "हमारी सेवाएं", servicesTitle: "हमारे स्वास्थ्य शिविर",
    servicesIntro: "हमारे सामुदायिक स्वास्थ्य कार्यक्रमों में शामिल हों और अपने स्वास्थ्य का ध्यान रखें।",
    blood: "रक्तदान शिविर", bloodDesc: "रक्तदान करें और अपने समुदाय में लोगों की जान बचाने में मदद करें।",
    eye: "आंखों की जांच शिविर", eyeDesc: "आंखों की जांच करवाएं और देखभाल संबंधी सलाह प्राप्त करें।",
    general: "सामान्य स्वास्थ्य जांच", generalDesc: "बुनियादी स्वास्थ्य जांच करवाएं और अपने स्वास्थ्य का ध्यान रखें।",
    aboutTitle: "हमारे उद्देश्य के बारे में", aboutDesc: "WellNest सभी के लिए स्वास्थ्य सेवाओं को अधिक सुलभ बनाने में मदद करता है। स्वास्थ्य शिविर खोजें, चिकित्सा सेवाओं के लिए पंजीकरण करें और कल्याण कार्यक्रमों में भाग लें। हमारा मानना है कि हर व्यक्ति को गुणवत्तापूर्ण स्वास्थ्य सेवा मिलनी चाहिए।",
    ctaTitle: "आपका स्वास्थ्य महत्वपूर्ण है!", ctaDesc: "स्वस्थ जीवन की ओर पहला कदम उठाएं। आगामी सामुदायिक स्वास्थ्य शिविरों के लिए पंजीकरण करें।",
    ctaButton: "स्वास्थ्य शिविर के लिए पंजीकरण करें", homeFooter: "स्वस्थ समुदायों का निर्माण।",
    campsTitle: "हमारे स्वास्थ्य शिविर देखें", campsDesc: "सभी के लिए स्वास्थ्य सेवाओं और कल्याण कार्यक्रमों की जानकारी प्राप्त करें।",
    campsSubTitle: "हमारे स्वास्थ्य शिविर और कार्यक्रम", campsSubDesc: "कार्यक्रम चुनें और भाग लेने के लिए पंजीकरण करें।",
    doctor: "डॉक्टर से परामर्श", doctorDesc: "योग्य डॉक्टरों से चिकित्सा सलाह और मार्गदर्शन प्राप्त करें।",
    screening: "निःशुल्क स्वास्थ्य जांच", screeningDesc: "आपके स्वास्थ्य की निगरानी के लिए बुनियादी जांच।",
    skin: "त्वचा की देखभाल", skinDesc: "स्वस्थ त्वचा के लिए सलाह और परामर्श प्राप्त करें।",
    dental: "दंत चिकित्सा", dentalDesc: "बेहतर मौखिक स्वास्थ्य के लिए दंत जांच और मार्गदर्शन।",
    women: "महिलाओं की देखभाल", womenDesc: "महिलाओं के लिए स्वास्थ्य जागरूकता और कल्याण सहायता।",
    yoga: "योग और माइंडफुलनेस", yogaDesc: "सभी आयु वर्गों के लिए योग, ध्यान और माइंडफुलनेस गतिविधियां।",
    patientRegistration: "रोगी पंजीकरण", formIntro: "अपने पसंदीदा स्वास्थ्य शिविर के लिए पंजीकरण करें।",
    fullName: "पूरा नाम", email: "ईमेल पता", phone: "फोन नंबर", age: "आयु",
    gender: "लिंग", chooseGender: "लिंग चुनें", male: "पुरुष", female: "महिला", other: "अन्य",
    chooseCamp: "स्वास्थ्य शिविर चुनें", submit: "अभी पंजीकरण करें", submitting: "जमा हो रहा है...",
    requiredName: "अपना पूरा नाम दर्ज करें", requiredEmail: "अपना ईमेल दर्ज करें",
    requiredPhone: "10 अंकों का फोन नंबर दर्ज करें", requiredAge: "अपनी आयु दर्ज करें",
    registrationSlip: "स्वास्थ्य शिविर पंजीकरण पर्ची", registrationSuccess: "पंजीकरण सफल हुआ!",
    registrationId: "पंजीकरण संख्या", patientName: "रोगी का नाम", healthCamp: "स्वास्थ्य शिविर",
    status: "स्थिति", qrTitle: "पंजीकरण QR कोड", qrHelp: "पंजीकरण विवरण देखने के लिए इस कोड को स्कैन करें।",
    keepCode: "भविष्य के संदर्भ के लिए यह कोड सुरक्षित रखें।", shareWhatsApp: "WhatsApp पर साझा करें",
    shareSms: "SMS द्वारा साझा करें", printSlip: "पंजीकरण पर्ची प्रिंट करें", backHome: "होम पर वापस जाएं",
    footer: "WellNest | स्मार्ट सामुदायिक स्वास्थ्य शिविर प्रबंधन प्रणाली",
  },
} as const;

export type Language = keyof typeof translations;
type TranslationKey = keyof (typeof translations)["en"];
type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function subscribeToLanguage(callback: () => void) {
  window.addEventListener("wellnest-language-change", callback);
  return () => window.removeEventListener("wellnest-language-change", callback);
}

function getSavedLanguage(): Language {
  const saved = window.localStorage.getItem("selectedLanguage");
  return saved === "kn" || saved === "hi" || saved === "en" ? saved : "en";
}

function getServerLanguage(): Language {
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getSavedLanguage,
    getServerLanguage,
  );
  const setLanguage = useCallback((nextLanguage: Language) => {
    window.localStorage.setItem("selectedLanguage", nextLanguage);
    window.dispatchEvent(new Event("wellnest-language-change"));
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage,
    t(key) {
      return translations[language][key];
    },
  }), [language, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider.");
  }
  return context;
}
