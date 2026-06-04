import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Link href="/ValorPorTipo">Valor Total por Tipo de Producto</Link>
      <Link href="/ProductosPorMoneda">Productos por Moneda</Link>
      <Link href="/PromedioPorCategoria">Promedio por Categoría</Link>
    </div>
  );
}