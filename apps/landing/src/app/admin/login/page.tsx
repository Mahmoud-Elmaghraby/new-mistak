"use client";

import { useActionState } from "react";
import { loginAction } from "../actions";

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, {
    error: "",
  });

  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-navy-950 text-white">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <p className="font-mono text-amber text-sm">{"// لوحة التحكم"}</p>
          <h1 className="mt-2 text-2xl font-bold">تسجيل الدخول</h1>
        </div>

        <form action={formAction} className="space-y-5">
          <div>
            <label className="block text-sm text-gray-200 mb-2">الإيميل</label>
            <input
              type="email"
              name="email"
              required
              dir="ltr"
              className="w-full rounded-lg bg-navy-900 border border-navy-700 px-4 py-3 outline-none focus:border-amber transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-2">الباسورد</label>
            <input
              type="password"
              name="password"
              required
              dir="ltr"
              className="w-full rounded-lg bg-navy-900 border border-navy-700 px-4 py-3 outline-none focus:border-amber transition-colors"
            />
          </div>

          {state?.error && <p className="text-red-dot text-sm">{state.error}</p>}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-lg bg-amber hover:bg-amber-dark transition-colors font-bold text-navy-950 font-mono py-3 disabled:opacity-50"
          >
            {isPending ? "جاري الدخول..." : "دخول()"}
          </button>
        </form>
      </div>
    </main>
  );
}
