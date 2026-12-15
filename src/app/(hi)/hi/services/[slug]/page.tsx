import { ServiceLanding, serviceMetadata, serviceParams } from "@/views/landing";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = serviceParams;

export async function generateMetadata({ params }: Props) {
  return serviceMetadata("hi", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ServiceLanding lang="hi" slug={(await params).slug} />;
}
