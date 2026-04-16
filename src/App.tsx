/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Phone, 
  MapPin, 
  ArrowRight,
  GraduationCap,
  Pencil,
  School,
  Brain,
  Compass,
  Smile,
  Clock,
  Star
} from "lucide-react";

const PHONE_NUMBER = "+7 (918) 137-09-11";
const ADDRESS = "г. Горячий Ключ, ул. Калинина, 25";
const MAP_URL = "https://yandex.ru/map-widget/v1/?ll=39.107822%2C44.630451&mode=search&oid=183141619645&ol=biz&z=17";

const GALLERY_IMAGES = [
  { url: '/6.jpg', alt: 'Живое общение в классе' },
  { url: '/4.jpg', alt: 'Наша дружная вторая семья' },
  { url: '/3.jpg', alt: 'Раскрываем таланты и празднуем успехи' },
  { url: '/2.jpg', alt: 'Любовь к знаниям и чтению' },
];

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { 
    duration: 0.8, 
    ease: [0.21, 1.02, 0.47, 0.98]
  }
};

const galleryContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.15
    }
  },
  viewport: { once: true }
};

const galleryItem = {
  initial: { opacity: 0, y: 60, scale: 0.95 },
  whileInView: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { 
      duration: 0.9, 
      ease: [0.21, 1.02, 0.47, 0.98]
    }
  },
  viewport: { once: true }
};

const iconBounce = {
  initial: { scale: 0, rotate: -15 },
  whileInView: { scale: 1, rotate: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { 
    type: "spring",
    stiffness: 300,
    damping: 25,
    delay: 0.1
  }
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-purple selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Logo Simulation based on Image 1 */}
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-brand-purple rounded-xl flex flex-col items-center justify-center text-white font-bold leading-[0.8] p-1">
              <div className="text-[8px] sm:text-[10px] tracking-widest">ДАР</div>
              <div className="text-brand-orange text-base sm:text-lg font-serif italic">и</div>
              <div className="text-[8px] sm:text-[10px] tracking-widest">ЛАД</div>
            </div>
            <span className="font-black text-xl sm:text-2xl tracking-tighter text-brand-ink">ДАРиЛАД</span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-bold text-sm text-gray-500">
            <a href="#about" className="hover:text-brand-purple transition-colors">О центре</a>
            <a href="#approach" className="hover:text-brand-purple transition-colors">Подход</a>
            <a href="#directions" className="hover:text-brand-purple transition-colors">Направления</a>
            <a href="#contacts" className="hover:text-brand-purple transition-colors">Контакты</a>
          </div>
          <a 
            href={`tel:${PHONE_NUMBER}`}
            className="px-4 py-2 sm:px-6 sm:py-3 bg-brand-purple text-white rounded-xl sm:rounded-2xl font-black text-xs sm:text-sm shadow-lg shadow-brand-purple/20 transition-all duration-300 hover:shadow-[0_0_20px_rgba(123,97,255,0.5)] active:shadow-[0_0_30px_rgba(123,97,255,0.8)]"
          >
            Позвонить
          </a>
        </div>
      </nav>

      {/* Hero Section - Inspired by Image 2 */}
      <section className="pt-32 pb-16 relative overflow-hidden bg-gradient-to-b from-amber-50/60 to-transparent">
        <div className="section-container relative z-10">
          <div className="flex flex-col items-center text-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="badge mb-8 will-change-transform"
            >
              Семейный образовательный центр
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black leading-[1.1] mb-6 md:mb-10 tracking-tight max-w-5xl will-change-transform"
            >
              Школа <br/>
              <span className="text-brand-purple">ДАР</span>и<span className="text-brand-orange">ЛАД</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg sm:text-2xl md:text-3xl lg:text-4xl text-brand-muted max-w-4xl mb-10 md:mb-14 font-medium leading-snug px-4 sm:px-0 italic will-change-transform"
            >
              «Знания – это <span className="text-brand-purple font-bold">ДАРы</span>, которые приумножаются, когда с ними <span className="text-brand-orange font-bold">ЛАДят</span>»
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 md:gap-6 w-full sm:w-auto px-6 sm:px-0 will-change-transform"
            >
              <a 
                href={`tel:${PHONE_NUMBER}`} 
                className="btn-primary flex flex-col items-center justify-center gap-1 group"
              >
                <span className="text-xl md:text-3xl font-black">Записаться сейчас</span>
                <span className="text-sm md:text-lg font-bold opacity-90 tracking-widest">{PHONE_NUMBER}</span>
              </a>
              <a 
                href="#directions" 
                className="btn-secondary flex items-center justify-center text-xl md:text-3xl"
              >
                Наши направления
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section - Redesigned based on video */}
      <section id="about" className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-b from-transparent to-amber-50/60">
        <div className="section-container">
          <div className="flex flex-col items-center text-center mb-12 md:mb-16 px-4">
            <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight text-brand-ink">О нашей школе</h2>
            <p className="text-base sm:text-xl md:text-2xl lg:text-3xl text-brand-muted max-w-3xl font-medium leading-relaxed">
              Больше чем просто уроки. Мы создаем пространство, где каждый ребенок чувствует себя важным и способным на великие открытия.
            </p>
            <div className="w-16 md:w-24 h-1.5 md:h-2 bg-brand-orange mt-8 md:mt-10 rounded-full" />
          </div>

          <motion.div 
            variants={galleryContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 px-4 sm:px-0"
          >
            {/* Card 1: Image with Text Overlay */}
            <motion.div 
              variants={galleryItem}
              className="relative aspect-[4/3] rounded-[60px] md:rounded-[70px] overflow-hidden group shadow-xl will-change-transform"
            >
              <img 
                src={GALLERY_IMAGES[0].url} 
                alt="Живое общение" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-8 md:p-10">
                <p className="text-white text-xl md:text-2xl font-black tracking-tight">Живое общение</p>
              </div>
            </motion.div>

            {/* Card 2: Image with Text */}
            <motion.div 
              variants={galleryItem}
              className="relative aspect-[4/3] rounded-[60px] md:rounded-[70px] overflow-hidden group shadow-xl will-change-transform"
            >
              <img 
                src={GALLERY_IMAGES[1].url} 
                alt="Уютные классы" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-8 md:p-10">
                <p className="text-white text-xl md:text-2xl font-black tracking-tight">Вторая семья</p>
              </div>
            </motion.div>

            {/* Card 3: Image with Text */}
            <motion.div 
              variants={galleryItem}
              className="relative aspect-[4/3] rounded-[60px] md:rounded-[70px] overflow-hidden group shadow-xl will-change-transform"
            >
              <img 
                src={GALLERY_IMAGES[2].url} 
                alt="Творчество" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-8 md:p-10">
                <p className="text-white text-xl md:text-2xl font-black tracking-tight">Раскрываем таланты</p>
              </div>
            </motion.div>

            {/* Card 4: Image with Text */}
            <motion.div 
              variants={galleryItem}
              className="relative aspect-[4/3] rounded-[60px] md:rounded-[70px] overflow-hidden group shadow-xl will-change-transform"
            >
              <img 
                src={GALLERY_IMAGES[3].url} 
                alt="Любовь к знаниям" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-8 md:p-10">
                <p className="text-white text-xl md:text-2xl font-black tracking-tight">Любовь к знаниям</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Approach Section */}
      <section id="approach" className="py-20 md:py-32 bg-gradient-to-b from-amber-50/60 to-transparent">
        <div className="section-container px-4 sm:px-0">
          <div className="glass-card rounded-[32px] md:rounded-[64px] p-8 md:p-20 relative overflow-hidden">
            <motion.div 
              initial={{ opacity: 0, scale: 0.5, rotate: 10 }}
              whileInView={{ opacity: 0.1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute top-0 right-0 p-6 md:p-12 will-change-transform"
            >
              <GraduationCap className="text-brand-orange w-32 h-32 md:w-[200px] md:h-[200px]" />
            </motion.div>
            
            <div className="max-w-3xl relative z-10">
              <div className="badge mb-6 md:mb-8">Методика</div>
              <h2 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-black mb-6 md:mb-10 leading-tight">
                Русская Классическая <span className="text-brand-orange">Школа</span>
              </h2>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-brand-muted mb-8 md:mb-12 leading-relaxed font-semibold">
                Природосообразная среда, где упор делается на осознанное понимание материала, а не на механическое заучивание.
              </p>
              <ul className="grid md:grid-cols-2 gap-4 md:gap-8">
                {[
                  "Глубокое понимание",
                  "Каллиграфия",
                  "Осознанное чтение",
                  "Логика и смысл"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 md:gap-4 text-lg md:text-xl font-black">
                    <motion.div 
                      {...iconBounce}
                      transition={{ ...iconBounce.transition, delay: 0.2 + (i * 0.1) }}
                      className="w-6 h-6 md:w-8 md:h-8 bg-brand-orange rounded-full flex items-center justify-center text-white shrink-0 will-change-transform"
                    >
                      <Pencil size={16} />
                    </motion.div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Directions */}
      <section id="directions" className="py-16 md:py-24 bg-gradient-to-b from-transparent to-amber-50/60">
        <div className="section-container px-4 sm:px-0">
          <div className="flex flex-col items-center text-center mb-12 md:mb-16 px-4">
            <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight text-brand-ink">Чему мы учим</h2>
            <div className="w-16 md:w-24 h-1.5 md:h-2 bg-brand-orange mt-4 md:mt-6 rounded-full" />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {[
              { 
                title: "Подготовка к школе", 
                icon: School, 
                color: "bg-purple-100 text-purple-600",
                desc: "Мягкая адаптация к школьной жизни через игру. Развиваем усидчивость, любознательность и базовые навыки."
              },
              { 
                title: "Английский язык", 
                icon: GraduationCap, 
                color: "bg-orange-100 text-orange-600",
                desc: "Погружение в языковую среду без зубрежки. Учимся говорить свободно и понимать мир без границ."
              },
              { 
                title: "Каллиграфия", 
                icon: Pencil, 
                color: "bg-pink-100 text-pink-600",
                desc: "Искусство красивого почерка как способ концентрации. Улучшаем мелкую моторику и создаем шедевры пером."
              },
              { 
                title: "Математика", 
                icon: Compass, 
                color: "bg-blue-100 text-blue-600",
                desc: "Развиваем логическое мышление и любовь к цифрам. Решаем нестандартные задачи и видим красоту в логике."
              },
              { 
                title: "Нейрогимнастика", 
                icon: Brain, 
                color: "bg-green-100 text-green-600",
                desc: "Синхронизируем работу мозга. Улучшаем память, внимание и скорость мышления через умные упражнения."
              },
              { 
                title: "Развитие речи", 
                icon: Smile, 
                color: "bg-yellow-100 text-yellow-600",
                desc: "Учимся выражать мысли четко и красиво. Расширяем словарный запас и работаем над уверенностью."
              }
            ].map((dir, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.05 }}
                className="bg-white/60 backdrop-blur-sm p-8 md:p-12 rounded-[40px] md:rounded-[60px] hover:shadow-2xl transition-all group border border-transparent hover:border-brand-purple/10 shadow-sm will-change-transform"
              >
                <motion.div 
                  {...iconBounce}
                  transition={{ ...iconBounce.transition, delay: 0.1 + (i * 0.05) }}
                  className={`w-12 h-12 md:w-16 md:h-16 ${dir.color} rounded-2xl md:rounded-3xl flex items-center justify-center mb-6 md:mb-10 group-hover:scale-110 transition-transform shadow-sm will-change-transform`}
                >
                  <dir.icon className="w-6 h-6 md:w-8 md:h-8" />
                </motion.div>
                <h3 className="text-xl md:text-3xl font-black mb-3 md:mb-6 text-brand-ink">{dir.title}</h3>
                <p className="text-brand-muted text-base md:text-xl font-medium leading-relaxed">
                  {dir.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-16 md:py-24 bg-gradient-to-b from-amber-50/60 to-transparent">
        <div className="section-container px-4 sm:px-0">
          <div className="flex flex-col items-center text-center mb-12 md:mb-16 px-4">
            <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight text-brand-ink">Отзывы родителей</h2>
            <div className="w-16 md:w-24 h-1.5 md:h-2 bg-brand-orange mt-4 md:mt-6 rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-16">
            {[
              {
                text: "Рада, что нашла это душевное место. Сын ходит на подготовку к школе и не может дождаться следующего занятия. В восторге от учителя!",
                author: "Мама ученика",
                rating: 5
              },
              {
                text: "Прекрасное душевное пространство. С удовольствием ходим в 3-й класс. Грамотная речь ребёнка и компетентные педагоги.",
                author: "Марина М.",
                rating: 5
              },
              {
                text: "Дочка во втором классе, каждый день возвращается вдохновленная. Почерк стал каллиграфическим, а главное — появилось желание учиться!",
                author: "Елена С. (мама)",
                rating: 5
              }
            ].map((review, i) => (
              <motion.div
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-8 md:p-10 rounded-[32px] md:rounded-[48px] flex flex-col justify-between will-change-transform"
              >
                <div>
                  <div className="flex gap-1 mb-6 text-brand-orange">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={20} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-brand-muted text-lg md:text-xl font-medium leading-relaxed italic mb-8">
                    «{review.text}»
                  </p>
                </div>
                <div className="font-black text-brand-ink text-sm md:text-base uppercase tracking-widest">
                  — {review.author}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center">
            <motion.a
              href="https://yandex.ru/maps/org/shkola_darilad/183141619645/reviews/?ll=39.107822%2C44.630451&z=19.6"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 10 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 text-brand-purple font-black text-lg md:text-xl transition-all group"
            >
              Еще больше отзывов на Яндекс Картах
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section id="contacts" className="py-16 md:py-24 bg-gradient-to-b from-transparent to-amber-50/60">
        <div className="section-container px-4 sm:px-0">
          <div className="bg-brand-ink rounded-[40px] md:rounded-[80px] p-8 md:p-24 text-white relative overflow-hidden">
            <div className="absolute bottom-0 right-0 p-20 opacity-20 hidden lg:block">
              <div className="w-96 h-96 border-[40px] border-brand-purple rounded-full" />
            </div>
            
            <div className="grid lg:grid-cols-2 gap-16 md:gap-24 relative z-10">
              <div>
                <div className="badge bg-white/10 text-white border-white/20 mb-8 md:mb-10">Контакты</div>
                <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-8 md:mb-16 leading-none">Ждем вас <br/>в гости</h2>
                
                <div className="space-y-6 md:space-y-12">
                  <div className="flex items-center gap-4 md:gap-8">
                    <motion.div 
                      {...iconBounce}
                      className="w-12 h-12 md:w-20 md:h-20 bg-brand-purple rounded-xl md:rounded-3xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-brand-purple/40"
                    >
                      <MapPin className="w-6 h-6 md:w-10 md:h-10" />
                    </motion.div>
                    <div>
                      <div className="text-brand-purple font-black uppercase tracking-widest text-[10px] md:text-sm mb-1">Адрес</div>
                      <div className="text-base sm:text-xl md:text-3xl font-black">{ADDRESS}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 md:gap-8">
                    <motion.div 
                      {...iconBounce}
                      transition={{ ...iconBounce.transition, delay: 0.3 }}
                      className="w-12 h-12 md:w-20 md:h-20 bg-brand-orange rounded-xl md:rounded-3xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-brand-orange/40"
                    >
                      <Phone className="w-6 h-6 md:w-10 md:h-10" />
                    </motion.div>
                    <div>
                      <div className="text-brand-orange font-black uppercase tracking-widest text-[10px] md:text-sm mb-1">Телефон</div>
                      <a href={`tel:${PHONE_NUMBER}`} className="text-lg sm:text-2xl md:text-4xl font-black hover:text-brand-purple transition-colors">
                        {PHONE_NUMBER}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 md:gap-8">
                    <motion.div 
                      {...iconBounce}
                      transition={{ ...iconBounce.transition, delay: 0.4 }}
                      className="w-12 h-12 md:w-20 md:h-20 bg-white/10 rounded-xl md:rounded-3xl flex items-center justify-center text-white shrink-0 border border-white/20"
                    >
                      <Clock className="w-6 h-6 md:w-10 md:h-10" />
                    </motion.div>
                    <div>
                      <div className="text-white/40 font-black uppercase tracking-widest text-[10px] md:text-sm mb-1">График работы</div>
                      <div className="text-base sm:text-xl md:text-2xl font-black">Пн — Пт: 08:00 – 19:00</div>
                      <div className="text-xs sm:text-sm md:text-lg text-white/60 font-medium">Сб, Вс — выходной</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="h-[300px] md:h-[500px] lg:h-full min-h-[300px] md:min-h-[500px] rounded-[32px] md:rounded-[60px] overflow-hidden border-[6px] md:border-[12px] border-white/10 shadow-2xl">
                <iframe 
                  src={MAP_URL}
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-10 md:py-16 bg-gradient-to-b from-amber-50/60 to-transparent">
        <div className="section-container px-4 sm:px-0 text-center">
          <motion.div {...fadeIn} className="max-w-5xl mx-auto space-y-10 md:space-y-16 will-change-transform">
            <div className="glass-card inline-block p-6 md:p-16 rounded-[32px] md:rounded-[60px]">
              <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-tight">
                Готовы <span className="text-brand-purple">начать</span> обучение?
              </h2>
            </div>
            <div className="flex justify-center">
              <a 
                href={`tel:${PHONE_NUMBER}`} 
                className="btn-primary flex flex-col items-center justify-center gap-2 group"
              >
                <span className="text-3xl md:text-5xl font-black">Записаться сейчас</span>
                <span className="text-base md:text-xl font-bold opacity-90 tracking-[0.2em]">{PHONE_NUMBER}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 md:py-10 bg-brand-ink text-white/80 border-t border-white/5">
        <div className="section-container px-6 sm:px-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24">
            {/* Column 1: Logo & Desc */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-purple rounded-xl flex flex-col items-center justify-center text-white font-bold leading-[0.8] p-1">
                  <div className="text-[8px] tracking-widest">ДАР</div>
                  <div className="text-brand-orange text-base font-serif italic">и</div>
                  <div className="text-[8px] tracking-widest">ЛАД</div>
                </div>
                <span className="font-black text-xl tracking-tighter text-white">ДАРиЛАД</span>
              </div>
              <p className="text-sm md:text-base leading-relaxed max-w-xs">
                Семейный образовательный центр в Горячем Ключе. Развиваем таланты и любовь к знаниям через классические методики.
              </p>
            </div>

            {/* Column 2: Navigation */}
            <div className="space-y-6">
              <h4 className="font-black text-white uppercase tracking-widest text-sm">Навигация</h4>
              <ul className="space-y-4 text-sm font-bold">
                <li><a href="#about" className="hover:text-brand-purple transition-colors">О центре</a></li>
                <li><a href="#approach" className="hover:text-brand-purple transition-colors">Подход</a></li>
                <li><a href="#directions" className="hover:text-brand-purple transition-colors">Направления</a></li>
                <li><a href="#contacts" className="hover:text-brand-purple transition-colors">Контакты</a></li>
              </ul>
            </div>

            {/* Column 3: Legal */}
            <div className="space-y-6">
              <h4 className="font-black text-white uppercase tracking-widest text-sm">Юридическая информация</h4>
              <ul className="space-y-4 text-sm font-medium text-white/60">
                <li>ИНН: (текст-заглушка)</li>
                <li>ОГРНИП: (текст-заглушка)</li>
                <li>
                  <a href="#" className="underline hover:text-white transition-colors">Политика конфиденциальности</a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-white/40">
            <div>© {new Date().getFullYear()} ДАРиЛАД</div>
            <div>Сделано с любовью к детям</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
