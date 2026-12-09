import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

const WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/26739173/46f615q/";

export interface LeadFormData {
  name: string;
  email: string;
  company: string;
  role: string;
  newsletter: boolean;
}

interface LeadSignupFormProps {
  source: string;
  buttonLabel: string;
  onSuccess: (data: LeadFormData) => void;
}

const LeadSignupForm = ({ source, buttonLabel, onSuccess }: LeadSignupFormProps) => {
  const [form, setForm] = useState<LeadFormData>({
    name: "",
    email: "",
    company: "",
    role: "",
    newsletter: false,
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
        newsletter: form.newsletter ? "yes" : "no",
      });
      await fetch(WEBHOOK_URL + "?" + data.toString(), { method: "GET", mode: "no-cors" });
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
      <div className="flex items-center gap-2">
        <Checkbox
          id={`${source}-newsletter`}
          checked={form.newsletter}
          onCheckedChange={(checked) => setForm({ ...form, newsletter: checked === true })}
        />
        <Label htmlFor={`${source}-newsletter`} className="font-normal cursor-pointer">
          Also send me The Device Files newsletter.
        </Label>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
        {submitting ? "Sending..." : buttonLabel}
      </Button>
    </form>
  );
};

export default LeadSignupForm;
