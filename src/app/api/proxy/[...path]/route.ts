import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API_BASE = "https://test.zimapay.com/api/v3";

export async function ALL(
  req: Request,
  context: { params: { path: string[] } }
) {
  const params = await context.params;

  const cookieStore = await cookies();
  const token = cookieStore.get("token");
  if (!token?.value) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const targetPath = params.path.join("/");
  const incomingUrl = new URL(req.url);
  const query = incomingUrl.search || "";
  const url = `${API_BASE}/${targetPath}${query}`;
  console.log(url);
  const method = req.method;
  const body = method !== "GET" ? await req.text() : undefined;

  try {
    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token.value}`,
        "device-id": "pwa",
        Version: "1.0.0",
      },
      body,
    });

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch from API" },
      { status: 500 }
    );
  }
}

export { ALL as GET, ALL as POST, ALL as PUT, ALL as DELETE };
