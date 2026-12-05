import { PackagesPage, packagesMetadata } from "@/views/pages";

export const metadata = packagesMetadata("en");

export default function Page() {
  return <PackagesPage lang="en" />;
}
