import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { usePageMeta } from "@/hooks/use-page-meta";

const points = [
  "9 out of 10 individual traders in equity Futures and Options Segment, incurred net losses.",
  "On an average, loss makers registered net trading loss close to ₹ 50,000.",
  "Over and above the net trading losses incurred, loss makers expended an additional 28% of net trading losses as transaction costs.",
  "Those making net trading profits, incurred between 15% to 50% of such profits as transaction cost.",
];

const source =
  'SEBI study dated January 25, 2023 on "Analysis of Profit and Loss of Individual Traders dealing in Futures and Options (F&O) Segment", wherein Aggregate Level findings are based on annual Loss Incurred by Individual traders in equity F&O during FY 2021-22.';

export default function DisclosurePage() {
  usePageMeta("Disclosure", points[0]);
  return (
    <>
      <PageHero eyebrow="Legal" title="Disclosure" />
      <Container className="max-w-3xl py-8">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Risk disclosures on derivatives
        </h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-relaxed text-body-text">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-body-text">
          <span className="font-semibold">Source: </span>
          {source}
        </p>
      </Container>
    </>
  );
}
