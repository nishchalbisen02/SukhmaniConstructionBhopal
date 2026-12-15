import { CostLanding, costMetadata, costParams } from "@/views/landing";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = costParams;

export async function generateMetadata({ params }: Props) {
  return costMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <CostLanding lang="en" slug={(await params).slug} />;
}
