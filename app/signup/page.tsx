import { AuthPage } from "../src/pages/auth/auth";

export const metadata = { title: "Create an account | DeployX" };

export default function SignupPage() {
  return <AuthPage mode="signup" />;
}
