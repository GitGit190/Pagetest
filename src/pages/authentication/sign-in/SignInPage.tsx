import { AuthForm } from "../../../component/AuthForm";
import { AuthLayout } from "../../../layout/AuthLayout";

export default function SignInPage() {
  return (
    <AuthLayout>
      <AuthForm mode="login" />
    </AuthLayout>
  );
}
