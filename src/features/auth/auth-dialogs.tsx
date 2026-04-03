"use client";

import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";
import { Eye, EyeOff, KeyRound, Loader2, Mail, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// ─── Types ────────────────────────────────────────────────────────────────────

type AuthMode = "signin" | "signup";

interface AuthDialogsProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultMode?: AuthMode;
}

// ─── Shared Input ─────────────────────────────────────────────────────────────

function AuthInput({
  icon,
  type = "text",
  placeholder,
  value,
  onChange,
  rightSlot,
  error,
}: {
  icon: React.ReactNode;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  rightSlot?: React.ReactNode;
  error?: string;
}) {
  return (
    <div className="relative">
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/50">
          {icon}
        </div>
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full h-14 pl-12 pr-12 rounded-2xl bg-muted/50 border focus:outline-none focus:ring-4 focus:ring-emerald-500/15 focus:border-emerald-500/50 transition-all text-sm font-medium placeholder:text-muted-foreground/40 text-foreground [&:-webkit-autofill]:bg-transparent [&:-webkit-autofill]:[-webkit-text-fill-color:hsl(var(--foreground))] [&:-webkit-autofill]:transition-colors [&:-webkit-autofill]:duration-[10000s] ${
            error
              ? "border-red-500/50 focus:border-red-500/50 focus:ring-red-500/15"
              : "border-border/60"
          }`}
        />
        {rightSlot && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            {rightSlot}
          </div>
        )}
      </div>
      {error && (
        <p className="text-[11px] text-red-500 font-medium px-2 pt-1.5">
          {error}
        </p>
      )}
    </div>
  );
}

// ─── Sign In Form ─────────────────────────────────────────────────────────────

type SignInValues = { email: string; password: string };

function SignInForm({ onSwitch }: { onSwitch: () => void }) {
  const t = useTranslations("auth.signin");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const schema = z.object({
    email: z.string().min(1, t("emailRequired")),
    password: z.string().min(1, t("passwordRequired")),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInValues>({
    resolver: standardSchemaResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: SignInValues) => {
    setLoading(true);
    console.log("Sign In Data:", data);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Controller
        control={control}
        name="email"
        render={({ field }) => (
          <AuthInput
            icon={<Mail className="h-4 w-4" />}
            placeholder={t("email")}
            value={field.value}
            onChange={field.onChange}
            error={errors.email?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field }) => (
          <AuthInput
            icon={<KeyRound className="h-4 w-4" />}
            type={showPwd ? "text" : "password"}
            placeholder={t("password")}
            value={field.value}
            onChange={field.onChange}
            error={errors.password?.message}
            rightSlot={
              <button
                type="button"
                onClick={() => setShowPwd((p) => !p)}
                className="text-muted-foreground/50 hover:text-muted-foreground transition-colors"
                tabIndex={-1}
              >
                {showPwd ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            }
          />
        )}
      />

      <div className="flex justify-end">
        <button
          type="button"
          className="text-xs text-emerald-600 font-bold hover:underline"
        >
          {t("forgot")}
        </button>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-14 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-base shadow-xl shadow-emerald-500/20 transition-all active:scale-95 disabled:opacity-50"
      >
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : t("submit")}
      </Button>

      <div className="flex items-center gap-3 py-2">
        <div className="flex-1 h-px bg-border/40" />
        <span className="text-xs text-muted-foreground font-medium">
          {t("or")}
        </span>
        <div className="flex-1 h-px bg-border/40" />
      </div>

      <Button
        type="button"
        variant="outline"
        className="w-full h-12 rounded-2xl border-border/60 text-sm font-bold hover:bg-muted/50"
      >
        {t("guest")}
      </Button>

      <p className="text-center text-sm text-muted-foreground pt-2">
        {t("noAccount")}{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="text-emerald-600 font-black hover:underline"
        >
          {t("signup")}
        </button>
      </p>
    </form>
  );
}

// ─── Sign Up Form ─────────────────────────────────────────────────────────────

type SignUpValues = { name: string; email: string; password: string };

function SignUpForm({ onSwitch }: { onSwitch: () => void }) {
  const t = useTranslations("auth.signup");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const schema = z.object({
    name: z.string().min(2, t("nameRequired")),
    email: z.string().min(1, t("emailRequired")),
    password: z.string().min(8, t("passwordRequired")),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpValues>({
    resolver: standardSchemaResolver(schema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const onSubmit = async (data: SignUpValues) => {
    setLoading(true);
    console.log("Sign Up Data:", data);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Controller
        control={control}
        name="name"
        render={({ field }) => (
          <AuthInput
            icon={<UserRound className="h-4 w-4" />}
            placeholder={t("name")}
            value={field.value}
            onChange={field.onChange}
            error={errors.name?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="email"
        render={({ field }) => (
          <AuthInput
            icon={<Mail className="h-4 w-4" />}
            placeholder={t("email")}
            value={field.value}
            onChange={field.onChange}
            error={errors.email?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field }) => (
          <AuthInput
            icon={<KeyRound className="h-4 w-4" />}
            type={showPwd ? "text" : "password"}
            placeholder={t("password")}
            value={field.value}
            onChange={field.onChange}
            error={errors.password?.message}
            rightSlot={
              <button
                type="button"
                onClick={() => setShowPwd((p) => !p)}
                className="text-muted-foreground/50 hover:text-muted-foreground transition-colors"
                tabIndex={-1}
              >
                {showPwd ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            }
          />
        )}
      />

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-14 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-base shadow-xl shadow-emerald-500/20 transition-all active:scale-95 disabled:opacity-50"
      >
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : t("submit")}
      </Button>

      <p className="text-center text-xs text-muted-foreground pt-1 leading-relaxed">
        {t("terms")}{" "}
        <button
          type="button"
          className="text-emerald-600 font-bold hover:underline"
        >
          {t("termsLink")}
        </button>{" "}
        {t("and")}{" "}
        <button
          type="button"
          className="text-emerald-600 font-bold hover:underline"
        >
          {t("privacy")}
        </button>
      </p>

      <p className="text-center text-sm text-muted-foreground">
        {t("hasAccount")}{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="text-emerald-600 font-black hover:underline"
        >
          {t("signin")}
        </button>
      </p>
    </form>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────

export function AuthDialog({
  open,
  onOpenChange,
  defaultMode = "signin",
}: AuthDialogsProps) {
  const t = useTranslations("auth");
  const tSignin = useTranslations("auth.signin");
  const tSignup = useTranslations("auth.signup");
  const [mode, setMode] = useState<AuthMode>(defaultMode);

  const handleOpenChange = (v: boolean) => {
    if (v) setMode(defaultMode);
    onOpenChange(v);
  };

  const title = mode === "signin" ? tSignin("title") : tSignup("title");
  const description =
    mode === "signin" ? tSignin("description") : tSignup("description");

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md rounded-[2rem] p-8 border-border/40 shadow-2xl">
        {/* Mode Switcher Tabs */}
        <div className="flex gap-1 p-1 bg-muted/60 rounded-2xl mb-2">
          {(["signin", "signup"] as AuthMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-black transition-all ${
                mode === m
                  ? "bg-background shadow-sm text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {m === "signin" ? t("signIn") : t("signUp")}
            </button>
          ))}
        </div>

        <DialogHeader className="mb-4 text-left">
          <DialogTitle className="text-2xl font-black">{title}</DialogTitle>
          <DialogDescription className="text-sm leading-relaxed">
            {description}
          </DialogDescription>
        </DialogHeader>

        {mode === "signin" ? (
          <SignInForm onSwitch={() => setMode("signup")} />
        ) : (
          <SignUpForm onSwitch={() => setMode("signin")} />
        )}
      </DialogContent>
    </Dialog>
  );
}
