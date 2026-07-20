import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { logoutAction, updateStatusAction } from "./actions";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

const STATUS_LABELS: Record<string, string> = {
  PENDING: "قيد الانتظار",
  CONFIRMED: "مؤكد",
  CANCELLED: "ملغي",
};

const SESSION_LABELS: Record<string, string> = {
  TRIAL: "حصة تجريبية",
  SINGLE: "حصة فردية",
  MONTHLY: "باقة شهرية",
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;

  if (!token) {
    redirect("/admin/login");
  }

  const res = await fetch(`${API_URL}/booking`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (res.status === 401) {
    redirect("/admin/login");
  }

  const bookings = await res.json();

  return (
    <main className="min-h-screen px-6 py-10 bg-navy-950 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="font-mono text-amber text-sm">{"// لوحة التحكم"}</p>
            <h1 className="mt-1 text-2xl font-bold">الحجوزات ({bookings.length})</h1>
          </div>
          <div className="flex gap-3">
            <Link
              href="/admin/settings"
              className="px-4 py-2 rounded-lg border border-navy-700 text-sm hover:bg-navy-900 transition-colors"
            >
              الصفوف والمواعيد
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg border border-navy-700 text-sm hover:bg-navy-900 transition-colors"
              >
                تسجيل الخروج
              </button>
            </form>
          </div>
        </div>

        <div className="rounded-xl border border-navy-700 overflow-hidden overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-navy-900 text-gray-400">
              <tr>
                <th className="px-4 py-3 text-right">الاسم</th>
                <th className="px-4 py-3 text-right">الموبايل</th>
                <th className="px-4 py-3 text-right">الصف</th>
                <th className="px-4 py-3 text-right">النوع</th>
                <th className="px-4 py-3 text-right">الميعاد</th>
                <th className="px-4 py-3 text-right">الحالة</th>
                <th className="px-4 py-3 text-right">إجراء</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b: any) => (
                <tr key={b.id} className="border-t border-navy-700">
                  <td className="px-4 py-3">{b.student.name}</td>
                  <td className="px-4 py-3" dir="ltr">{b.student.phone}</td>
                  <td className="px-4 py-3">{b.student.grade}</td>
                  <td className="px-4 py-3">{SESSION_LABELS[b.sessionType] || b.sessionType}</td>
                  <td className="px-4 py-3">
                    {new Date(b.date).toLocaleDateString("ar-EG")} — {b.timeSlot}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        b.status === "CONFIRMED"
                          ? "text-green-dot"
                          : b.status === "CANCELLED"
                          ? "text-red-dot"
                          : "text-amber"
                      }
                    >
                      {STATUS_LABELS[b.status] || b.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <form action={updateStatusAction.bind(null, b.id, "CONFIRMED")}>
                        <button className="px-3 py-1.5 rounded-md bg-green-dot/10 border border-green-dot text-green-dot text-xs hover:bg-green-dot/20 transition-colors">
                          تأكيد
                        </button>
                      </form>
                      <form action={updateStatusAction.bind(null, b.id, "CANCELLED")}>
                        <button className="px-3 py-1.5 rounded-md bg-red-dot/10 border border-red-dot text-red-dot text-xs hover:bg-red-dot/20 transition-colors">
                          إلغاء
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
