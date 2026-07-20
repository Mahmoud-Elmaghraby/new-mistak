"use client";

import { useState, useEffect } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

const SESSION_TYPES = [
  { value: "TRIAL", label: "حصة تجريبية مجانية" },
  { value: "PRIVATE", label: "حصة برايفت (فردي)" },
  { value: "MONTHLY", label: "اشتراك شهري (مجموعة)" },
];

const MODE_OPTIONS = [
  { value: "OFFLINE", label: "أوفلاين (حضوري)" },
  { value: "ONLINE", label: "أونلاين" },
];

const DAY_LABELS: Record<string, string> = {
  SATURDAY: "السبت",
  SUNDAY: "الأحد",
  MONDAY: "الإثنين",
  TUESDAY: "الثلاثاء",
  WEDNESDAY: "الأربعاء",
  THURSDAY: "الخميس",
  FRIDAY: "الجمعة",
};

function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "م" : "ص";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${m.toString().padStart(2, "0")} ${period}`;
}

type GradeLevel = { id: string; name: string };
type Group = {
  id: string;
  name: string;
  days: string[];
  startTime: string;
  endTime: string;
  mode: "ONLINE" | "OFFLINE";
  gradeLevel: { id: string; name: string };
  capacity: number;
  spotsLeft: number;
};

type FormState = {
  studentName: string;
  studentPhone: string;
  grade: string;
  sessionType: string;
  preferredMode: string;
  groupId: string;
};

export default function BookingSection() {
  const [grades, setGrades] = useState<GradeLevel[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  const [form, setForm] = useState<FormState>({
    studentName: "",
    studentPhone: "",
    grade: "",
    sessionType: "TRIAL",
    preferredMode: "",
    groupId: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const [gradesRes, groupsRes] = await Promise.all([
          fetch(`${API_URL}/grade-levels`),
          fetch(`${API_URL}/groups`),
        ]);
        const gradesData = await gradesRes.json();
        const groupsData = await groupsRes.json();
        setGrades(gradesData);
        setGroups(groupsData);
        if (gradesData.length > 0) {
          setForm((prev) => ({ ...prev, grade: gradesData[0].name }));
        }
      } catch {
        setErrorMessage("فيه مشكلة في تحميل البيانات، حاول تعمل refresh للصفحة");
      } finally {
        setLoadingData(false);
      }
    }
    loadData();
  }, []);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
      ...(key === "grade" || key === "preferredMode" ? { groupId: "" } : {}),
    }));
  }

  const filteredGroups = groups.filter(
    (g) => g.gradeLevel.name === form.grade && (!form.preferredMode || g.mode === form.preferredMode)
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!form.preferredMode) {
      setStatus("error");
      setErrorMessage("لازم تختار أونلاين ولا أوفلاين");
      return;
    }

    if (form.sessionType === "MONTHLY" && !form.groupId) {
      setStatus("error");
      setErrorMessage("لازم تختار مجموعة عشان تكمل الاشتراك الشهري");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const payload: Record<string, string> = {
        studentName: form.studentName,
        studentPhone: form.studentPhone,
        grade: form.grade,
        sessionType: form.sessionType,
        preferredMode: form.preferredMode,
      };
      if (form.sessionType === "MONTHLY") {
        payload.groupId = form.groupId;
      }

      const res = await fetch(`${API_URL}/booking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
    const isGroup = form.sessionType === "MONTHLY";
    return (
      <section id="booking" className="px-6 py-24">
        <div className="max-w-xl mx-auto text-center rounded-xl border border-navy-700 bg-navy-900 p-12">
          <span className="inline-flex w-16 h-16 items-center justify-center rounded-full bg-amber text-navy-950 text-3xl font-bold">
            ✓
          </span>
          <h2 className="mt-6 text-2xl font-bold">
            {isGroup ? "تم الانضمام للمجموعة بنجاح" : "تم استلام طلبك بنجاح"}
          </h2>
          <p className="mt-3 text-gray-200 leading-relaxed">
            {isGroup
              ? `هتتواصل معاك قريبًا على رقم ${form.studentPhone} بتفاصيل بداية الحصص.`
              : `هنتواصل معاك على رقم ${form.studentPhone} قريبًا عشان نحدد الميعاد المناسب.`}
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

        {loadingData ? (
          <p className="mt-8 text-gray-400">جاري تحميل البيانات...</p>
        ) : (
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
                {grades.map((g) => (
                  <option key={g.id} value={g.name}>{g.name}</option>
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
              <label className="block text-sm text-gray-200 mb-2">أونلاين ولا أوفلاين؟</label>
              <div className="grid grid-cols-2 gap-3">
                {MODE_OPTIONS.map((m) => (
                  <button
                    type="button"
                    key={m.value}
                    onClick={() => updateField("preferredMode", m.value)}
                    className={`rounded-lg border px-4 py-3 font-bold transition-colors ${
                      form.preferredMode === m.value
                        ? "border-amber bg-amber/10 text-amber"
                        : "border-navy-700 hover:border-amber/50"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {form.sessionType === "MONTHLY" ? (
              <div>
                <label className="block text-sm text-gray-200 mb-2">اختار المجموعة</label>
                {!form.preferredMode ? (
                  <p className="text-sm text-gray-400 rounded-lg border border-navy-700 px-4 py-3">
                    اختار أونلاين ولا أوفلاين الأول عشان نوريك المجاميع المتاحة.
                  </p>
                ) : filteredGroups.length === 0 ? (
                  <p className="text-sm text-gray-400 rounded-lg border border-navy-700 px-4 py-3">
                    لسه مفيش مجاميع {form.preferredMode === "ONLINE" ? "أونلاين" : "أوفلاين"} متاحة للصف ده، جرب تختار "حصة برايفت" أو تواصل معانا مباشرة.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {filteredGroups.map((g) => {
                      const isFull = g.spotsLeft <= 0;
                      const isSelected = form.groupId === g.id;
                      return (
                        <button
                          type="button"
                          key={g.id}
                          disabled={isFull}
                          onClick={() => updateField("groupId", g.id)}
                          className={`w-full text-right rounded-lg border px-4 py-3 transition-colors ${
                            isFull
                              ? "border-navy-700 opacity-40 cursor-not-allowed"
                              : isSelected
                              ? "border-amber bg-amber/10"
                              : "border-navy-700 hover:border-amber/50"
                          }`}
                        >
                          <span className="font-bold">
                            {g.days.map((d) => DAY_LABELS[d]).join(" و")} — {formatTime(g.startTime)} إلى {formatTime(g.endTime)}
                          </span>
                          <p className="mt-1 text-xs text-gray-400">
                            {isFull ? "مكتملة العدد" : `متبقي ${g.spotsLeft} من ${g.capacity} أماكن`}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-gray-400 rounded-lg border border-navy-700 px-4 py-3">
                هنتواصل معاك بعد التسجيل عشان نحدد الميعاد المناسب ليك.
              </p>
            )}

            {status === "error" && <p className="text-red-dot text-sm">{errorMessage}</p>}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-lg bg-amber hover:bg-amber-dark transition-colors font-bold text-navy-950 font-mono py-4 disabled:opacity-50"
            >
              {status === "loading" ? "جاري الإرسال..." : "تأكيد_الحجز()"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
