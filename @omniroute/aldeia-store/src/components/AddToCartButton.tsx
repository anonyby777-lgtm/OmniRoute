"use client";

import { useState } from "react";
import { useCart } from "@/store/cart";
import { Button } from "@/components/ui/Button";
import type { CardProduct, ProductSize } from "@/types/product";

interface Props {
  product: CardProduct;
  size: ProductSize;
  qty?: number;
  className?: string;
}

export default function AddToCartButton({
  product,
  size,
  qty = 1,
  className,
}: Props) {
  const add = useCart((s) => s.add);
  const [justAdded, setJustAdded] = useState(false);

  const onClick = () => {
    add(product, size, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <Button
      onClick={onClick}
      size="lg"
      fullWidth
      className={className}
      disabled={product.stock !== undefined && product.stock <= 0}
      aria-label={`Adicionar ${product.name} tamanho ${size} ao carrinho`}
    >
      {justAdded
        ? "✓ Adicionado"
        : product.stock !== undefined && product.stock <= 0
          ? "Esgotado"
          : "Adicionar à sacola"}
    </Button>
  );
}
