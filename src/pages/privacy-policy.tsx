import { LegalPagePlaceholder } from "@/components/legal-placeholder";
import { usePageMeta } from "@/hooks/use-page-meta";

export default function PrivacyPolicyPage() {
  usePageMeta(
    "Privacy Policy",
    "How Tachyon IFSC collects, uses and protects the information you share with us.",
  );
  return (
    <LegalPagePlaceholder
      title="Privacy Policy"
      summary="How Tachyon IFSC collects, uses and protects the information you share with us."
    />
  );
}
