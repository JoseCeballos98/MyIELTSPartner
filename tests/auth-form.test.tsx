import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AuthForm } from "@/components/auth-form";

const noopAction = vi.fn(async () => ({ error: null, message: null }));

afterEach(cleanup);

describe("AuthForm", () => {
  it("renders email and password fields and a submit button", () => {
    render(
      <AuthForm
        action={noopAction}
        submitLabel="Sign in"
        autoCompletePassword="current-password"
      />,
    );

    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeEnabled();
  });

  it("requires a minimum password length of 8", () => {
    render(
      <AuthForm
        action={noopAction}
        submitLabel="Create account"
        autoCompletePassword="new-password"
      />,
    );

    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "minlength",
      "8",
    );
  });
});
