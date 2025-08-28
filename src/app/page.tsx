import { cookies } from "next/headers";
import ClientCurrencyPrice from "./features/currency/components/ClientCurrencyPrice";

export default async function Home() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    throw new Error("Token not found");
  }

  const res = await fetch(
    "https://test.zimapay.com/api/v3/currencies/prices?type=fiat",
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        Version: "1.0.0",
      },
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch: ${res.status} ${text}`);
  }

  const data = await res.json();

  return <ClientCurrencyPrice data={data?.data?.currency_prices} />;
}
