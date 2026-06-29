import { LandingPage } from "@/components/landing-page";
import { pages } from "@/lib/site-data";

export default function Page() {
  return <LandingPage {...pages["test-drive"]} />;
}
