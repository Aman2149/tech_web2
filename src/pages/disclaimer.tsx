import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { usePageMeta } from "@/hooks/use-page-meta";

const paragraphs = [
  'Unknown persons are impersonating Tachyon IFSC LLP ("Tachyon") and/or its employees and misusing its name, brand and logo. Tachyon has no collaboration or arrangement with any person or company for facilitating bulk or block deals.',
  "Tachyon does not provide IBT, MTF, PMS, algo trading facility, investment advisory or similar services to clients or the public.",
  "Tachyon does not operate any WhatsApp or Telegram groups or solicit investments through social media or messaging platforms or messaging applications. The public is advised to exercise utmost caution, verify authenticity and refrain from engaging with or transferring funds to such persons.",
  "Tachyon shall not be liable for any loss, damage, or consequences arising from dealings with such impersonators. Any suspected fraudulent activity should be reported to the appropriate authorities immediately.",
];

export default function DisclaimerPage() {
  usePageMeta("Disclaimer", paragraphs[0]);
  return (
    <>
      <PageHero eyebrow="Legal" title="Disclaimer" />
      <Container className="max-w-3xl py-8">
        <div className="space-y-4">
          {paragraphs.map((text) => (
            <p key={text} className="text-base leading-relaxed text-body-text">
              {text}
            </p>
          ))}
        </div>
      </Container>
    </>
  );
}
