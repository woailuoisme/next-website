"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, KeyRound, Loader2, Mail, UserRound } from "lucide-react";
import { useLocale } from "next-intl";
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

const signInSchema = z.object({
  email: z.string().min(1, "Please enter your phone or email"),
  password: z.string().min(1, "Please enter your password"),
});

type SignInValues = z.infer<typeof signInSchema>;

function SignInForm({ onSwitch }: { onSwitch: () => void }) {
  const locale = useLocale() as "zh" | "en";
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const t = {
    zh: {
      email: "手机号 / 邮箱",
      password: "密码",
      forgot: "忘记密码？",
      submit: "登 录",
      noAccount: "还没有账号？",
      signup: "立即注册",
      or: "或",
      guest: "游客模式浏览",
      emailRequired: "请输入手机号或邮箱",
      passwordRequired: "请输入密码",
    },
    en: {
      email: "Phone / Email",
      password: "Password",
      forgot: "Forgot password?",
      submit: "Sign In",
      noAccount: "No account yet?",
      signup: "Sign Up",
      or: "Or",
      guest: "Continue as guest",
      emailRequired: "Please enter your phone or email",
      passwordRequired: "Please enter your password",
    },
  }[locale];

  // Dynamic schema based on locale
  const localizedSignInSchema = z.object({
    email: z.string().min(1, t.emailRequired),
    password: z.string().min(1, t.passwordRequired),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInValues>({
    resolver: zodResolver(localizedSignInSchema as any),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: SignInValues) => {
    setLoading(true);
    console.log("Sign In Data:", data);
    await new Promise((r) => setTimeout(r, 1200)); // mock api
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
            placeholder={t.email}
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
            placeholder={t.password}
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
          {t.forgot}
        </button>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-14 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-base shadow-xl shadow-emerald-500/20 transition-all active:scale-95 disabled:opacity-50"
      >
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : t.submit}
      </Button>

      <div className="flex items-center gap-3 py-2">
        <div className="flex-1 h-px bg-border/40" />
        <span className="text-xs text-muted-foreground font-medium">
          {t.or}
        </span>
        <div className="flex-1 h-px bg-border/40" />
      </div>

      <Button
        type="button"
        variant="outline"
        className="w-full h-12 rounded-2xl border-border/60 text-sm font-bold hover:bg-muted/50"
      >
        {t.guest}
      </Button>

      <p className="text-center text-sm text-muted-foreground pt-2">
        {t.noAccount}{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="text-emerald-600 font-black hover:underline"
        >
          {t.signup}
        </button>
      </p>
    </form>
  );
}

// ─── Sign Up Form ─────────────────────────────────────────────────────────────

const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().min(1, "Please enter your phone or email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type SignUpValues = z.infer<typeof signUpSchema>;

function SignUpForm({ onSwitch }: { onSwitch: () => void }) {
  const locale = useLocale() as "zh" | "en";
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const t = {
    zh: {
      name: "您的姓名",
      email: "手机号 / 邮箱",
      password: "设置密码（至少 8 位）",
      submit: "创建账号",
      hasAccount: "已有账号？",
      signin: "立即登录",
      terms: "注册即代表您同意我们的",
      termsLink: "服务条款",
      and: "与",
      privacy: "隐私政策",
      nameRequired: "姓名至少需要 2 个字符",
      emailRequired: "请输入手机号或邮箱",
      passwordRequired: "密码至少需要 8 个字符",
    },
    en: {
      name: "Your Name",
      email: "Phone / Email",
      password: "Password (at least 8 chars)",
      submit: "Create Account",
      hasAccount: "Already have an account?",
      signin: "Sign In",
      terms: "By signing up, you agree to our",
      termsLink: "Terms of Service",
      and: "and",
      privacy: "Privacy Policy",
      nameRequired: "Name must be at least 2 characters",
      emailRequired: "Please enter your phone or email",
      passwordRequired: "Password must be at least 8 characters",
    },
  }[locale];

  // Dynamic schema based on locale
  const localizedSignUpSchema = z.object({
    name: z.string().min(2, t.nameRequired),
    email: z.string().min(1, t.emailRequired),
    password: z.string().min(8, t.passwordRequired),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpValues>({
    resolver: zodResolver(localizedSignUpSchema as any),
    defaultValues: { name: "", email: "", password: "" },
  });

  const onSubmit = async (data: SignUpValues) => {
    setLoading(true);
    console.log("Sign Up Data:", data);
    await new Promise((r) => setTimeout(r, 1200)); // mock api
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
            placeholder={t.name}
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
            placeholder={t.email}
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
            placeholder={t.password}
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
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : t.submit}
      </Button>

      <p className="text-center text-xs text-muted-foreground pt-1 leading-relaxed">
        {t.terms}{" "}
        <button
          type="button"
          className="text-emerald-600 font-bold hover:underline"
        >
          {t.termsLink}
        </button>{" "}
        {t.and}{" "}
        <button
          type="button"
          className="text-emerald-600 font-bold hover:underline"
        >
          {t.privacy}
        </button>
      </p>

      <p className="text-center text-sm text-muted-foreground">
        {t.hasAccount}{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="text-emerald-600 font-black hover:underline"
        >
          {t.signin}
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
  const locale = useLocale() as "zh" | "en";
  const [mode, setMode] = useState<AuthMode>(defaultMode);

  // Sync mode when dialog opens with a new defaultMode
  const handleOpenChange = (v: boolean) => {
    if (v) setMode(defaultMode);
    onOpenChange(v);
  };

  const titles = {
    signin: { zh: "欢迎回来", en: "Welcome Back" },
    signup: { zh: "创建您的账号", en: "Create Your Account" },
  };

  const descriptions = {
    signin: {
      zh: "登录您的智慧餐饮会员账号，随时随地享受专属优惠。",
      en: "Sign in to your Smart Meal account and enjoy exclusive member benefits.",
    },
    signup: {
      zh: "成为智慧餐饮会员，解锁专属优惠、积分与个性化推荐。",
      en: "Join Smart Meal to unlock exclusive offers, loyalty points, and personalized picks.",
    },
  };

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
              {m === "signin"
                ? locale === "zh"
                  ? "登录"
                  : "Sign In"
                : locale === "zh"
                  ? "注册"
                  : "Sign Up"}
            </button>
          ))}
        </div>

        <DialogHeader className="mb-4 text-left">
          <DialogTitle className="text-2xl font-black">
            {titles[mode][locale]}
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed">
            {descriptions[mode][locale]}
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
