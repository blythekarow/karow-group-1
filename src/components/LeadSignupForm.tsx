import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/26739173/46f615q/";

export interface LeadFormData {
  name: string;
  email: string;
  company: string;
  role: string;
}

interface LeadSignupFormProps {
  source: string;
  webhookUrl?: string;
  buttonLabel: string;
  onSuccess: (data: LeadFormData) => void;
  consentText?: string;
}

const LeadSignupForm = ({
  source,
  webhookUrl = WEBHOOK_URL,
  buttonLabel,
  onSuccess,
  consentText = "By signing up you will also receive the Convergence newsletter from The Device Files. You can unsubscribe at any time.",
}: LeadSignupFormProps) => {
  const [form, setForm] = useState<LeadFormData>({
    name: "",
    email: "",
    company: "",
    role: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.company.trim()) {
      setError("Please fill in your name, email, and company.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const data = new URLSearchParams({
        formType: source,
        name: form.name,
        email: form.email,
        company: form.company,
        role: form.role,
        convergence_newsletter: "yes",
      });
      await fetch(webhookUrl + "?" + data.toString(), { method: "GET", mode: "no-cors" });
      onSuccess(form);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${source}-name`}>Name</Label>
          <Input
            id={`${source}-name`}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${source}-email`}>Email</Label>
          <Input
            id={`${source}-email`}
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${source}-company`}>Company</Label>
          <Input
            id={`${source}-company`}
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${source}-role`}>Role (optional)</Label>
          <Input
            id={`${source}-role`}
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          />
        </div>
      </div>
      <p className="text-sm text-muted-foreground">{consentText}</p>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
        {submitting ? "Sending..." : buttonLabel}
      </Button>
    </form>
  );
};

export default LeadSignupForm;
