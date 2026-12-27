import { requireSignIn } from "@/lib/session";
import { MIN_PASSWORD } from "@/lib/password";
import { AdminForm } from "../../_components/AdminForm";
import { SubmitButton } from "../../_components/SubmitButton";
import { Card, Field, PageHeader } from "../../_components/ui";
import { changePassword } from "../../actions";

export const dynamic = "force-dynamic";

export default async function PasswordPage() {
  const { email } = await requireSignIn();
  return (
    <div>
      <PageHeader
        title="Change password"
        subtitle="Afterwards you'll sign in again, and every other device is signed out."
      />
      <Card>
        <AdminForm action={changePassword}>
          {/* Lets password managers update the right entry. */}
          <input type="hidden" name="username" autoComplete="username" value={email} readOnly />
          <Field label="Current password" name="current" type="password" autoComplete="current-password" required />
          <Field
            label="New password"
            name="next"
            type="password"
            autoComplete="new-password"
            required
            hint={`At least ${MIN_PASSWORD} characters. Use one you don't use anywhere else.`}
          />
          <Field label="New password again" name="again" type="password" autoComplete="new-password" required />
          <SubmitButton>Change password</SubmitButton>
        </AdminForm>
      </Card>
    </div>
  );
}
