import { AuthPage } from "../src/pages/auth/auth";

export const metadata = { title: "Log in | DeployX" };

export default function LoginPage() {
  return <AuthPage mode="login" />;
}
