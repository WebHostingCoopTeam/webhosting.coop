import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import CtaBanner from "@/components/CtaBanner";
import SubBanner from "@/components/SubBanner";

export const metadata: Metadata = pageMetadata({
  "title": "Web Hosting Technical Support: Get Live 24/7 Technical Support for Your Web Hosting Account from WebHosting.coop",
  "keywords": "Technical Support, Support, Live Chat, Phone, Email",
  "description": "Receive industry leading web hosting technical support via live chat, phone, and email around the clock.",
  "path": "/support/",
  "ogTitle": "Web Hosting Technical Support: Get Live 24/7 Technical Support for Your Web Hosting Account from WebHosting.coop",
  "ogDescription": "Receive industry leading web hosting technical support via live chat, phone, and email around the clock.",
  "ogImage": "https://webhosting.coop/images/facebook-share.png"
});

export default function SupportPage() {
  return (
    <>
      <SubBanner title="Support" />
      <div className="top-bg" />
      <section className="section py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="w-full px-3 lg:w-8/12 lg:ml-2/12 text-center">
              <h2>Technical Support</h2>
              <p>
                WebHosting.coop member support is available 24/7. Reach us by
                phone, email, or through your member dashboard and we will
                help you with any issue you may have.
              </p>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap text-center">
            <div className="w-full px-3 sm:w-4/12">
              <h4>Phone</h4>
              <p>
                <a href="tel:8555122667">855.512.2667</a>
              </p>
            </div>
            <div className="w-full px-3 sm:w-4/12">
              <h4>Email</h4>
              <p>
                <a href="mailto:contact@webhosting.coop">contact@webhosting.coop</a>
              </p>
            </div>
            <div className="w-full px-3 sm:w-4/12">
              <h4>Member Dashboard</h4>
              <p>
                <a href="https://dashboard.webhosting.coop/index.php/login">Login</a>
              </p>
            </div>
          </div>
        </div>
      </section>
      <CtaBanner heading="Need a hand with your hosting?">
        <p>
          Call <a href="tel:8555122667">855.512.2667</a> or email{" "}
          <a href="mailto:contact@webhosting.coop">contact@webhosting.coop</a>{" "}
          any time, day or night.
        </p>
      </CtaBanner>
    </>
  );
}
