import Image from "next/image";
import BookingSection from "@/components/BookingSection";

export default function Home() {
  return (
    <main>
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="w-full max-w-4xl rounded-2xl border border-navy-700 bg-navy-900 shadow-2xl">
          {/* شريط المتصفح - نفس شكل اللوجو */}
          <div dir="ltr" className="flex items-center gap-2 px-5 py-4 border-b border-navy-700">
            <span className="w-3 h-3 rounded-full bg-red-dot" />
            <span className="w-3 h-3 rounded-full bg-yellow-dot" />
            <span className="w-3 h-3 rounded-full bg-green-dot" />
          </div>

          {/* محتوى الهيرو */}
          <div className="px-8 py-16 md:px-16 md:py-24 text-center">
            <span className="font-mono text-amber text-sm md:text-base tracking-wide">
              {"</> منصة تعليم برمجة"}
            </span>

            <h1 className="mt-6 text-4xl md:text-6xl font-black leading-tight">
              اتعلم البرمجة صح
              <br />
              من <span className="text-amber">أول خطوة</span>
            </h1>

            <p className="mt-6 text-gray-200 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              حصص برمجة مباشرة، مبنية خطوة بخطوة، مصممة عشان توصلك من الصفر
              لحد ما تكتب أول مشروع حقيقي بنفسك.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              
                <a href="#booking"
                className="px-8 py-4 rounded-lg bg-amber hover:bg-amber-dark transition-colors font-bold text-navy-950 font-mono"
              >
                احجز_مكانك()
              </a>
              
                <a href="#about"
                className="px-8 py-4 rounded-lg border border-lavender text-lavender-light hover:bg-navy-800 transition-colors font-bold"
              >
                تعرف على المسار
              </a>
            </div>
          </div>
        </div>
      </section>
          <section id="about" className="px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="font-mono text-amber text-sm md:text-base">{"// ليه نيو مستيك؟"}</p>
          <h2 className="mt-4 text-3xl md:text-5xl font-black max-w-2xl">
            مش مجرد شرح... ده مسار كامل بيوصلك لهدفك
          </h2>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-navy-700 bg-navy-900 p-8">
              <span className="inline-flex w-12 h-12 items-center justify-center rounded-lg bg-navy-800 text-amber font-mono text-xl">{"{}"}</span>
              <h3 className="mt-6 text-xl font-bold">شرح مبسط خطوة بخطوة</h3>
              <p className="mt-3 text-gray-200 leading-relaxed">
                كل حصة مبنية على اللي فاتت، من غير قفزات ولا تعقيد. لو مش فاهم خطوة، منكملش قبل ما تتأكد منها.
              </p>
            </div>

            <div className="rounded-xl border border-navy-700 bg-navy-900 p-8">
              <span className="inline-flex w-12 h-12 items-center justify-center rounded-lg bg-navy-800 text-amber font-mono text-xl">{"()"}</span>
              <h3 className="mt-6 text-xl font-bold">متابعة شخصية لكل طالب</h3>
              <p className="mt-3 text-gray-200 leading-relaxed">
                واجباتك بتتصحح فعليًا وبتاخد فيدباك على أخطائك، مش بس درجة رقمية.
              </p>
            </div>

            <div className="rounded-xl border border-navy-700 bg-navy-900 p-8">
              <span className="inline-flex w-12 h-12 items-center justify-center rounded-lg bg-navy-800 text-amber font-mono text-xl">{"<>"}</span>
              <h3 className="mt-6 text-xl font-bold">مشاريع حقيقية مش نظري بس</h3>
              <p className="mt-3 text-gray-200 leading-relaxed">
                هتكتب كود شغال فعليًا من أول أسابيع، مش بس تسمع نظريات وتحفظها.
              </p>
            </div>

            <div className="rounded-xl border border-navy-700 bg-navy-900 p-8">
              <span dir="ltr" className="inline-flex w-12 h-12 items-center justify-center rounded-lg bg-navy-800 text-amber font-mono text-xl">{"=>"}</span>
              <h3 className="mt-6 text-xl font-bold">مواعيد تناسب جدولك</h3>
              <p className="mt-3 text-gray-200 leading-relaxed">
                احجز الميعاد اللي يريحك، مفيش التزام بجدول ثابت مش هيناسبك.
              </p>
            </div>
          </div>
        </div>
      </section>

          <section id="path" className="px-6 py-24 bg-navy-900/40">
        <div className="max-w-4xl mx-auto">
          <p className="font-mono text-amber text-sm md:text-base">{"// المسار التعليمي"}</p>
          <h2 className="mt-4 text-3xl md:text-5xl font-black">
            من أول سطر كود لحد أول مشروع
          </h2>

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
  );
}
