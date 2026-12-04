import { CostPage, costMetadata } from "@/views/pages";

export const metadata = costMetadata("hi");

export default function Page() {
  return <CostPage lang="hi" />;
}
