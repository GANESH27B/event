import { LoginForm } from "@/components/app/login-form";

export default function StudentLoginPage() {
    return <LoginForm userType="Student" redirectPath="/student/dashboard" />;
}
