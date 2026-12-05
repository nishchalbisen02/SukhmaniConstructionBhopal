import { PackagesPage, packagesMetadata } from "@/views/pages";

export const metadata = packagesMetadata("hi");

export default function Page() {
  return <PackagesPage lang="hi" />;
}
