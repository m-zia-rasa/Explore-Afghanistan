import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Language = 'en' | 'fa' | 'ps'

const STORAGE_KEY = 'exploreaf.lang'

const RTL_LANGS: Language[] = ['fa', 'ps']

const translations = {
  en: {
    nav: { home: 'Home', destination: 'Destination', tours: 'Tours', review: 'Review', contact: 'Contact', destinations: 'Destinations', myTrips: 'My trips' },
    footer: { explore: 'EXPLORE', company: 'COMPANY', allTours: 'All tours', destinations: 'Destinations', reviews: 'Reviews', tailorMade: 'Tailor-made trip', contact: 'Contact', myTrips: 'My trips', faq: 'FAQ', styleGuide: 'Style guide', visa: 'Visa and entry', ctaTitle: "Get exclusive offers on Afghanistan's best travel deals!", ctaBody: 'One email a month with new departures, early-booking prices and the odd story from the road.', offers: 'Get offers', email: 'Email address' },
    common: { bookNow: 'Book Now', skipToContent: 'Skip to content', home: 'Home' },
    home: { heroTitle: 'Small-group journeys through Afghanistan', heroLine: 'Mountain valleys at first light, ancient cities after the crowds leave, lakes that hold the sky. Every route planned by people who live here.' },
    visa: { eyebrow: 'Before you travel', title: 'Visa and entry requirements for Afghanistan' },
    contact: { eyebrow: 'Talk to a planner', title: 'Plan your Afghanistan journey' },
  },
  fa: {
    nav: { home: 'خانه', destination: 'مقاصد', tours: 'تورها', review: 'نظرات', contact: 'تماس', destinations: 'مقاصد', myTrips: 'سفرهای من' },
    footer: { explore: 'کاوش', company: 'شرکت', allTours: 'همه تورها', destinations: 'مقاصد', reviews: 'نظرات', tailorMade: 'سفر سفارشی', contact: 'تماس', myTrips: 'سفرهای من', faq: 'پرسش‌ها', styleGuide: 'راهنمای سبک', visa: 'ویزا و ورود', ctaTitle: 'پیشنهادهای ویژه سفرهای افغانستان!', ctaBody: 'ماهی یک ایمیل با اعزام‌های جدید، قیمت‌های رزرو زودهنگام و داستان‌هایی از جاده.', offers: 'دریافت پیشنهادها', email: 'نشانی ایمیل' },
    common: { bookNow: 'رزرو کنید', skipToContent: 'رفتن به محتوا', home: 'خانه' },
    home: { heroTitle: 'سفرهای گروهی کوچک در افغانستان', heroLine: 'دره‌های کوهستانی در سپیده‌دم، شهرهای کهن پس از رفتن جمعیت، دریاچه‌هایی که آسمان را در خود نگه می‌دارند. هر مسیر توسط کسانی برنامه‌ریزی می‌شود که اینجا زندگی می‌کنند.' },
    visa: { eyebrow: 'پیش از سفر', title: 'ویزا و شرایط ورود به افغانستان' },
    contact: { eyebrow: 'گفتگو با برنامه‌ریز', title: 'سفر افغانستان خود را برنامه‌ریزی کنید' },
  },
  ps: {
    nav: { home: 'کور', destination: 'منزلونه', tours: 'تورونه', review: 'نظرات', contact: 'اړیکه', destinations: 'منزلونه', myTrips: 'زما سفرونه' },
    footer: { explore: 'کشف', company: 'شرکت', allTours: 'ټول تورونه', destinations: 'منزلونه', reviews: 'نظرات', tailorMade: 'سفارشي سفر', contact: 'اړیکه', myTrips: 'زما سفرونه', faq: 'پوښتنې', styleGuide: 'د بڼې لارښود', visa: 'ویزه او ننوت', ctaTitle: 'د افغانستان د سفر تر ټولو غوره معاملې!', ctaBody: 'په میاشت کې یو بریښنالیک د نوي حرکتونو، د لومړنیو بکنگ قیمتونو او د سفر کیسې.', offers: 'پیشنهادونه ترلاسه کړئ', email: 'بریښنالیک پته' },
    common: { bookNow: 'اوس بک کړئ', skipToContent: 'منځپांگې ته لاړ شئ', home: 'کور' },
    home: { heroTitle: 'په افغانستان کې د کوچنیو ګروپونو سفرونه', heroLine: 'د لومړنۍ رڼا په وخت کې د غرونو درې، د خلکو له تګ وروسته لرغوني ښارونه، اسمانونه چې په دریاچو کې خوندي کیږي. هر مسیر هغه خلکو لخوا طرحه شوی چې دلته ژوند کوي.' },
    visa: { eyebrow: 'د سفر مخکې', title: 'د افغانستان ویزه او د ننوت شرایط' },
    contact: { eyebrow: 'د پلان جوړونکي سره خبرې', title: 'د افغانستان سفر خپل پلان کړئ' },
  },
} as const

interface LanguageContextValue {
  lang: Language
  setLang: (l: Language) => void
  t: (path: string) => string
  dir: 'ltr' | 'rtl'
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function getNested(obj: any, path: string): string {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : path), obj)
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = typeof window !== 'undefined' ? (localStorage.getItem(STORAGE_KEY) as Language | null) : null
    return saved && ['en', 'fa', 'ps'].includes(saved) ? saved : 'en'
  })

  const setLang = (l: Language) => {
    setLangState(l)
    try { localStorage.setItem(STORAGE_KEY, l) } catch {}
  }

  useEffect(() => {
    const dir = RTL_LANGS.includes(lang) ? 'rtl' : 'ltr'
    document.documentElement.dir = dir
    document.documentElement.lang = lang
  }, [lang])

  const value: LanguageContextValue = {
    lang,
    setLang,
    t: (path: string) => getNested(translations[lang], path),
    dir: RTL_LANGS.includes(lang) ? 'rtl' : 'ltr',
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}
