import { Navigate, useParams } from "react-router-dom";
import { AuthForm } from "../../../component/AuthForm";
import { AuthLayout } from "../../../layout/AuthLayout";

export default function SignupPage() {
  const { variant } = useParams();
  if (variant) return <Navigate replace to="/auth/signup" />;

  return (
    <AuthLayout>
      <AuthForm mode="signup" />
    </AuthLayout>
  );
}
