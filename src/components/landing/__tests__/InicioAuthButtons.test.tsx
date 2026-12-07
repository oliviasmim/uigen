import { test, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InicioAuthButtons } from "../InicioAuthButtons";

vi.mock("@/actions", () => ({ signIn: vi.fn(), signUp: vi.fn() }));
vi.mock("@/actions/get-projects", () => ({ getProjects: vi.fn() }));
vi.mock("@/actions/create-project", () => ({ createProject: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

afterEach(() => {
  cleanup();
});

test("renders Entrar and Criar conta buttons and no dialog initially", () => {
  render(<InicioAuthButtons />);

  expect(screen.getByRole("button", { name: "Entrar" })).toBeDefined();
  expect(screen.getByRole("button", { name: "Criar conta" })).toBeDefined();
  expect(screen.queryByRole("dialog")).toBeNull();
});

test("clicking Entrar opens the sign-in dialog with email and password", async () => {
  const user = userEvent.setup();
  render(<InicioAuthButtons />);

  await user.click(screen.getByRole("button", { name: "Entrar" }));

  const dialog = screen.getByRole("dialog", { name: "Welcome back" });
  expect(dialog).toBeDefined();
  expect(screen.getByLabelText(/email/i)).toBeDefined();
  expect(screen.getByLabelText(/password/i)).toBeDefined();
});

test("clicking Criar conta opens the sign-up dialog", async () => {
  const user = userEvent.setup();
  render(<InicioAuthButtons />);

  await user.click(screen.getByRole("button", { name: "Criar conta" }));

  expect(screen.getByRole("dialog", { name: "Create an account" })).toBeDefined();
  expect(screen.getByLabelText(/email/i)).toBeDefined();
});

test("Escape closes the dialog", async () => {
  const user = userEvent.setup();
  render(<InicioAuthButtons />);

  await user.click(screen.getByRole("button", { name: "Entrar" }));
  expect(screen.getByRole("dialog")).toBeDefined();

  await user.keyboard("{Escape}");

  expect(screen.queryByRole("dialog")).toBeNull();
});

test("mode follows the last button clicked after closing", async () => {
  const user = userEvent.setup();
  render(<InicioAuthButtons />);

  await user.click(screen.getByRole("button", { name: "Entrar" }));
  expect(screen.getByRole("dialog", { name: "Welcome back" })).toBeDefined();
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).toBeNull();

  await user.click(screen.getByRole("button", { name: "Criar conta" }));
  expect(screen.getByRole("dialog", { name: "Create an account" })).toBeDefined();
  await user.keyboard("{Escape}");

  await user.click(screen.getByRole("button", { name: "Entrar" }));
  expect(screen.getByRole("dialog", { name: "Welcome back" })).toBeDefined();
});

test("in-dialog mode toggle does not leak into the next open", async () => {
  const user = userEvent.setup();
  render(<InicioAuthButtons />);

  await user.click(screen.getByRole("button", { name: "Entrar" }));
  await user.click(screen.getByRole("button", { name: "Sign up" }));
  expect(screen.getByRole("dialog", { name: "Create an account" })).toBeDefined();
  await user.keyboard("{Escape}");

  await user.click(screen.getByRole("button", { name: "Entrar" }));
  expect(screen.getByRole("dialog", { name: "Welcome back" })).toBeDefined();
});
