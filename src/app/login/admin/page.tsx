import { LoginForm } from "@/components/app/login-form";

export default function AdminLoginPage() {
    return <LoginForm userType="Admin" redirectPath="/admin/dashboard" />;
}
