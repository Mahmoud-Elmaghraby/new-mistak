"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

type LoginState = { error: string };

export async function loginAction(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    return { error: "الإيميل أو الباسورد غلط" };
  }

  const data = await res.json();
  const cookieStore = await cookies();
  cookieStore.set("admin_token", data.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });

  redirect("/admin");
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_token");
  redirect("/admin/login");
}

export async function updateStatusAction(id: string, status: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;
  if (!token) redirect("/admin/login");

  await fetch(`${API_URL}/booking/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  revalidatePath("/admin");
}

async function getAdminToken() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;
  if (!token) redirect("/admin/login");
  return token;
}

export async function createGradeAction(formData: FormData) {
  const token = await getAdminToken();
  const name = formData.get("name") as string;

  await fetch(`${API_URL}/grade-levels`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ name }),
  });

  revalidatePath("/admin/settings");
}

export async function toggleGradeAction(id: string, isActive: boolean) {
  const token = await getAdminToken();

  await fetch(`${API_URL}/grade-levels/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ isActive }),
  });

  revalidatePath("/admin/settings");
}

export async function deleteGradeAction(id: string) {
  const token = await getAdminToken();

  await fetch(`${API_URL}/grade-levels/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  revalidatePath("/admin/settings");
}

export async function createSlotAction(formData: FormData) {
  const token = await getAdminToken();
  const date = formData.get("date") as string;
  const timeSlot = formData.get("timeSlot") as string;

  await fetch(`${API_URL}/available-slots`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ date, timeSlot }),
  });

  revalidatePath("/admin/settings");
}

export async function deleteSlotAction(id: string) {
  const token = await getAdminToken();

  await fetch(`${API_URL}/available-slots/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  revalidatePath("/admin/settings");
}
