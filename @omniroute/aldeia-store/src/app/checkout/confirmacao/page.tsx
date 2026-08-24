import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-20 text-center">
      <p className="font-mono text-xs uppercase text-ink/50">Pedido confirmado</p>
      <h1 className="mt-2 text-3xl sm:text-4xl">Valeu, Aldeia agradece 🖤</h1>
      <p className="mt-3 text-ink/60">
        Seu pedido {order && <strong className="text-ink">#{order}</strong>} foi recebido.
        Em breve você recebe o código de rastreio no e-mail cadastrado.
      </p>
      <Link
        href="/busca"
        className="mt-8 inline-flex h-12 px-6 items-center bg-ink text-paper font-mono uppercase text-sm"
      >
        Continuar comprando
      </Link>
    </div>
  );
}
