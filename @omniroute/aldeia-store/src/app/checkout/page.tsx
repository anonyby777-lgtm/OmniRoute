"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart, selectCount, selectSubtotalCents, selectShippingCents, selectTotalCents } from "@/store/cart";
import { formatBRL } from "@/types/product";

type Step = "address" | "shipping" | "payment" | "review";

interface Address {
  name: string;
  cep: string;
  street: string;
  number: string;
  city: string;
  state: string;
  phone: string;
}

const steps: { id: Step; label: string }[] = [
  { id: "address", label: "Endereço" },
  { id: "shipping", label: "Frete" },
  { id: "payment", label: "Pagamento" },
  { id: "review", label: "Revisão" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const count = useCart(selectCount);
  const sub = useCart(selectSubtotalCents);
  const ship = useCart(selectShippingCents);
  const total = useCart(selectTotalCents);

  const [step, setStep] = useState<Step>("address");
  const [address, setAddress] = useState<Address>({
    name: "",
    cep: "",
    street: "",
    number: "",
    city: "",
    state: "",
    phone: "",
  });
  const [payment, setPayment] = useState<"pix" | "card" | "boleto">("pix");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (count === 0) {
    if (typeof window !== "undefined") router.replace("/carrinho");
    return null;
  }

  const next = () => {
    const i = steps.findIndex((s) => s.id === step);
    if (i < steps.length - 1) setStep(steps[i + 1].id);
  };
  const back = () => {
    const i = steps.findIndex((s) => s.id === step);
    if (i > 0) setStep(steps[i - 1].id);
  };

  const submit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ items, address, payment, total }),
      });
      if (!res.ok) throw new Error("Falha ao criar pedido");
      const data = (await res.json()) as { orderId: string };
      clear();
      router.push(`/checkout/confirmacao?order=${data.orderId}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro inesperado");
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
      <h1 className="text-3xl sm:text-4xl mb-8">Checkout</h1>

      <ol className="flex flex-wrap gap-2 mb-10 text-xs font-mono uppercase">
        {steps.map((s, i) => {
          const active = s.id === step;
          const done = steps.findIndex((x) => x.id === step) > i;
          return (
            <li
              key={s.id}
              className={[
                "px-3 py-2 border",
                active
                  ? "border-ink bg-ink text-paper"
                  : done
                    ? "border-ink/40 text-ink"
                    : "border-ink/15 text-ink/40",
              ].join(" ")}
            >
              {i + 1}. {s.label}
            </li>
          );
        })}
      </ol>

      <div className="grid lg:grid-cols-[1fr,360px] gap-10">
        <section>
          {step === "address" && (
            <AddressForm value={address} onChange={setAddress} onNext={next} />
          )}
          {step === "shipping" && (
            <ShippingChoice
              city={address.city}
              onBack={back}
              onNext={next}
            />
          )}
          {step === "payment" && (
            <PaymentChoice
              value={payment}
              onChange={setPayment}
              onBack={back}
              onNext={next}
            />
          )}
          {step === "review" && (
            <Review
              address={address}
              payment={payment}
              error={error}
              submitting={submitting}
              onBack={back}
              onConfirm={submit}
            />
          )}
        </section>

        <aside className="border border-ink/10 p-6 h-fit sticky top-20">
          <h2 className="font-mono text-xs uppercase text-ink/60">Resumo</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {items.map((it) => (
              <li key={`${it.slug}-${it.size}`} className="flex justify-between">
                <span className="truncate pr-2">
                  {it.qty}× {it.name} <span className="text-ink/40">({it.size})</span>
                </span>
                <span>{formatBRL(it.priceCents * it.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 pt-4 border-t border-ink/10 space-y-1 text-sm">
            <Row label="Subtotal" value={formatBRL(sub)} />
            <Row label="Frete" value={ship === 0 ? "Grátis" : formatBRL(ship)} />
            <div className="flex justify-between font-medium pt-2 border-t border-ink/10">
              <dt>Total</dt>
              <dd>{formatBRL(total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-ink/60">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function AddressForm({
  value,
  onChange,
  onNext,
}: {
  value: Address;
  onChange: (a: Address) => void;
  onNext: () => void;
}) {
  const set = (k: keyof Address) => (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange({ ...value, [k]: e.target.value });

  const valid =
    value.name && value.cep.replace(/\D/g, "").length === 8 && value.street && value.city && value.state && value.phone;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (valid) onNext();
      }}
      className="space-y-4"
    >
      <h2 className="text-xl">Endereço de entrega</h2>
      <Field id="name" label="Nome completo" value={value.name} onChange={set("name")} required />
      <div className="grid sm:grid-cols-2 gap-4">
        <Field id="cep" label="CEP" value={value.cep} onChange={set("cep")} required />
        <Field id="phone" label="Telefone" value={value.phone} onChange={set("phone")} required />
      </div>
      <div className="grid sm:grid-cols-[1fr,120px] gap-4">
        <Field id="street" label="Rua" value={value.street} onChange={set("street")} required />
        <Field id="number" label="Número" value={value.number} onChange={set("number")} />
      </div>
      <div className="grid sm:grid-cols-[1fr,80px] gap-4">
        <Field id="city" label="Cidade" value={value.city} onChange={set("city")} required />
        <Field id="state" label="UF" value={value.state} onChange={set("state")} required maxLength={2} />
      </div>
      <button
        type="submit"
        disabled={!valid}
        className="h-12 px-6 bg-ink text-paper font-mono uppercase text-sm hover:bg-ink/85 disabled:opacity-50"
      >
        Continuar
      </button>
    </form>
  );
}

function Field({
  id, label, ...rest
}: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label htmlFor={id} className="block">
      <span className="text-xs font-mono uppercase text-ink/60">{label}</span>
      <input
        id={id}
        {...rest}
        className="mt-1 w-full h-11 border border-ink/20 bg-paper px-3 text-sm focus:border-ink outline-none"
      />
    </label>
  );
}

function ShippingChoice({
  city,
  onBack,
  onNext,
}: {
  city: string;
  onBack: () => void;
  onNext: () => void;
}) {
  const isFormiga = city.toLowerCase().includes("formiga");
  return (
    <div className="space-y-4">
      <h2 className="text-xl">Frete</h2>
      <ul className="border border-ink/10 divide-y divide-ink/10">
        <li className="p-4 flex justify-between">
          <span>PAC (5–8 dias úteis)</span>
          <span className="text-ink/60">{isFormiga ? "R$ 9,90" : "R$ 24,90"}</span>
        </li>
        <li className="p-4 flex justify-between">
          <span>SEDEX (2–3 dias úteis)</span>
          <span className="text-ink/60">{isFormiga ? "R$ 19,90" : "R$ 39,90"}</span>
        </li>
        <li className="p-4 flex justify-between">
          <span>Retirada em Formiga/MG</span>
          <span className="text-accent">Grátis</span>
        </li>
      </ul>
      <div className="flex gap-2">
        <button onClick={onBack} className="h-12 px-6 border border-ink/20 font-mono uppercase text-sm">Voltar</button>
        <button onClick={onNext} className="h-12 px-6 bg-ink text-paper font-mono uppercase text-sm">Continuar</button>
      </div>
    </div>
  );
}

function PaymentChoice({
  value, onChange, onBack, onNext,
}: {
  value: "pix" | "card" | "boleto";
  onChange: (v: "pix" | "card" | "boleto") => void;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl">Pagamento</h2>
      <ul className="border border-ink/10 divide-y divide-ink/10">
        {[
          { v: "pix", t: "Pix", d: "Aprovação imediata · 5% off" },
          { v: "card", t: "Cartão de crédito", d: "Até 3x sem juros" },
          { v: "boleto", t: "Boleto bancário", d: "Vencimento em 2 dias úteis" },
        ].map((o) => (
          <li key={o.v}>
            <label className="p-4 flex items-start gap-3 cursor-pointer hover:bg-ink/5">
              <input
                type="radio"
                name="payment"
                value={o.v}
                checked={value === o.v}
                onChange={() => onChange(o.v as "pix" | "card" | "boleto")}
                className="mt-1"
              />
              <span>
                <span className="block font-medium">{o.t}</span>
                <span className="text-xs text-ink/60">{o.d}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        <button onClick={onBack} className="h-12 px-6 border border-ink/20 font-mono uppercase text-sm">Voltar</button>
        <button onClick={onNext} className="h-12 px-6 bg-ink text-paper font-mono uppercase text-sm">Revisar pedido</button>
      </div>
    </div>
  );
}

function Review({
  address, payment, error, submitting, onBack, onConfirm,
}: {
  address: Address;
  payment: string;
  error: string | null;
  submitting: boolean;
  onBack: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl">Revisão</h2>
      <div className="border border-ink/10 p-4 text-sm">
        <p className="font-mono text-xs uppercase text-ink/60">Entrega</p>
        <p>{address.name}</p>
        <p>{address.street}, {address.number}</p>
        <p>{address.city} / {address.state} · CEP {address.cep}</p>
      </div>
      <div className="border border-ink/10 p-4 text-sm">
        <p className="font-mono text-xs uppercase text-ink/60">Pagamento</p>
        <p className="capitalize">
          {payment === "pix" ? "Pix" : payment === "card" ? "Cartão de crédito" : "Boleto"}
        </p>
      </div>
      {error && <p className="text-sm text-accent">{error}</p>}
      <div className="flex gap-2">
        <button onClick={onBack} className="h-12 px-6 border border-ink/20 font-mono uppercase text-sm">Voltar</button>
        <button
          onClick={onConfirm}
          disabled={submitting}
          className="h-12 px-6 bg-accent text-paper font-mono uppercase text-sm hover:bg-accent/90 disabled:opacity-50"
        >
          {submitting ? "Enviando…" : "Confirmar pedido"}
        </button>
      </div>
    </div>
  );
}
