import { AuthForm } from "@/component/AuthForm";
import { AuthLayout } from "@/layout/AuthLayout";

export default function ForgotPasswordPage() {
  return (
    <AuthLayout reset mode="reset">
      <AuthForm mode="reset" />
    </AuthLayout>
  );
}
