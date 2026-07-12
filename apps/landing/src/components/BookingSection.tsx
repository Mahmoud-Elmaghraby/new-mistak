"use client";

import { useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
const GRADES = [
  "الصف الأول الثانوي",
  "الصف الثاني الثانوي",
  "الصف الثالث الثانوي (باكالوريا)",
  "أخرى",
];

const SESSION_TYPES = [
  { value: "TRIAL", label: "حصة تجريبية مجانية" },
  { value: "SINGLE", label: "حصة فردية" },
  { value: "MONTHLY", label: "باقة شهرية" },
];

const TIME_SLOTS = ["4:00 م", "6:00 م", "8:00 م"];

type FormState = {
  studentName: string;
  studentPhone: string;
  grade: string;
  sessionType: string;
  date: string;
  timeSlot: string;
};

export default function BookingSection() {
  const [form, setForm] = useState<FormState>({
    studentName: "",
    studentPhone: "",
    grade: GRADES[0],
    sessionType: "TRIAL",
    date: "",
    timeSlot: TIME_SLOTS[0],
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch(`${API_URL}/booking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        const message = Array.isArray(data?.message)
          ? data.message.join("، ")
          : data?.message || "حصل خطأ، حاول تاني";
        throw new Error(message);
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "حصل خطأ، حاول تاني");
    }
  }

  if (status === "success") {
    return (
      <section id="booking" className="px-6 py-24">
        <div className="max-w-xl mx-auto text-center rounded-xl border border-navy-700 bg-navy-900 p-12">
          <span className="inline-flex w-16 h-16 items-center justify-center rounded-full bg-amber text-navy-950 text-3xl font-bold">
            ✓
          </span>
          <h2 className="mt-6 text-2xl font-bold">تم استلام حجزك بنجاح</h2>
          <p className="mt-3 text-gray-200 leading-relaxed">
            هنتواصل معاك على رقم {form.studentPhone} لتأكيد الميعاد قريبًا.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="px-6 py-24">
      <div className="max-w-2xl mx-auto">
        <p className="font-mono text-amber text-sm md:text-base">{"// احجز حصتك"}</p>
        <h2 className="mt-4 text-3xl md:text-5xl font-black">احجز مكانك دلوقتي</h2>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="block text-sm text-gray-200 mb-2">الاسم</label>
            <input
              type="text"
              required
              minLength={2}
              value={form.studentName}
              onChange={(e) => updateField("studentName", e.target.value)}
              className="w-full rounded-lg bg-navy-900 border border-navy-700 px-4 py-3 outline-none focus:border-amber transition-colors"
              placeholder="اسمك الكامل"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-2">رقم الموبايل</label>
            <input
              type="tel"
              required
              pattern="^01[0125][0-9]{8}$"
              value={form.studentPhone}
              onChange={(e) => updateField("studentPhone", e.target.value)}
              className="w-full rounded-lg bg-navy-900 border border-navy-700 px-4 py-3 outline-none focus:border-amber transition-colors"
              placeholder="01012345678"
              dir="ltr"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-2">الصف الدراسي</label>
            <select
              required
              value={form.grade}
              onChange={(e) => updateField("grade", e.target.value)}
              className="w-full rounded-lg bg-navy-900 border border-navy-700 px-4 py-3 outline-none focus:border-amber transition-colors"
            >
              {GRADES.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-2">نوع الحصة</label>
            <select
              required
              value={form.sessionType}
              onChange={(e) => updateField("sessionType", e.target.value)}
              className="w-full rounded-lg bg-navy-900 border border-navy-700 px-4 py-3 outline-none focus:border-amber transition-colors"
            >
              {SESSION_TYPES.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-2">التاريخ</label>
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => updateField("date", e.target.value)}
              className="w-full rounded-lg bg-navy-900 border border-navy-700 px-4 py-3 outline-none focus:border-amber transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-2">الميعاد</label>
            <select
              required
              value={form.timeSlot}
              onChange={(e) => updateField("timeSlot", e.target.value)}
              className="w-full rounded-lg bg-navy-900 border border-navy-700 px-4 py-3 outline-none focus:border-amber transition-colors"
            >
              {TIME_SLOTS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          {status === "error" && <p className="text-red-dot text-sm">{errorMessage}</p>}

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-lg bg-amber hover:bg-amber-dark transition-colors font-bold text-navy-950 font-mono py-4 disabled:opacity-50"
          >
            {status === "loading" ? "جاري الحجز..." : "تأكيد_الحجز()"}
          </button>
        </form>
      </div>
    </section>
  );
}
