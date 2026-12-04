import { PrivacyPage, privacyMetadata } from "@/views/pages";

export const metadata = privacyMetadata("hi");

export default function Page() {
  return <PrivacyPage lang="hi" />;
}
