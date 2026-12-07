import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code, Eye, MessageSquare, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InicioAuthButtons } from "@/components/landing/InicioAuthButtons";

export const metadata: Metadata = {
  title: "Início · Vitrine",
  description:
    "Crie componentes React com IA: descreva no chat, veja o preview ao vivo e ajuste o código.",
};

const recursos = [
  {
    icon: MessageSquare,
    title: "Chat com IA",
    description:
      "Descreva o componente em linguagem natural e a IA escreve o código para você.",
  },
  {
    icon: Eye,
    title: "Preview ao vivo",
    description: "Veja o componente renderizado na hora, a cada alteração.",
  },
  {
    icon: Code,
    title: "Editor de código",
    description:
      "Abra os arquivos gerados e ajuste o código diretamente no editor.",
  },
];

const passos = [
  {
    title: "Descreva",
    description: "Conte no chat qual componente você quer criar.",
  },
  {
    title: "Gere",
    description: "A IA cria os arquivos e o preview aparece em segundos.",
  },
  {
    title: "Ajuste",
    description: "Peça mudanças no chat ou edite o código no editor.",
  },
];

export default function InicioPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center gap-2 px-6 py-4">
          <Sparkles className="size-5 text-primary" aria-hidden="true" />
          <span className="text-lg font-semibold tracking-tight">Vitrine</span>
          <InicioAuthButtons />
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        <section
          aria-labelledby="inicio-hero-titulo"
          className="flex flex-col items-center py-20 text-center md:py-28"
        >
          <h1
            id="inicio-hero-titulo"
            className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl"
          >
            Crie componentes React com IA
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Descreva o que você precisa no chat, veja o resultado ao vivo e
            ajuste o código — tudo no navegador.
          </p>
          <Button asChild size="lg" className="mt-10">
            <Link href="/">
              Começar
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </section>

        <section aria-labelledby="inicio-recursos-titulo" className="py-16">
          <h2
            id="inicio-recursos-titulo"
            className="text-center text-3xl font-semibold tracking-tight"
          >
            Recursos
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {recursos.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl border border-border bg-card p-6 text-card-foreground"
              >
                <Icon className="size-6 text-primary" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="inicio-como-funciona-titulo" className="py-16">
          <h2
            id="inicio-como-funciona-titulo"
            className="text-center text-3xl font-semibold tracking-tight"
          >
            Como funciona
          </h2>
          <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {passos.map(({ title, description }, i) => (
              <li
                key={title}
                className="rounded-xl border border-border bg-card p-6 text-card-foreground"
              >
                <span
                  aria-hidden="true"
                  className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
