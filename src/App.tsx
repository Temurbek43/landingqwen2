import { useState, useEffect, useRef } from 'react';

// Animation hook
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

// Animated Section Component
function AnimatedSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white overflow-x-hidden">
      {/* HEADER */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a1a]/95 backdrop-blur-md shadow-lg shadow-purple-900/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a href="#" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <i className="fas fa-cube text-white text-lg"></i>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">3D Studio</span>
            </a>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#models" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Modellar</a>
              <a href="#services" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Xizmatlar</a>
              <a href="#partners" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Hamkorlar</a>
              <a href="#blog" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Blog</a>
              <a href="#contact" className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all">Bog'lanish</a>
            </nav>
            <button className="md:hidden text-white" onClick={() => setMobileMenu(!mobileMenu)}>
              <i className={`fas ${mobileMenu ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden bg-[#0a0a1a]/98 backdrop-blur-lg border-t border-white/5">
            <div className="px-4 py-6 flex flex-col gap-4">
              <a href="#models" className="text-gray-300 hover:text-white transition-colors py-2" onClick={() => setMobileMenu(false)}>Modellar</a>
              <a href="#services" className="text-gray-300 hover:text-white transition-colors py-2" onClick={() => setMobileMenu(false)}>Xizmatlar</a>
              <a href="#partners" className="text-gray-300 hover:text-white transition-colors py-2" onClick={() => setMobileMenu(false)}>Hamkorlar</a>
              <a href="#blog" className="text-gray-300 hover:text-white transition-colors py-2" onClick={() => setMobileMenu(false)}>Blog</a>
              <a href="#contact" className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-sm font-semibold text-center" onClick={() => setMobileMenu(false)}>Bog'lanish</a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <AnimatedSection>
                <p className="text-purple-400 font-medium text-sm mb-4 tracking-wider uppercase">🎨 3D Modellashtirish Dunyosi</p>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
                  Bir model,{' '}
                  <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    ming g'oya
                  </span>
                </h1>
              </AnimatedSection>
              <AnimatedSection delay={400}>
                <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
                  3D modellashtirish, 3D kop qilish va zamonaviy texnologiyalar yordamida g'oyalaringizni haqiqatga aylantiring. Bizda 500+ tayyor modellar mavjud!
                </p>
              </AnimatedSection>
              <AnimatedSection delay={600}>
                <div className="flex flex-wrap gap-4">
                  <a href="#models" className="px-8 py-3.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold hover:shadow-xl hover:shadow-purple-500/30 transition-all hover:-translate-y-0.5">
                    Modellarni ko'rish
                  </a>
                  <a href="#services" className="px-8 py-3.5 border border-white/20 rounded-full font-semibold hover:bg-white/5 transition-all hover:-translate-y-0.5">
                    Xizmatlar
                  </a>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={800}>
                <div className="flex items-center gap-8 mt-10">
                  <div>
                    <p className="text-2xl font-bold text-white">500+</p>
                    <p className="text-sm text-gray-500">Tayyor modellar</p>
                  </div>
                  <div className="w-px h-10 bg-white/10"></div>
                  <div>
                    <p className="text-2xl font-bold text-white">1200+</p>
                    <p className="text-sm text-gray-500">Mijozlar</p>
                  </div>
                  <div className="w-px h-10 bg-white/10"></div>
                  <div>
                    <p className="text-2xl font-bold text-white">50+</p>
                    <p className="text-sm text-gray-500">Hamkorlar</p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
            <AnimatedSection delay={400} className="relative">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-blue-600/30 rounded-3xl blur-2xl"></div>
                <img
                  src="https://image.qwenlm.ai/generated-images/34597597-af7a-43eb-8067-6618c7d03b8f/_result.png"
                  alt="3D Model"
                  className="relative rounded-3xl w-full shadow-2xl shadow-purple-900/30"
                />
                {/* Floating badge */}
                <div className="absolute -bottom-4 -left-4 bg-[#1a1a2e] border border-white/10 rounded-2xl p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                      <i className="fas fa-check text-white text-sm"></i>
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Premium sifat</p>
                      <p className="text-xs text-gray-500">4K render</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 3D MODELS SECTION */}
      <section id="models" className="py-20 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="text-purple-400 font-medium text-sm mb-3 tracking-wider uppercase">📦 Bizning Modellar</p>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold">3D modellarimizni ko'ring</h2>
              <a href="#" className="px-5 py-2 border border-purple-500/50 rounded-full text-sm font-medium text-purple-400 hover:bg-purple-500/10 transition-all">
                Barchasini ko'rish →
              </a>
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Robot Astronaut', category: 'Personaj', price: '$49.99', img: 'https://image.qwenlm.ai/generated-images/34597597-af7a-43eb-8067-6618c7d03b8f/_result.png', polygons: '12K' },
              { name: 'Low-Poly Deer', category: 'Hayvon', price: '$29.99', img: 'https://image.qwenlm.ai/generated-images/94764776-7117-40d3-a6a6-3acedfd44db0/_result.png', polygons: '5K' },
              { name: 'Future Car', category: 'Transport', price: '$79.99', img: 'https://image.qwenlm.ai/generated-images/91b5f8e2-40b6-4fd4-9b6a-ad98f3d46de4/_result.png', polygons: '25K' },
              { name: '3D Print Collection', category: 'Print', price: '$39.99', img: 'https://image.qwenlm.ai/generated-images/1d58b3fa-3a60-42f1-b10c-1fb050e29494/_result.png', polygons: '8K' },
            ].map((model, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <div className="group bg-[#12122a] border border-white/5 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-900/20">
                  <div className="relative overflow-hidden">
                    <img src={model.img} alt={model.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-medium">
                      {model.polygons} polygons
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-purple-400 font-medium mb-1">{model.category}</p>
                    <h4 className="font-bold text-sm mb-2">{model.name}</h4>
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">{model.price}</p>
                      <button className="w-8 h-8 rounded-full bg-purple-600/20 flex items-center justify-center hover:bg-purple-600 transition-colors">
                        <i className="fas fa-shopping-cart text-xs text-purple-400"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={600}>
            <div className="text-center mt-12">
              <a href="#" className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold hover:shadow-xl hover:shadow-purple-500/30 transition-all hover:-translate-y-0.5">
                Ko'proq ko'rish
                <i className="fas fa-arrow-right text-sm"></i>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* SERVICES / PRODUCTS SECTION */}
      <section id="services" className="py-20 lg:py-32 relative bg-[#080818]">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="text-purple-400 font-medium text-sm mb-3 tracking-wider uppercase">🛠️ Xizmatlarimiz</p>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold">3D xizmatlarimiz</h2>
              <a href="#" className="px-5 py-2 border border-purple-500/50 rounded-full text-sm font-medium text-purple-400 hover:bg-purple-500/10 transition-all">
                Barchasini ko'rish →
              </a>
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: '3D Modellashtirish', desc: 'Professional 3D model yaratish', icon: 'fa-cube', color: 'from-purple-500 to-indigo-500', features: ['Blender', 'Maya', 'ZBrush'] },
              { title: '3D Kop qilish', desc: 'Mavjud modellarni nusxalash', icon: 'fa-copy', color: 'from-blue-500 to-cyan-500', features: ['3D Scan', 'Reverse', 'Edit'] },
              { title: '3D Print', desc: 'Modellarni bosib chiqarish', icon: 'fa-print', color: 'from-emerald-500 to-teal-500', features: ['FDM', 'SLA', 'SLS'] },
              { title: 'Animatsiya', desc: '3D animatsiya yaratish', icon: 'fa-film', color: 'from-orange-500 to-red-500', features: ['Motion', 'Rigging', 'Render'] },
            ].map((service, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <div className="group bg-[#12122a] border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-2 h-full">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <i className={`fas ${service.icon} text-white text-xl`}></i>
                  </div>
                  <h4 className="font-bold text-lg mb-2">{service.title}</h4>
                  <p className="text-gray-400 text-sm mb-4">{service.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((f, j) => (
                      <span key={j} className="px-2.5 py-1 bg-white/5 rounded-lg text-xs text-gray-400">{f}</span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Additional services */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            {[
              { title: 'Texture Design', desc: 'Realistik material va texture', icon: 'fa-palette', color: 'from-pink-500 to-rose-500', features: ['PBR', 'UV Map', 'Substance'] },
              { title: 'VR/AR Tayyorlash', desc: 'Virtual reality uchun optimizatsiya', icon: 'fa-vr-cardboard', color: 'from-violet-500 to-purple-500', features: ['Unity', 'Unreal', 'WebXR'] },
              { title: 'Arxitektura', desc: 'Bino va interyer modellari', icon: 'fa-building', color: 'from-amber-500 to-orange-500', features: ['AutoCAD', 'SketchUp', 'Revit'] },
              { title: 'Game Assets', desc: "O'yin uchun 3D ob'ektlar", icon: 'fa-gamepad', color: 'from-green-500 to-emerald-500', features: ['Low-poly', 'LOD', 'Optimize'] },
            ].map((service, i) => (
              <AnimatedSection key={i} delay={(i + 4) * 150}>
                <div className="group bg-[#12122a] border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-2 h-full">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <i className={`fas ${service.icon} text-white text-xl`}></i>
                  </div>
                  <h4 className="font-bold text-lg mb-2">{service.title}</h4>
                  <p className="text-gray-400 text-sm mb-4">{service.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((f, j) => (
                      <span key={j} className="px-2.5 py-1 bg-white/5 rounded-lg text-xs text-gray-400">{f}</span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      <section id="partners" className="py-20 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
              <div>
                <p className="text-purple-400 font-medium text-sm mb-3 tracking-wider uppercase">🤝 Hamkorlar</p>
                <h2 className="text-3xl sm:text-4xl font-bold">Bizning hamkorlarimiz</h2>
              </div>
              <a href="#" className="px-5 py-2 border border-purple-500/50 rounded-full text-sm font-medium text-purple-400 hover:bg-purple-500/10 transition-all">
                Barcha hamkorlar →
              </a>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-6">
            {['Blender', 'Autodesk', 'Unity', 'Unreal', 'Adobe', 'ZBrush', 'Sketchfab'].map((partner, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="bg-[#12122a] border border-white/5 rounded-2xl p-6 flex items-center justify-center hover:border-purple-500/30 transition-all hover:-translate-y-1 group">
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center group-hover:from-purple-500/40 group-hover:to-blue-500/40 transition-all">
                      <i className="fas fa-cube text-purple-400"></i>
                    </div>
                    <p className="text-xs font-medium text-gray-400">{partner}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / ADOPTION SECTION */}
      <section className="py-20 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative bg-gradient-to-br from-purple-900/40 to-blue-900/40 border border-white/10 rounded-3xl p-8 sm:p-12 lg:p-16 overflow-hidden">
              {/* Background effects */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
              
              <div className="relative grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
                    Loyihangizni{' '}
                    <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                      boshlang!
                    </span>
                  </h2>
                  <h3 className="text-xl text-gray-300 mb-4">Biz bilan 3D dunyosiga qadam qo'ying</h3>
                  <p className="text-gray-400 leading-relaxed mb-8">
                    3D modellashtirish, 3D kop qilish va 3D print xizmatlarimizdan foydalaning. 
                    Professional jamoamiz sizning g'oyangizni haqiqatga aylantiradi.
                    Bepul konsultatsiya olish uchun biz bilan bog'laning!
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a href="#contact" className="px-8 py-3.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold hover:shadow-xl hover:shadow-purple-500/30 transition-all hover:-translate-y-0.5">
                      Boshlash
                    </a>
                    <a href="#" className="px-8 py-3.5 border border-white/20 rounded-full font-semibold hover:bg-white/5 transition-all hover:-translate-y-0.5">
                      Video ko'rish
                    </a>
                  </div>
                </div>
                <div className="relative hidden lg:block">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-2xl blur-xl"></div>
                  <img
                    src="https://image.qwenlm.ai/generated-images/1d58b3fa-3a60-42f1-b10c-1fb050e29494/_result.png"
                    alt="3D Print"
                    className="relative rounded-2xl w-full shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* BLOG / KNOWLEDGE SECTION */}
      <section id="blog" className="py-20 lg:py-32 relative bg-[#080818]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="text-purple-400 font-medium text-sm mb-3 tracking-wider uppercase">📚 Foydali Ma'lumotlar</p>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold">3D haqida foydali bilimlar</h2>
              <a href="#" className="px-5 py-2 border border-purple-500/50 rounded-full text-sm font-medium text-purple-400 hover:bg-purple-500/10 transition-all">
                Ko'proq o'qish →
              </a>
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: '3D Modellashtirishga Kirish: Boshlanuvchilar Uchun Qo\'llanma',
                desc: '3D modellashtirish nima? Blender, Maya va boshqa dasturlar haqida bilib oling. Boshlanuvchilar uchun to\'liq qo\'llanma.',
                category: '3D Asoslari',
                date: '15 Yanvar, 2025',
                gradient: 'from-purple-500 to-indigo-600'
              },
              {
                title: '3D Print Texnologiyalari: FDM, SLA va SLS Farqlari',
                desc: '3D print texnologiyalari haqida to\'liq ma\'lumot. Qaysi texnologiya sizning loyihangizga mos keladi?',
                category: '3D Print',
                date: '22 Fevral, 2025',
                gradient: 'from-blue-500 to-cyan-600'
              },
              {
                title: '3D Modelni Kop Qilish: 3D Scanning Texnologiyasi',
                desc: 'Mavjud ob\'ektlarni 3D modelga aylantirish usullari. Fotogrammetriya va lazer scanning haqida.',
                category: '3D Kop',
                date: '10 Mart, 2025',
                gradient: 'from-emerald-500 to-teal-600'
              },
            ].map((post, i) => (
              <AnimatedSection key={i} delay={i * 200}>
                <div className="group bg-[#12122a] border border-white/5 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
                  <div className={`h-48 bg-gradient-to-br ${post.gradient} flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20"></div>
                    <i className="fas fa-cube text-5xl text-white/30 relative z-10 group-hover:scale-110 transition-transform"></i>
                    <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-xs text-gray-500 mb-2">{post.date}</p>
                    <h4 className="font-bold text-lg mb-3 group-hover:text-purple-400 transition-colors">{post.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed flex-1">{post.desc}</p>
                    <a href="#" className="mt-4 text-purple-400 text-sm font-medium hover:text-purple-300 transition-colors inline-flex items-center gap-1">
                      Davomini o'qish <i className="fas fa-arrow-right text-xs"></i>
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <p className="text-purple-400 font-medium text-sm mb-3 tracking-wider uppercase">📬 Bog'lanish</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Biz bilan bog'laning</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">3D loyihangiz haqida gaplashamiz? Bepul konsultatsiya olish uchun formani to'ldiring.</p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="max-w-2xl mx-auto bg-[#12122a] border border-white/5 rounded-3xl p-8 sm:p-10">
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="text-sm font-medium text-gray-300 mb-2 block">Ismingiz</label>
                  <input type="text" placeholder="Ismingizni kiriting" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-300 mb-2 block">Email</label>
                  <input type="email" placeholder="email@example.com" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
              </div>
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-300 mb-2 block">Xizmat turi</label>
                <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors">
                  <option value="" className="bg-[#12122a]">Tanlang...</option>
                  <option value="model" className="bg-[#12122a]">3D Modellashtirish</option>
                  <option value="copy" className="bg-[#12122a]">3D Kop qilish</option>
                  <option value="print" className="bg-[#12122a]">3D Print</option>
                  <option value="animation" className="bg-[#12122a]">Animatsiya</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-300 mb-2 block">Xabar</label>
                <textarea rows={4} placeholder="Loyihangiz haqida qisqacha yozing..." className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"></textarea>
              </div>
              <button className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-semibold hover:shadow-xl hover:shadow-purple-500/30 transition-all hover:-translate-y-0.5">
                Yuborish
              </button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#050510] border-t border-white/5 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                  <i className="fas fa-cube text-white text-lg"></i>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">3D Studio</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                Professional 3D modellashtirish, kop qilish va print xizmatlari. G'oyalaringizni haqiqatga aylantiring.
              </p>
              <div className="flex gap-3 mt-4">
                <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-purple-500/20 transition-colors">
                  <i className="fab fa-telegram text-gray-400 text-sm"></i>
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-purple-500/20 transition-colors">
                  <i className="fab fa-instagram text-gray-400 text-sm"></i>
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-purple-500/20 transition-colors">
                  <i className="fab fa-youtube text-gray-400 text-sm"></i>
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-purple-500/20 transition-colors">
                  <i className="fab fa-github text-gray-400 text-sm"></i>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Xizmatlar</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-500 text-sm hover:text-purple-400 transition-colors">3D Modellashtirish</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-purple-400 transition-colors">3D Kop qilish</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-purple-400 transition-colors">3D Print</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-purple-400 transition-colors">Animatsiya</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-purple-400 transition-colors">Texture Design</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Kompaniya</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-500 text-sm hover:text-purple-400 transition-colors">Biz haqimizda</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-purple-400 transition-colors">Jamoa</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-purple-400 transition-colors">Portfolio</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-purple-400 transition-colors">Blog</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-purple-400 transition-colors">Karyera</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Bog'lanish</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-gray-500 text-sm">
                  <i className="fas fa-map-marker-alt text-purple-400"></i>
                  Toshkent, O'zbekiston
                </li>
                <li className="flex items-center gap-2 text-gray-500 text-sm">
                  <i className="fas fa-phone text-purple-400"></i>
                  +998 90 123 45 67
                </li>
                <li className="flex items-center gap-2 text-gray-500 text-sm">
                  <i className="fas fa-envelope text-purple-400"></i>
                  info@3dstudio.uz
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">© 2025 3D Studio. Barcha huquqlar himoyalangan.</p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-600 text-sm hover:text-purple-400 transition-colors">Maxfiylik</a>
              <a href="#" className="text-gray-600 text-sm hover:text-purple-400 transition-colors">Shartlar</a>
              <a href="#" className="text-gray-600 text-sm hover:text-purple-400 transition-colors">Cookie</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
