import { ServiceLanding, serviceMetadata, serviceParams } from "@/views/landing";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = serviceParams;

export async function generateMetadata({ params }: Props) {
  return serviceMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ServiceLanding lang="en" slug={(await params).slug} />;
}
