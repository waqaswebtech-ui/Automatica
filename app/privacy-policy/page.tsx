import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/ui/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Automatica",
  description: "How Automatica handles the information you share through this website, WhatsApp and phone inquiries.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" href="/privacy-policy/" intro="How we handle the information you share with us through this website.">
      <p>
        This policy explains what information Automatica collects when you use this website or contact us, and how that
        information is used. By using this website you agree to this policy.
      </p>

      <h2>Information you share with us</h2>
      <p>When you send an inquiry through the contact form, WhatsApp or phone, you may share:</p>
      <ul>
        <li>Your name and phone number</li>
        <li>Your email address, if you choose to provide it</li>
        <li>The product category you are interested in and details of your requirement</li>
        <li>Photos or details of your site that you send us on WhatsApp</li>
      </ul>

      <h2>How we use it</h2>
      <p>
        We use this information only to respond to your inquiry, discuss your requirements, prepare quotations and stay
        in touch about your request. We do not sell your personal information.
      </p>

      <h2>WhatsApp and third-party services</h2>
      <p>
        Many buttons on this website open WhatsApp with a pre-filled message. Messages sent through WhatsApp are handled
        under WhatsApp&apos;s own privacy policy. This website also links to Instagram, Facebook and Google Maps, which
        have their own privacy policies. The embedded map is provided by Google.
      </p>

      <h2>Cookies and analytics</h2>
      <p>
        This website does not use advertising cookies. If we add analytics in the future to understand how visitors use
        the site, we will update this policy.
      </p>

      <h2>Keeping your information</h2>
      <p>
        We keep inquiry details for as long as needed to respond to you and manage any resulting work, and for our normal
        business records.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us to update or delete the details you have shared by contacting us on {site.phone.display}.
      </p>

      <h2>Contact</h2>
      <p>
        Automatica, {site.address.full} Phone and WhatsApp: {site.phone.display}. You can also reach us through our{" "}
        <Link href="/contact/">contact page</Link>.
      </p>
    </LegalPage>
  );
}
