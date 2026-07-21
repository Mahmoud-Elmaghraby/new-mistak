import Image from "next/image";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import BookingSection from "@/components/BookingSection";
import Reveal from "@/components/Reveal";

const FEATURES = [
  { icon: "{}", title: "شرح مبسط خطوة بخطوة", desc: "كل حصة مبنية على اللي فاتت، من غير قفزات ولا تعقيد. لو مش فاهم خطوة، منكملش قبل ما تتأكد منها." },
  { icon: "()", title: "متابعة شخصية لكل طالب", desc: "واجباتك بتتصحح فعليًا وبتاخد فيدباك على أخطائك، مش بس درجة رقمية." },
  { icon: "<>", title: "مشاريع حقيقية مش نظري بس", desc: "هتكتب كود شغال فعليًا من أول أسابيع، مش بس تسمع نظريات وتحفظها." },
  { icon: "=>", title: "مواعيد تناسب جدولك", desc: "احجز الميعاد اللي يريحك، مفيش التزام بجدول ثابت مش هيناسبك.", ltr: true },
];

const CURRICULUM = [
  { n: "01", title: "أساسيات البرمجة", desc: "المتغيرات، الشروط، الحلقات التكرارية — الأساس اللي كل حاجة بعد كده هتتبني عليه." },
  { n: "02", title: "هياكل البيانات والمنطق", desc: "تتعلم تفكر زي مبرمج فعلي، مش بس تحفظ كود." },
  { n: "03", title: "بناء مشروع حقيقي", desc: "تطبّق كل اللي اتعلمته في مشروع كامل من الصفر لحد ما يشتغل فعليًا." },
  { n: "04", title: "مراجعة ومتابعة مستمرة", desc: "تسميعات ووجبات دورية عشان تتأكد إن الأساس فعلاً ثابت قبل ما تكمل." },
];

const TRUST_BADGES = ["5+ سنين خبرة برمجية", "مؤسس Tcronix", "منتجات حقيقية في السوق"];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative px-5 md:px-[6vw] pt-20 pb-8 md:pb-12 flex items-center gap-10 min-h-[80vh] md:min-h-0 md:h-screen md:max-h-[calc(100vw*963/1633)] overflow-hidden">
          {/* Background image */}
          <Image
            src="/Background.png"
            alt=""
            fill
            className="object-cover object-center"
            priority
            quality={90}
          />
          {/* Dark overlay so text stays readable */}
          {/* Mobile: gradient from bottom so face shows above, text readable below */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/90 to-navy-950/10 md:hidden" />
          {/* Desktop: gradient from right */}
          <div className="pointer-events-none absolute inset-0 hidden md:block bg-gradient-to-r from-navy-950/90 via-navy-950/70 to-navy-950/40" />
          {/* Subtle amber glow */}
          <div className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-[-60px] w-[500px] h-[500px] rounded-full bg-amber opacity-15 blur-[120px]" />
          {/* Dot grid overlay */}
          <div className="pointer-events-none absolute inset-0 dot-grid" />

          {/* Text content */}
          <div className="relative z-10 w-full md:flex-[1.05]">
            {/* Code badge */}
            {/* Code badge — desktop only */}
            <div dir="ltr" className="hidden md:inline-flex items-center gap-2 bg-white/5 border border-white/15 px-3 py-1.5 md:px-4 md:py-2 rounded-full font-mono text-xs md:text-sm text-gray-400 mb-5 md:mb-8">
              <span className="text-amber">const</span> Mistak <span className="text-lavender">new</span> = student<span className="text-amber">()</span>;
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-[5rem] lg:text-[6rem] font-black leading-[1.2] mb-5 md:mb-7">
              هناخد بإيدك
              <br />
              <span className="bg-gradient-to-l from-amber-light to-amber bg-clip-text text-transparent">خطوة بخطوة</span>
            </h1>

            <p className="text-sm md:text-xl lg:text-2xl text-body leading-relaxed max-w-xl mb-6 md:mb-11">
              مش هتلاقي نفسك لوحدك — هناخد بإيدك في كل خطوة. من أول ما تكتب أول سطر كود، لحد ما تبني مشروع حقيقي، هتكون موجودين معاك طول الوقت.
            </p>

            <div className="flex items-center gap-3 flex-wrap mb-8 md:mb-12">
              <a href="#booking" className="bg-gradient-to-br from-amber-light to-amber text-navy-950 font-extrabold px-7 py-3.5 md:px-10 md:py-5 rounded-xl font-mono text-base md:text-lg shadow-[0_14px_34px_-10px_rgba(245,166,35,0.65)] hover:-translate-y-0.5 transition-transform">
                احجز_مكانك()
              </a>
              <a href="#about" className="border border-white/20 text-text px-7 py-3.5 md:px-10 md:py-5 rounded-xl font-bold text-base md:text-lg bg-white/5 hover:-translate-y-0.5 transition-transform">
                تعرف على المسار
              </a>
            </div>

            <div className="flex gap-4 md:gap-7 flex-wrap">
              {TRUST_BADGES.map((s) => (
                <div key={s} className="flex items-center gap-2 text-sm md:text-base text-gray-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber shadow-[0_0_10px_#f5a623]" />
                  {s}
                </div>
              ))}
            </div>
          </div>


        </section>

        {/* Instructor */}
        <section id="instructor" className="relative px-6 md:px-[6vw] py-28 bg-navy-900 border-t border-white/10 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-1.5 bg-gradient-to-l from-amber to-transparent" />
          <div className="pointer-events-none absolute -top-32 right-[10%] w-[420px] h-[420px] rounded-full bg-amber opacity-8 blur-[120px]" />

          {/* Full-width heading */}
          <Reveal>
            <p className="font-mono text-amber text-sm mb-3">{"// مين هيديك الحصص"}</p>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-16 max-w-3xl leading-snug">
              خبرة حقيقية في صناعة البرمجيات،<br />مش مجرد شرح نظري
            </h2>
          </Reveal>

          <Reveal delay={150}>
            {/* Mobile: stacked | Desktop: side-by-side */}
            <div className="flex flex-col md:flex-row md:items-center gap-10">

              {/* Photo card */}
              <div className="relative w-full md:w-[480px] md:flex-shrink-0">
                {/* Glow ring behind card */}
                <div className="absolute inset-[-24px] rounded-[36px] bg-amber opacity-15 blur-[80px] -z-10" />
                {/* Outer decorative border */}
                <div className="absolute -inset-3 border border-amber/20 rounded-[36px] -z-10" />

                {/* Photo — 3:2 landscape */}
                <div className="w-full aspect-[3/2] rounded-[24px] overflow-hidden border border-white/15 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.85)]">
                  <Image
                    src="/about.png"
                    alt="محمود المغربي"
                    width={1536}
                    height={1024}
                    quality={100}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Bottom badge */}
                <div
                  dir="ltr"
                  className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-navy-800/90 backdrop-blur-sm border border-amber/30 rounded-2xl px-6 py-3.5 font-mono text-sm text-amber font-bold shadow-[0_20px_40px_-10px_rgba(0,0,0,0.7)] whitespace-nowrap"
                >
                  +5 سنين خبرة برمجية
                </div>
              </div>

              {/* Bio + feature cards */}
              <div className="flex-1 pt-4 md:pt-0">
                <h3 className="text-2xl md:text-3xl font-extrabold mb-1">محمود المغربي</h3>
                <div className="text-amber text-sm font-bold mb-6">مهندس سوفت وير ومؤسس Tcronix</div>

                <p className="text-base text-body leading-loose mb-10">
                  بشتغل في تطوير البرمجيات من أكتر من 5 سنين، ومؤسس شركة Tcronix اللي ليها منتجات برمجية حقيقية شغالة في السوق دلوقتي. هنا مش هشرحلك نظريات من كتاب بس — هعلّمك بنفس الأسلوب اللي بنيت بيه منتجات فعلية يستخدمها ناس حقيقيين.
                </p>

                <div className="flex gap-3 flex-wrap">
                  {[
                    { icon: "✓", label: "+5 سنين خبرة برمجية" },
                    { icon: "{}", label: "مؤسس Tcronix" },
                    { icon: "▶", label: "منتجات حقيقية في السوق" },
                  ].map((f) => (
                    <div key={f.label} className="flex items-center gap-3 bg-white/5 border border-white/10 hover:border-amber/40 transition-colors rounded-xl px-5 py-3.5 text-sm font-semibold text-gray-200">
                      <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-amber/15 text-amber font-mono text-xs font-extrabold shrink-0">{f.icon}</span>
                      {f.label}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </Reveal>
        </section>

        {/* Why us */}
        <section id="about" className="px-6 md:px-[6vw] py-28">
          <Reveal>
            <p className="font-mono text-amber text-sm mb-3">{"// ليه نيو مستيك؟"}</p>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-14 max-w-2xl leading-snug">
              مش مجرد شرح... ده مسار كامل بيوصلك لهدفك
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <div className="h-full bg-gradient-to-b from-white/[0.05] to-white/[0.01] border border-white/10 rounded-2xl p-8 transition-all hover:border-amber/40 hover:-translate-y-1">
                  <div dir={f.ltr ? "ltr" : undefined} className="w-11 h-11 rounded-xl bg-amber/20 flex items-center justify-center font-mono text-lg text-amber font-extrabold mb-5">
                    {f.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2.5">{f.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Path */}
        <section id="path" className="relative px-6 md:px-[6vw] py-28 bg-navy-900 border-y border-white/10">
          <Reveal>
            <p className="font-mono text-amber text-sm mb-3">{"// المسار التعليمي"}</p>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-3 max-w-2xl leading-snug">
              من أول سطر كود لحد أول مشروع
            </h2>
            <p className="font-mono text-xs text-lavender-light mb-16">curriculum.js</p>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="hidden md:block absolute top-6 right-6 left-6 h-px bg-gradient-to-l from-amber/40 to-transparent" />
              {CURRICULUM.map((c) => (
                <div key={c.n} className="relative z-10">
                  <div className="w-12 h-12 rounded-full bg-navy-800 border-2 border-amber flex items-center justify-center font-mono text-base font-extrabold text-amber mb-5">
                    {c.n}
                  </div>
                  <h3 className="text-base font-bold mb-2.5">{c.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <BookingSection />

        {/* Footer */}
        <footer className="py-14 px-6 border-t border-white/10 bg-navy-900 flex flex-col items-center gap-5 text-center">
          <Image src="/logo-mark.png" alt="New Mistak" width={180} height={28} className="h-7 w-auto object-contain" />
          <p className="text-gray-500 text-sm">طريقك الأسهل لتعلم البرمجة</p>
          <nav className="flex gap-7 flex-wrap justify-center">
            <a href="#about" className="text-gray-400 text-sm hover:text-amber transition-colors">ليه إحنا</a>
            <a href="#path" className="text-gray-400 text-sm hover:text-amber transition-colors">المسار التعليمي</a>
            <a href="#booking" className="text-gray-400 text-sm hover:text-amber transition-colors">احجز مكانك</a>
          </nav>
          <p className="text-gray-600 text-xs">© {new Date().getFullYear()} New Mistak. كل الحقوق محفوظة.</p>
        </footer>
      </main>
      <WhatsAppButton />
    </>
  );
}
