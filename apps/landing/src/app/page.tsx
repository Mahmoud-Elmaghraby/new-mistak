import Image from "next/image";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import BookingSection from "@/components/BookingSection";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[size:24px_24px] opacity-40" />
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber/20 blur-[120px]" />

        <span className="hidden md:flex pointer-events-none absolute top-[18%] right-[8%] w-14 h-14 items-center justify-center rounded-xl border border-navy-700 bg-navy-900 font-mono text-amber text-lg shadow-xl animate-float">{"{}"}</span>
        <span className="hidden md:flex pointer-events-none absolute bottom-[22%] right-[12%] w-12 h-12 items-center justify-center rounded-xl border border-navy-700 bg-navy-900 font-mono text-lavender-light text-base shadow-xl animate-float" style={{ animationDelay: "1s" }}>{"<>"}</span>
        <span className="hidden md:flex pointer-events-none absolute top-[20%] left-[8%] w-12 h-12 items-center justify-center rounded-xl border border-navy-700 bg-navy-900 font-mono text-amber text-base shadow-xl animate-float" style={{ animationDelay: "2s" }}>{"()"}</span>
        <span dir="ltr" className="hidden md:flex pointer-events-none absolute bottom-[18%] left-[10%] w-14 h-14 items-center justify-center rounded-xl border border-navy-700 bg-navy-900 font-mono text-lavender-light text-base shadow-xl animate-float" style={{ animationDelay: "0.5s" }}>{"=>"}</span>

        <div className="relative w-full max-w-4xl rounded-2xl border border-navy-700 bg-navy-900 shadow-2xl animate-fade-up">
          <div dir="ltr" className="flex items-center gap-2 px-5 py-4 border-b border-navy-700">
            <span className="w-3 h-3 rounded-full bg-red-dot" />
            <span className="w-3 h-3 rounded-full bg-yellow-dot" />
            <span className="w-3 h-3 rounded-full bg-green-dot" />
            <span className="font-mono text-gray-400 text-xs mr-4">hero.tsx</span>
          </div>

          <div className="px-8 py-16 md:px-16 md:py-24 text-center">
            <div dir="ltr" className="inline-block font-mono text-sm md:text-base mb-8">
              <span className="text-lavender-light">const</span>{" "}
              <span className="text-white">student</span>{" "}
              <span className="text-lavender-light">=</span>{" "}
              <span className="text-white">new</span>{" "}
              <span className="text-amber typewriter">Mistak();</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              اتعلم البرمجة صح
              <br />
              من <span className="text-amber">أول خطوة</span>
            </h1>

            <p className="mt-6 text-gray-200 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              حصص برمجة مباشرة لطلاب الثانوية العامة والبكالوريا المصرية، مبنية
              خطوة بخطوة عشان توصلك من الصفر لحد ما تكتب أول مشروع حقيقي بنفسك.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#booking" className="px-8 py-4 rounded-lg bg-amber hover:bg-amber-dark transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber/30 font-bold text-navy-950 font-mono">
                احجز_مكانك()
              </a>
              <a href="#about" className="px-8 py-4 rounded-lg border border-lavender text-lavender-light hover:bg-navy-800 hover:-translate-y-0.5 transition-all font-bold">
                تعرف على المسار
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <span className="rounded-full border border-navy-700 px-4 py-1.5 text-xs md:text-sm text-gray-200">5+ سنين خبرة برمجية</span>
              <span className="rounded-full border border-navy-700 px-4 py-1.5 text-xs md:text-sm text-gray-200">مؤسس Tri.Cronix</span>
              <span className="rounded-full border border-navy-700 px-4 py-1.5 text-xs md:text-sm text-gray-200">منتجات حقيقية في السوق</span>
            </div>
          </div>
        </div>
      </section>
      <section id="instructor" className="px-6 py-24 bg-navy-900/40">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <p className="font-mono text-amber text-sm md:text-base">{"// مين هيديك الحصص"}</p>
            <h2 className="mt-4 text-3xl md:text-5xl font-black max-w-2xl">
              خبرة حقيقية في صناعة البرمجيات، مش مجرد شرح نظري
            </h2>
          </Reveal>

          <Reveal delay={150}>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 items-center rounded-xl border border-navy-700 bg-navy-900 p-8 md:p-12">
              <div className="mx-auto md:mx-0 relative">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-2 border-amber/60 shadow-xl">
                  <Image
                    src="/instructor.jpg"
                    alt="محمود المغربي"
                    width={160}
                    height={160}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span dir="ltr" className="absolute -bottom-3 -right-3 rounded-full bg-amber text-navy-950 text-xs font-mono font-bold px-3 py-1 shadow-lg">
                  5+ yrs
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold">محمود المغربي</h3>
                <p className="mt-1 text-amber font-mono text-sm">مهندس سوفت وير ومؤسس Tri.Cronix</p>

                <p className="mt-4 text-gray-200 leading-relaxed">
                  بشتغل في تطوير البرمجيات من أكتر من 5 سنين، ومؤسس شركة Tri.Cronix
                  اللي ليها منتجات برمجية حقيقية شغالة في السوق دلوقتي. هنا مش هشرحلك
                  نظريات من كتاب بس — هعلّمك بنفس الأسلوب اللي بنيت بيه منتجات فعلية
                  يستخدمها ناس حقيقيين.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="rounded-full border border-navy-700 px-4 py-1.5 text-sm text-gray-200">5+ سنين خبرة</span>
                  <span className="rounded-full border border-navy-700 px-4 py-1.5 text-sm text-gray-200">مؤسس Tri.Cronix</span>
                  <span className="rounded-full border border-navy-700 px-4 py-1.5 text-sm text-gray-200">منتجات حقيقية في السوق</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="about" className="px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <p className="font-mono text-amber text-sm md:text-base">{"// ليه نيو مستيك؟"}</p>
            <h2 className="mt-4 text-3xl md:text-5xl font-black max-w-2xl">
              مش مجرد شرح... ده مسار كامل بيوصلك لهدفك
            </h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal delay={0}>
              <div className="group h-full rounded-xl border border-navy-700 bg-navy-900 p-8 transition-all hover:border-amber/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20">
                <span className="inline-flex w-12 h-12 items-center justify-center rounded-lg bg-navy-800 text-amber font-mono text-xl transition-transform group-hover:scale-110">{"{}"}</span>
                <h3 className="mt-6 text-xl font-bold">شرح مبسط خطوة بخطوة</h3>
                <p className="mt-3 text-gray-200 leading-relaxed">
                  كل حصة مبنية على اللي فاتت، من غير قفزات ولا تعقيد. لو مش فاهم خطوة، منكملش قبل ما تتأكد منها.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="group h-full rounded-xl border border-navy-700 bg-navy-900 p-8 transition-all hover:border-amber/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20">
                <span className="inline-flex w-12 h-12 items-center justify-center rounded-lg bg-navy-800 text-amber font-mono text-xl transition-transform group-hover:scale-110">{"()"}</span>
                <h3 className="mt-6 text-xl font-bold">متابعة شخصية لكل طالب</h3>
                <p className="mt-3 text-gray-200 leading-relaxed">
                  واجباتك بتتصحح فعليًا وبتاخد فيدباك على أخطائك، مش بس درجة رقمية.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="group h-full rounded-xl border border-navy-700 bg-navy-900 p-8 transition-all hover:border-amber/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20">
                <span className="inline-flex w-12 h-12 items-center justify-center rounded-lg bg-navy-800 text-amber font-mono text-xl transition-transform group-hover:scale-110">{"<>"}</span>
                <h3 className="mt-6 text-xl font-bold">مشاريع حقيقية مش نظري بس</h3>
                <p className="mt-3 text-gray-200 leading-relaxed">
                  هتكتب كود شغال فعليًا من أول أسابيع، مش بس تسمع نظريات وتحفظها.
                </p>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="group h-full rounded-xl border border-navy-700 bg-navy-900 p-8 transition-all hover:border-amber/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20">
                <span dir="ltr" className="inline-flex w-12 h-12 items-center justify-center rounded-lg bg-navy-800 text-amber font-mono text-xl transition-transform group-hover:scale-110">{"=>"}</span>
                <h3 className="mt-6 text-xl font-bold">مواعيد تناسب جدولك</h3>
                <p className="mt-3 text-gray-200 leading-relaxed">
                  احجز الميعاد اللي يريحك، مفيش التزام بجدول ثابت مش هيناسبك.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

          <section id="path" className="px-6 py-24 bg-navy-900/40">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <p className="font-mono text-amber text-sm md:text-base">{"// المسار التعليمي"}</p>
            <h2 className="mt-4 text-3xl md:text-5xl font-black">
              من أول سطر كود لحد أول مشروع
            </h2>
          </Reveal>

          <Reveal delay={150}>
          <div className="mt-16 rounded-xl border border-navy-700 bg-navy-900 overflow-hidden">
            <div dir="ltr" className="flex items-center gap-2 px-5 py-4 border-b border-navy-700">
              <span className="w-3 h-3 rounded-full bg-red-dot" />
              <span className="w-3 h-3 rounded-full bg-yellow-dot" />
              <span className="w-3 h-3 rounded-full bg-green-dot" />
              <span className="font-mono text-gray-400 text-sm mr-4">curriculum.js</span>
            </div>

            <div className="p-8 md:p-12 space-y-8">
              <div className="flex gap-4 items-start">
                <span className="font-mono text-amber shrink-0">01</span>
                <div>
                  <h3 className="font-bold text-lg">أساسيات البرمجة</h3>
                  <p className="mt-2 text-gray-200 leading-relaxed">
                    المتغيرات، الشروط، الحلقات التكرارية — الأساس اللي كل حاجة بعد كده هتتبني عليه.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="font-mono text-amber shrink-0">02</span>
                <div>
                  <h3 className="font-bold text-lg">هياكل البيانات والمنطق</h3>
                  <p className="mt-2 text-gray-200 leading-relaxed">
                    تتعلم تفكر زي مبرمج فعلي، مش بس تحفظ كود.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="font-mono text-amber shrink-0">03</span>
                <div>
                  <h3 className="font-bold text-lg">بناء مشروع حقيقي</h3>
                  <p className="mt-2 text-gray-200 leading-relaxed">
                    تطبّق كل اللي اتعلمته في مشروع كامل من الصفر لحد ما يشتغل فعليًا.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="font-mono text-amber shrink-0">04</span>
                <div>
                  <h3 className="font-bold text-lg">مراجعة ومتابعة مستمرة</h3>
                  <p className="mt-2 text-gray-200 leading-relaxed">
                    تسميعات ووجبات دورية عشان تتأكد إن الأساس فعلاً ثابت قبل ما تكمل.
                  </p>
                </div>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      <BookingSection />

      <footer className="border-t border-navy-700 px-6 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-right">
            <Image
              src="/logo-mark.png"
              alt="New Mistak"
              width={224}
              height={35}
              className="h-8 w-auto object-contain mx-auto md:mx-0"
            />
            <p className="mt-2 text-sm text-gray-400">طريقك الأسهل لتعلم البرمجة</p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-200">
            <a href="#about" className="hover:text-amber transition-colors">ليه إحنا</a>
            <a href="#path" className="hover:text-amber transition-colors">المسار التعليمي</a>
            <a href="#booking" className="hover:text-amber transition-colors">احجز مكانك</a>
          </nav>

          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} New Mistak. كل الحقوق محفوظة.
          </p>
        </div>
      </footer>
      </main>
      <WhatsAppButton />
    </>
  );
}
