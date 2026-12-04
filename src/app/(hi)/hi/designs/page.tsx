import { DesignsPage, designsMetadata } from "@/views/pages";

export const metadata = designsMetadata("hi");

export default function Page() {
  return <DesignsPage lang="hi" />;
}
