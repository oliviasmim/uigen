import { test, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";
import InicioPage, { metadata } from "../page";

vi.mock("@/actions", () => ({ signIn: vi.fn(), signUp: vi.fn() }));
vi.mock("@/actions/get-projects", () => ({ getProjects: vi.fn() }));
vi.mock("@/actions/create-project", () => ({ createProject: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

afterEach(() => {
  cleanup();
});

test("exports metadata with the Início title and a description", () => {
  expect(metadata.title).toBe("Início · Vitrine");
  expect(typeof metadata.description).toBe("string");
  expect((metadata.description as string).length).toBeGreaterThan(0);
});

test("renders the Vitrine brand", () => {
  render(<InicioPage />);

  expect(screen.getByText("Vitrine")).toBeDefined();
});

test("renders exactly one h1 with the hero title", () => {
  render(<InicioPage />);

  const h1s = screen.getAllByRole("heading", { level: 1 });
  expect(h1s).toHaveLength(1);
  expect(h1s[0].textContent).toBe("Crie componentes React com IA");
});

test("hero section is labelled by the h1", () => {
  render(<InicioPage />);

  const hero = screen.getByRole("region", {
    name: "Crie componentes React com IA",
  });
  expect(hero).toBeDefined();
  expect(
    within(hero).getByRole("heading", { level: 1 }).textContent
  ).toBe("Crie componentes React com IA");
});

test("renders the hero subtitle", () => {
  render(<InicioPage />);

  expect(
    screen.getByText(
      "Descreva o que você precisa no chat, veja o resultado ao vivo e ajuste o código — tudo no navegador."
    )
  ).toBeDefined();
});

test("renders a Começar link pointing at /", () => {
  render(<InicioPage />);

  const link = screen.getByRole("link", { name: "Começar" });
  expect(link.tagName).toBe("A");
  expect(link.getAttribute("href")).toBe("/");
});

test("renders the Recursos section with exactly 3 feature cards in order", () => {
  render(<InicioPage />);

  const recursos = screen.getByRole("region", { name: "Recursos" });
  expect(
    within(recursos).getByRole("heading", { level: 2 }).textContent
  ).toBe("Recursos");

  const h3s = within(recursos).getAllByRole("heading", { level: 3 });
  expect(h3s.map((h) => h.textContent)).toEqual([
    "Chat com IA",
    "Preview ao vivo",
    "Editor de código",
  ]);

  expect(
    within(recursos).getByText(
      "Descreva o componente em linguagem natural e a IA escreve o código para você."
    )
  ).toBeDefined();
  expect(
    within(recursos).getByText(
      "Veja o componente renderizado na hora, a cada alteração."
    )
  ).toBeDefined();
  expect(
    within(recursos).getByText(
      "Abra os arquivos gerados e ajuste o código diretamente no editor."
    )
  ).toBeDefined();
});

test("each Recursos card pairs its title with its own description", () => {
  render(<InicioPage />);

  const recursos = screen.getByRole("region", { name: "Recursos" });
  const pairs: Array<[string, string]> = [
    [
      "Chat com IA",
      "Descreva o componente em linguagem natural e a IA escreve o código para você.",
    ],
    [
      "Preview ao vivo",
      "Veja o componente renderizado na hora, a cada alteração.",
    ],
    [
      "Editor de código",
      "Abra os arquivos gerados e ajuste o código diretamente no editor.",
    ],
  ];

  for (const [title, description] of pairs) {
    const heading = within(recursos).getByRole("heading", {
      level: 3,
      name: title,
    });
    const card = heading.parentElement as HTMLElement;
    expect(within(card).getByText(description)).toBeDefined();
  }
});

test("renders Como funciona with an ordered list of 3 steps in order", () => {
  render(<InicioPage />);

  const comoFunciona = screen.getByRole("region", { name: "Como funciona" });
  expect(
    within(comoFunciona).getByRole("heading", { level: 2 }).textContent
  ).toBe("Como funciona");

  const list = within(comoFunciona).getByRole("list");
  expect(list.tagName).toBe("OL");

  const items = within(list).getAllByRole("listitem");
  expect(items).toHaveLength(3);

  const expected: Array<[string, string]> = [
    ["Descreva", "Conte no chat qual componente você quer criar."],
    ["Gere", "A IA cria os arquivos e o preview aparece em segundos."],
    ["Ajuste", "Peça mudanças no chat ou edite o código no editor."],
  ];

  items.forEach((item, i) => {
    const [title, description] = expected[i];
    expect(
      within(item).getByRole("heading", { level: 3 }).textContent
    ).toBe(title);
    expect(within(item).getByText(description)).toBeDefined();
  });
});

test("heading hierarchy: one h1, two h2, six h3", () => {
  render(<InicioPage />);

  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(
    screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)
  ).toEqual(["Recursos", "Como funciona"]);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6);
});

test("header renders Entrar and Criar conta buttons and no dialog", () => {
  render(<InicioPage />);

  const header = screen.getByRole("banner");
  expect(within(header).getByText("Vitrine")).toBeDefined();
  expect(within(header).getByRole("button", { name: "Entrar" })).toBeDefined();
  expect(
    within(header).getByRole("button", { name: "Criar conta" })
  ).toBeDefined();
  expect(screen.queryByRole("dialog")).toBeNull();
});
