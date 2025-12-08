import { checkAuth } from '@/lib/auth/utils';
import { LoginForm } from '@/component/auth/LoginForm';

export default async function LoginPage() {
  await checkAuth(); // Redirects if already authenticated

  return (
    <LoginForm/>
  );
}
