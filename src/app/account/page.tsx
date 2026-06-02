import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { SubscribeButton } from "@/components/SubscribeButton";

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <div className="mx-auto max-w-md space-y-4 rounded-xl border border-slate-800 bg-slate-900/40 p-6">
      <h1 className="text-2xl font-semibold">Contul meu</h1>
      <p className="text-slate-300">{user.email}</p>
      {user.isPremium ? (
        <p className="text-sky-400">
          Abonament Premium activ ★ — ai acces la tot conținutul.
        </p>
      ) : (
        <>
          <p className="text-slate-400">
            Deblochează toate cursurile, trucurile și normativele premium.
          </p>
          <SubscribeButton />
        </>
      )}
    </div>
  );
}
