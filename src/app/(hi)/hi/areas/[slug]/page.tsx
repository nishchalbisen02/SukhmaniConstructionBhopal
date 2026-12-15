import { AreaLanding, areaMetadata, areaParams } from "@/views/landing";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = areaParams;

export async function generateMetadata({ params }: Props) {
  return areaMetadata("hi", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <AreaLanding lang="hi" slug={(await params).slug} />;
}
