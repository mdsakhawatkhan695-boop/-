/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { 
  Moon, 
  Sun, 
  Clock, 
  Calendar, 
  BookOpen, 
  Star, 
  Heart, 
  CheckSquare, 
  User, 
  HelpCircle, 
  ChevronRight,
  Menu,
  X,
  ArrowRight,
  Gift,
  Hand
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Constants & Data ---

const RAMADAN_START_2026 = new Date('2026-02-18T00:00:00');

const DUAS = [
  { title: "ইফতারের দোয়া", arabic: "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ", translation: "পিপাসা মিটেছে, শিরাগুলো সিক্ত হয়েছে এবং ইনশাআল্লাহ সওয়াব নির্ধারিত হয়েছে।" },
  { title: "রোজার নিয়ত", arabic: "وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ রَمَضَانَ", translation: "আমি আগামীকাল পবিত্র রমজান মাসের রোজা রাখার নিয়ত করছি।" },
  { title: "লাইলাতুল কদরের দোয়া", arabic: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي", translation: "হে আল্লাহ! আপনি ক্ষমাশীল, ক্ষমা করতে ভালোবাসেন, অতএব আমাকে ক্ষমা করুন।" },
];

const QUIZ_QUESTIONS = [
  { question: "কুরআন কোন মাসে নাযিল হয়েছে?", options: ["রজব", "রমজান", "শাবান", "জিলহজ"], answer: 1 },
  { question: "রমজানের বিশেষ রাতের নাম কি?", options: ["ঈদের রাত", "লাইলাতুল কদর", "জুমার রাত", "আরাফার রাত"], answer: 1 },
  { question: "ভোরবেলার খাবারকে কি বলা হয়?", options: ["ইফতার", "সেহরি", "রাতের খাবার", "দুপুরের খাবার"], answer: 1 },
];

const GOALS = [
  "৫ ওয়াক্ত নামাজ পড়া",
  "প্রতিদিন কুরআন তিলাওয়াত",
  "সদকা করা",
  "গীবত থেকে দূরে থাকা",
  "তারাবীহ নামাজ পড়া",
  "নতুন দোয়া শেখা",
  "পরিবারকে সাহায্য করা",
  "বেশি বেশি জিকির করা"
];

// --- Components ---

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false });
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [completedGoals, setCompletedGoals] = useState<string[]>([]);

  // Toggle Dark Mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Countdown Logic
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = RAMADAN_START_2026.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true });
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
          isPast: false
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Generate Schedule
  const schedule = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      day: i + 1,
      date: new Date(2026, 1, 18 + i).toLocaleDateString('bn-BD', { day: 'numeric', month: 'long' }),
      sehri: "০৫:১২ AM",
      iftar: "০৬:০৫ PM"
    }));
  }, []);

  const toggleGoal = (goal: string) => {
    setCompletedGoals(prev => 
      prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]
    );
  };

  const handleQuizAnswer = (index: number) => {
    if (index === QUIZ_QUESTIONS[quizIndex].answer) {
      setQuizScore(prev => prev + 1);
    }
    if (quizIndex < QUIZ_QUESTIONS.length - 1) {
      setQuizIndex(prev => prev + 1);
    } else {
      setShowQuizResult(true);
    }
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setQuizScore(0);
    setShowQuizResult(false);
  };

  const navItems = [
    { id: 'countdown', label: 'কাউন্টডাউন', icon: Clock },
    { id: 'schedule', label: 'রমজান ক্যালেন্ডার', icon: Calendar },
    { id: 'fazilat', label: 'রমজানের ফজিলত', icon: BookOpen },
    { id: 'lailatul-qadr', label: 'লাইলাতুল কদর', icon: Star },
    { id: 'zakat', label: 'যাকাত ও ফিতরা', icon: Gift },
    { id: 'itikaf', label: 'ইতিকাফ', icon: Heart },
    { id: 'dua', label: 'দোয়া সমূহ', icon: Hand },
    { id: 'quiz', label: 'কুইজ', icon: HelpCircle },
    { id: 'goals', label: 'লক্ষ্যসমূহ', icon: CheckSquare },
    { id: 'developer', label: 'ডেভেলপার', icon: User },
  ];

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-md border-b transition-colors duration-300 ${isDarkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-white/80 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                <Moon className="w-6 h-6" />
              </div>
              <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                রমজান ২০২৬
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-6">
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-slate-800 text-yellow-400' : 'bg-slate-100 text-slate-600'}`}
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile Toggle */}
            <div className="lg:hidden flex items-center gap-4">
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-slate-800 text-yellow-400' : 'bg-slate-100 text-slate-600'}`}
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-emerald-600"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white dark:bg-slate-900 border-b dark:border-slate-800 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                {navItems.map(item => (
                  <button 
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className="flex items-center gap-3 w-full text-left p-2 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                  >
                    <item.icon className="w-5 h-5 text-emerald-600" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24">
        
        {/* Developer Profile */}
        <section id="developer" className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full -ml-32 -mb-32 blur-3xl" />
          
          <div className="relative flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="shrink-0">
              <div className="w-40 h-40 rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://i.ibb.co.com/6R4KyBm9/1000016624.webp" 
                  alt="মোঃ সাখাওয়াত" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="text-center md:text-left space-y-4">
              <div className="space-y-1">
                <h2 className="text-3xl font-bold">মোঃ সাখাওয়াত</h2>
                <p className="text-emerald-100 font-medium">ডিপ্লোমা ইন ইঞ্জিনিয়ারিং</p>
              </div>
              <div className="space-y-2 text-emerald-50/80">
                <p className="flex items-center justify-center md:justify-start gap-2">
                  <BookOpen className="w-4 h-4" /> চাঁপাইনবাবগঞ্জ পলিটেকনিক ইনস্টিটিউট
                </p>
                <p className="max-w-xl italic">
                  "আমার লক্ষ্য হলো প্রযুক্তিগত দক্ষতা ব্যবহার করে মানুষের সেবা করা এবং সমাজের উন্নয়নে অবদান রাখা।"
                </p>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-4 pt-4">
                <button className="px-6 py-2 bg-white text-emerald-700 rounded-full font-bold hover:bg-emerald-50 transition-colors text-sm">
                  যোগাযোগ করুন
                </button>
                <div className="flex gap-3">
                  {/* Social Icons Placeholder */}
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
                      <User className="w-5 h-5" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hero & Countdown */}
        <section id="countdown" className="text-center space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              রমজান <span className="text-emerald-600">কারীম</span> ২০২৬
            </h1>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
              বছরের সবচেয়ে বরকতময় মাসের জন্য আপনার হৃদয় ও আত্মাকে প্রস্তুত করুন। 
              এই আধ্যাত্মিক যাত্রায় আমাদের সাথে যোগ দিন।
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {timeLeft.isPast ? (
              <div className="col-span-full p-8 bg-emerald-600 text-white rounded-3xl shadow-xl shadow-emerald-500/20">
                <h2 className="text-3xl font-bold">রমজান মোবারক!</h2>
                <p className="mt-2 opacity-90">রমজান ২০২৬ বর্তমানে চলছে। আল্লাহ আমাদের রোজা কবুল করুন।</p>
              </div>
            ) : (
              <>
                {[
                  { label: 'দিন', value: timeLeft.days },
                  { label: 'ঘণ্টা', value: timeLeft.hours },
                  { label: 'মিনিট', value: timeLeft.minutes },
                  { label: 'সেকেন্ড', value: timeLeft.seconds },
                ].map((item, idx) => (
                  <motion.div 
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm"
                  >
                    <div className="text-4xl font-bold text-emerald-600">{item.value.toLocaleString('bn-BD')}</div>
                    <div className="text-sm font-medium text-slate-500 uppercase tracking-wider mt-1">{item.label}</div>
                  </motion.div>
                ))}
              </>
            )}
          </div>
        </section>

        {/* Feature Buttons Section */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold">ফিচারসমূহ</h2>
            <p className="text-slate-500">আপনার প্রয়োজনীয় অপশনটি বেছে নিন</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="flex flex-col items-center justify-center gap-3 p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/10 transition-all group"
              >
                <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <item.icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold text-center">{item.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Schedule Section */}
        <section id="schedule" className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold">রমজান ক্যালেন্ডার ২০২৬</h2>
            <p className="text-slate-500 dark:text-slate-400">৩০ দিনের সেহরি ও ইফতারের সময়সূচী (সম্ভাব্য)</p>
          </div>
          
          <div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-emerald-600 text-white">
                  <th className="p-4 font-semibold">রমজান</th>
                  <th className="p-4 font-semibold">তারিখ</th>
                  <th className="p-4 font-semibold">সেহরি</th>
                  <th className="p-4 font-semibold">ইফতার</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {schedule.map((row) => (
                  <tr key={row.day} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 font-medium">দিন {row.day.toLocaleString('bn-BD')}</td>
                    <td className="p-4 text-slate-500 dark:text-slate-400">{row.date}</td>
                    <td className="p-4 text-emerald-600 font-medium">{row.sehri}</td>
                    <td className="p-4 text-orange-500 font-medium">{row.iftar}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Educational Sections Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Fazilat */}
          <section id="fazilat" className="bg-emerald-50 dark:bg-emerald-950/20 p-8 rounded-3xl space-y-4 border border-emerald-100 dark:border-emerald-900/30">
            <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
              <BookOpen className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">রমজানের ফজিলত</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              রমজান হলো রহমত, মাগফিরাত ও নাজাতের মাস। এ মাসে জান্নাতের দরজা খুলে দেওয়া হয়, 
              জাহান্নামের দরজা বন্ধ করে দেওয়া হয় এবং শয়তানকে শিকল দিয়ে বেঁধে রাখা হয়। 
              প্রতিটি নেক আমলের সওয়াব ১০ থেকে ৭০০ গুণ পর্যন্ত বাড়িয়ে দেওয়া হয়।
            </p>
            <ul className="space-y-2">
              {['কুরআন নাযিলের মাস', 'ধৈর্যের মাস', 'দান-সদকার মাস'].map(item => (
                <li key={item} className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  <ChevronRight className="w-4 h-4" /> {item}
                </li>
              ))}
            </ul>
          </section>

          {/* Lailatul Qadr */}
          <section id="lailatul-qadr" className="bg-slate-900 text-white p-8 rounded-3xl space-y-4 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Star className="w-32 h-32" />
            </div>
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
              <Star className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">লাইলাতুল কদর</h2>
            <p className="text-slate-300 leading-relaxed">
              লাইলাতুল কদর বা কদরের রাত হাজার মাসের চেয়েও উত্তম। রমজানের শেষ দশ দিনের বেজোড় রাতগুলোতে 
              এই রাত লুকিয়ে আছে। নামায, কুরআন তিলাওয়াত এবং আন্তরিক তওবার মাধ্যমে এই রাত অনুসন্ধান করুন।
            </p>
            <div className="p-4 bg-white/10 rounded-xl border border-white/10">
              <p className="text-xs uppercase tracking-widest font-bold text-emerald-400">প্রস্তাবিত দোয়া</p>
              <p className="mt-2 font-arabic text-lg">اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي</p>
            </div>
          </section>
        </div>

        {/* Zakat & Itikaf */}
        <div className="grid md:grid-cols-2 gap-8">
          <section id="zakat" className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center text-orange-600">
              <Gift className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">যাকাত ও ফিতরা</h2>
            <p className="text-slate-600 dark:text-slate-400">
              যাকাত ইসলামের ৩য় স্তম্ভ, যা আপনার সম্পদকে পবিত্র করে। রমজানের শেষে ফিতরা প্রদান করা 
              প্রত্যেক মুসলিমের জন্য ওয়াজিব যাতে দরিদ্ররা ঈদ উদযাপন করতে পারে।
            </p>
            <button className="text-emerald-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
              যাকাত ক্যালকুলেটর <ArrowRight className="w-4 h-4" />
            </button>
          </section>

          <section id="itikaf" className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900/30 rounded-xl flex items-center justify-center text-rose-600">
              <Heart className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">ইতিকাফ</h2>
            <p className="text-slate-600 dark:text-slate-400">
              ইতিকাফ হলো রমজানের শেষ ১০ দিন মসজিদে অবস্থান করে আধ্যাত্মিক সাধনা করা। 
              এটি দুনিয়া থেকে বিচ্ছিন্ন হয়ে আল্লাহর সাথে গভীরভাবে সংযুক্ত হওয়ার সময়।
            </p>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-bold">সুন্নাহ</span>
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-bold">শেষ ১০ দিন</span>
            </div>
          </section>
        </div>

        {/* Dua Section */}
        <section id="dua" className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold">প্রয়োজনীয় রমজানের দোয়া</h2>
            <p className="text-slate-500 dark:text-slate-400">দিনের বিভিন্ন সময়ের জন্য দোয়া ও মোনাজাত</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {DUAS.map((dua, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
              >
                <h3 className="font-bold text-emerald-600">{dua.title}</h3>
                <p className="text-xl font-arabic leading-loose text-right" dir="rtl">{dua.arabic}</p>
                <p className="text-sm text-slate-500 italic">"{dua.translation}"</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Quiz & Goals */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Quiz */}
          <section id="quiz" className="bg-emerald-600 text-white p-8 rounded-3xl space-y-6 shadow-xl shadow-emerald-500/20">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">রমজান কুইজ</h2>
              <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold">
                {(quizIndex + 1).toLocaleString('bn-BD')} / {QUIZ_QUESTIONS.length.toLocaleString('bn-BD')}
              </span>
            </div>

            {!showQuizResult ? (
              <div className="space-y-6">
                <p className="text-xl font-medium">{QUIZ_QUESTIONS[quizIndex].question}</p>
                <div className="grid gap-3">
                  {QUIZ_QUESTIONS[quizIndex].options.map((opt, idx) => (
                    <button 
                      key={idx}
                      onClick={() => handleQuizAnswer(idx)}
                      className="w-full text-left p-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl transition-colors font-medium"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center space-y-6 py-8">
                <div className="text-6xl font-bold">{quizScore.toLocaleString('bn-BD')} / {QUIZ_QUESTIONS.length.toLocaleString('bn-BD')}</div>
                <p className="text-lg opacity-90">চমৎকার! ইসলাম সম্পর্কে আরও জানতে থাকুন।</p>
                <button 
                  onClick={resetQuiz}
                  className="px-8 py-3 bg-white text-emerald-600 rounded-xl font-bold hover:bg-slate-100 transition-colors"
                >
                  আবার চেষ্টা করুন
                </button>
              </div>
            )}
          </section>

          {/* Goals Checklist */}
          <section id="goals" className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6">
            <h2 className="text-2xl font-bold">ব্যক্তিগত লক্ষ্যসমূহ</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {GOALS.map((goal) => (
                <button 
                  key={goal}
                  onClick={() => toggleGoal(goal)}
                  className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${
                    completedGoals.includes(goal) 
                      ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400' 
                      : 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                    completedGoals.includes(goal) ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600'
                  }`}>
                    {completedGoals.includes(goal) && <CheckSquare className="w-4 h-4" />}
                  </div>
                  <span className="text-sm font-medium">{goal}</span>
                </button>
              ))}
            </div>
            <div className="pt-4 border-top border-slate-100 dark:border-slate-800">
              <div className="flex justify-between text-sm font-bold mb-2">
                <span>অগ্রগতি</span>
                <span>{Math.round((completedGoals.length / GOALS.length) * 100).toLocaleString('bn-BD')}%</span>
              </div>
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(completedGoals.length / GOALS.length) * 100}%` }}
                  className="h-full bg-emerald-500"
                />
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t dark:border-slate-800 py-12 px-4 text-center space-y-4">
        <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold">
          <Moon className="w-5 h-5" /> রমজান কারীম ২০২৬
        </div>
        <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">
          Made by SAKHAWAT
        </p>
        <p className="text-xs text-slate-400">
          © ২০২৬ সর্বস্বত্ব সংরক্ষিত।
        </p>
      </footer>

      {/* Scroll to Top Button (Optional) */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 p-4 bg-emerald-600 text-white rounded-full shadow-xl shadow-emerald-500/20 hover:scale-110 active:scale-95 transition-all z-40"
      >
        <ArrowRight className="w-6 h-6 -rotate-90" />
      </button>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Hind+Siliguri:wght@300;400;500;600;700&display=swap');
        
        body {
          font-family: 'Hind Siliguri', sans-serif;
        }
        
        .font-arabic {
          font-family: 'Amiri', serif;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: #10b981;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #059669;
        }
      `}</style>
    </div>
  );
}
