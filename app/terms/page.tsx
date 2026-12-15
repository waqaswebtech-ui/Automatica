import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/ui/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions | Automatica",
  description: "Terms and conditions for using the Automatica website.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" href="/terms/" intro="The terms that apply when you use the Automatica website.">
      <p>
        These terms apply to your use of this website. By using the website you agree to them. If you do not agree,
        please do not use the website.
      </p>

      <h2>Website information</h2>
      <p>
        The content on this website is for general information about Automatica and our products. Product photographs are
        for illustration. Final product selection, sizes, finishes and pricing are confirmed with you directly as part of
        a written quotation.
      </p>

      <h2>Quotations</h2>
      <p>
        Requesting a quotation through this website, WhatsApp or phone does not create an order or a contract. Any order
        is subject to a separate quotation and agreement between you and Automatica.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The Automatica name, logo, text and images on this website belong to Automatica or are used with permission. Please
        do not copy or reuse them without written permission.
      </p>

      <h2>Links to other websites</h2>
      <p>
        This website links to WhatsApp, Instagram, Facebook and Google Maps. We are not responsible for the content or
        policies of those services.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        We work to keep the information on this website accurate and up to date, but we do not guarantee that it is
        complete or free of errors. Automatica is not liable for any loss arising from use of this website.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms from time to time. The version published on this page applies.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to Automatica, {site.address.full} Phone and WhatsApp: {site.phone.display}
        , or through our <Link href="/contact/">contact page</Link>.
      </p>
    </LegalPage>
  );
}
