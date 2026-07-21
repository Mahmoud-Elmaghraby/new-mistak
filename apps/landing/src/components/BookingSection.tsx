"use client";

import { useState } from "react";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

const GRADE_OPTIONS = [
  { value: "أولى ثانوي",  label: "أولى ثانوي" },
  { value: "تانية ثانوي", label: "تانية ثانوي" },
];

const MODE_OPTIONS = [
  { value: "ONLINE",  label: "أونلاين",  icon: "🖥" },
  { value: "OFFLINE", label: "حضوري",    icon: "📍" },
];

type FormState = {
  studentName: string;
  studentPhone: string;
  grade: string;
  preferredMode: string;
};

export default function BookingSection() {
  const [form, setForm] = useState<FormState>({
    studentName: "",
    studentPhone: "",
    grade: "",
    preferredMode: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.grade) { setStatus("error"); setErrorMessage("لازم تختار السنة الدراسية"); return; }
    if (!form.preferredMode) { setStatus("error"); setErrorMessage("لازم تختار أونلاين ولا حضوري"); return; }
    setStatus("loading"); setErrorMessage("");
    try {
      const res = await fetch(`${API_URL}/booking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: form.studentName,
          studentPhone: form.studentPhone,
          grade: form.grade,
          sessionType: "TRIAL",
          preferredMode: form.preferredMode,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        const message = Array.isArray(data?.message) ? data.message.join("، ") : data?.message || "حصل خطأ، حاول تاني";
        throw new Error(message);
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "حصل خطأ، حاول تاني");
    }
  }

  const successContent = (
    <div className="relative z-10 max-w-xl mx-auto text-center rounded-2xl border border-white/10 bg-navy-900/80 backdrop-blur-sm p-14">
      <span className="inline-flex w-16 h-16 items-center justify-center rounded-full bg-amber text-navy-950 text-3xl font-bold">✓</span>
      <h2 className="mt-6 text-2xl font-bold">تم استلام طلبك بنجاح 🎉</h2>
      <p className="mt-3 text-gray-200 leading-relaxed">
        هنتواصل معاك على رقم <span className="text-amber font-bold">{form.studentPhone}</span> قريبًا عشان نحدد الميعاد المناسب.
      </p>
    </div>
  );

  return (
    <section id="booking" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-24 px-6">

      {/* ── Full-section background image ── */}
      <Image
        src="/Background.png"
        alt=""
        fill
        className="object-cover object-center"
        priority
      />

      {/* ── Dark overlay ── */}
      <div className="absolute inset-0 bg-navy-950/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/60 via-transparent to-navy-950/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/50 via-transparent to-navy-950/50" />

      {/* ── Heading ── */}
      {status !== "success" && (
        <div className="relative z-10 text-center mb-10">
          <p className="font-mono text-amber text-sm mb-3">{"// book_your_seat()"}</p>
          <h2 className="text-4xl md:text-5xl font-black">
            احجز <span className="text-amber">مكانك</span>
          </h2>
          <p className="mt-3 text-body text-base max-w-md mx-auto">
            ابعتلنا بياناتك وهنتواصل معاك عشان نحدد الميعاد المناسب.
          </p>
        </div>
      )}

      {/* ── Success or Form ── */}
      {status === "success" ? successContent : (
        <div className="relative z-10 w-full max-w-[560px]">

          {/* macOS-style title bar */}
          <div className="flex items-center justify-between bg-navy-800/70 border border-white/10 rounded-t-2xl px-5 py-3 backdrop-blur-sm">
            <span className="font-mono text-xs text-gray-400">booking.form</span>
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-dot" />
              <span className="w-3 h-3 rounded-full bg-yellow-dot" />
              <span className="w-3 h-3 rounded-full bg-green-dot" />
            </div>
          </div>

          {/* form body */}
          <div className="bg-navy-900/70 border-x border-b border-white/10 rounded-b-2xl p-6 backdrop-blur-md">
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label className="flex items-center justify-between text-sm text-gray-200 mb-2">
                  <span>اسم الطالب</span>
                  <span className="font-mono text-xs text-gray-500">// name</span>
                </label>
                <input
                  type="text" required minLength={2}
                  value={form.studentName}
                  onChange={(e) => updateField("studentName", e.target.value)}
                  className="w-full rounded-xl bg-navy-800/60 border border-white/10 px-4 py-3 outline-none focus:border-amber transition-colors"
                  placeholder="اسمك بالكامل"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="flex items-center justify-between text-sm text-gray-200 mb-2">
                  <span>رقم الموبايل</span>
                  <span className="font-mono text-xs text-gray-500">// phone</span>
                </label>
                <input
                  type="tel" required pattern="^01[0125][0-9]{8}$"
                  value={form.studentPhone}
                  onChange={(e) => updateField("studentPhone", e.target.value)}
                  className="w-full rounded-xl bg-navy-800/60 border border-white/10 px-4 py-3 outline-none focus:border-amber transition-colors"
                  placeholder="01xxxxxxxxx" dir="ltr"
                />
              </div>

              {/* Grade */}
              <div>
                <label className="flex items-center justify-between text-sm text-gray-200 mb-2">
                  <span>السنة الدراسية</span>
                  <span className="font-mono text-xs text-gray-500">// grade</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {GRADE_OPTIONS.map((g) => (
                    <button
                      type="button" key={g.value}
                      onClick={() => updateField("grade", g.value)}
                      className={`rounded-xl border px-4 py-3 font-bold text-sm text-center transition-all ${
                        form.grade === g.value
                          ? "border-amber bg-amber/15 text-amber"
                          : "border-white/10 hover:border-amber/40 bg-navy-800/50"
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mode */}
              <div>
                <label className="flex items-center justify-between text-sm text-gray-200 mb-2">
                  <span>طريقة الحضور</span>
                  <span className="font-mono text-xs text-gray-500">// mode</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {MODE_OPTIONS.map((m) => (
                    <button
                      type="button" key={m.value}
                      onClick={() => updateField("preferredMode", m.value)}
                      className={`rounded-xl border px-4 py-3 font-bold flex items-center gap-2 justify-center transition-all ${
                        form.preferredMode === m.value
                          ? "border-amber bg-amber/15 text-amber"
                          : "border-white/10 hover:border-amber/40 bg-navy-800/50"
                      }`}
                    >
                      <span>{m.icon}</span> {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {status === "error" && <p className="text-red-dot text-sm">{errorMessage}</p>}

              {/* Submit */}
              <button
                type="submit" disabled={status === "loading"}
                className="w-full rounded-xl bg-gradient-to-br from-amber-light to-amber-dark text-navy-950 font-extrabold font-mono py-4 text-base flex items-center justify-center gap-2 shadow-[0_10px_30px_-8px_rgba(245,166,35,0.5)] hover:-translate-y-0.5 transition-all disabled:opacity-50"
              >
                {status === "loading" ? "جاري الإرسال..." : <><span>✈</span> أكّد_الحجز()</>}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
