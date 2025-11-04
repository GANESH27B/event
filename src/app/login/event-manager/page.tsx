import { LoginForm } from "@/components/app/login-form";

export default function EventManagerLoginPage() {
    return <LoginForm userType="Event Manager" redirectPath="/event-manager/dashboard" />;
}
