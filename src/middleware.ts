import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("token");
  // اگه توکن وجود نداشته باشه → لاگین کن
  if (!token?.value) {
    const res = await fetch("https://test.zimapay.com/api/v3/user/login", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "device-id": "pwa",
        Version: "1.0.0",
      },
      body: JSON.stringify({
        phone_prefix: "+98",
        phone: "09965291816",
        password: "123qweASD@",
        firebase_token: "23141",
      }),
    });

    console.log("token",res)
    if (!res.ok) {
      return NextResponse.json({ error: "Login failed" }, { status: 401 });
    }

    const data = await res.json();

    // ذخیره توکن در کوکی httpOnly
    const response = NextResponse.next();
    response.cookies.set("token", data.data.token, {
      httpOnly: true,
   
    });

    return response;
  }

  // اگه توکن داشت، ادامه بده
  return NextResponse.next();
}
