import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  createGradeAction,
  toggleGradeAction,
  deleteGradeAction,
  createSlotAction,
  deleteSlotAction,
} from "../actions";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export default async function AdminSettingsPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;
  if (!token) redirect("/admin/login");

  const [gradesRes, slotsRes] = await Promise.all([
    fetch(`${API_URL}/grade-levels/all`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    }),
    fetch(`${API_URL}/available-slots/all`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    }),
  ]);

  if (gradesRes.status === 401 || slotsRes.status === 401) redirect("/admin/login");

  const grades = await gradesRes.json();
  const slots = await slotsRes.json();

  return (
    <main className="min-h-screen px-6 py-10 bg-navy-950 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="font-mono text-amber text-sm">{"// الإعدادات"}</p>
            <h1 className="mt-1 text-2xl font-bold">الصفوف والمواعيد</h1>
          </div>
          <Link
            href="/admin"
            className="px-4 py-2 rounded-lg border border-navy-700 text-sm hover:bg-navy-900 transition-colors"
          >
            الحجوزات
          </Link>
        </div>

        <section className="rounded-xl border border-navy-700 bg-navy-900 p-6 mb-8">
          <h2 className="font-bold mb-4">الصفوف الدراسية</h2>

          <form action={createGradeAction} className="flex gap-3 mb-6">
            <input
              type="text"
              name="name"
              required
              placeholder="اسم الصف (مثال: الصف الأول الثانوي)"
              className="flex-1 rounded-lg bg-navy-950 border border-navy-700 px-4 py-2 outline-none focus:border-amber transition-colors text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-amber text-navy-950 font-bold text-sm hover:bg-amber-dark transition-colors"
            >
              إضافة
            </button>
          </form>

          <div className="space-y-2">
            {grades.map((g: any) => (
              <div
                key={g.id}
                className="flex items-center justify-between rounded-lg border border-navy-700 px-4 py-3"
              >
                <span className={g.isActive ? "" : "text-gray-400 line-through"}>{g.name}</span>
                <div className="flex gap-2">
                  <form action={toggleGradeAction.bind(null, g.id, !g.isActive)}>
                    <button className="text-xs px-3 py-1.5 rounded-md border border-navy-700 hover:bg-navy-800 transition-colors">
                      {g.isActive ? "إخفاء" : "تفعيل"}
                    </button>
                  </form>
                  <form action={deleteGradeAction.bind(null, g.id)}>
                    <button className="text-xs px-3 py-1.5 rounded-md border border-red-dot text-red-dot hover:bg-red-dot/10 transition-colors">
                      حذف
                    </button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-navy-700 bg-navy-900 p-6">
          <h2 className="font-bold mb-4">المواعيد المتاحة</h2>

          <form action={createSlotAction} className="flex flex-col sm:flex-row gap-3 mb-6">
            <input
              type="date"
              name="date"
              required
              className="rounded-lg bg-navy-950 border border-navy-700 px-4 py-2 outline-none focus:border-amber transition-colors text-sm"
            />
            <input
              type="text"
              name="timeSlot"
              required
              placeholder="مثال: 6:00 م"
              className="flex-1 rounded-lg bg-navy-950 border border-navy-700 px-4 py-2 outline-none focus:border-amber transition-colors text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-amber text-navy-950 font-bold text-sm hover:bg-amber-dark transition-colors"
            >
              إضافة
            </button>
          </form>

          <div className="space-y-2">
            {slots.map((s: any) => (
              <div
                key={s.id}
                className="flex items-center justify-between rounded-lg border border-navy-700 px-4 py-3"
              >
                <span>
                  {new Date(s.date).toLocaleDateString("ar-EG")} — {s.timeSlot}
                  {s.isBooked && <span className="text-amber text-xs mr-2">(محجوز)</span>}
                </span>
                {!s.isBooked && (
                  <form action={deleteSlotAction.bind(null, s.id)}>
                    <button className="text-xs px-3 py-1.5 rounded-md border border-red-dot text-red-dot hover:bg-red-dot/10 transition-colors">
                      حذف
                    </button>
                  </form>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
