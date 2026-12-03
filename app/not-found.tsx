import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { Wordmark } from "./wordmark";

export default function NotFound() {
  return <main className="wrap missing">
    <Link href="/" aria-label="Dumont Auto Mecânica, início"><Wordmark /></Link>
    <div>
      <p className="display missing-code" aria-hidden="true">404</p>
      <h1 className="display">Página fora de rota.</h1>
      <p>Esse endereço pode ter mudado. Volte ao início para encontrar a oficina.</p>
      <Link href="/" className="button button-red">Voltar ao início <IconArrowUpRight aria-hidden="true" size={20} /></Link>
    </div>
  </main>;
}
