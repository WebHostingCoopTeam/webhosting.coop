import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import ContactForm from "@/components/ContactForm";
import SubBanner from "@/components/SubBanner";

export const metadata: Metadata = pageMetadata({
  "title": "Contact Us: We are available to assist you 24/7 via Live Chat, Phone, and Email.",
  "keywords": "contact us, contact, contact webhosting.coop",
  "description": "We are available 24/7 to assist you with any issues you may have. Please contact us via live chat for immediate assistance. Contact us today!",
  "path": "/contact-us/",
  "ogTitle": "Contact Us: We are available to assist you 24/7 via Live Chat, Phone, and Email.",
  "ogDescription": "We are available 24/7 to assist you with any issues you may have. Please contact us via live chat for immediate assistance. Contact us today!",
  "ogImage": "https://webhosting.coop/images/facebook-share.png"
});

export default function ContactUsPage() {
  return (
    <>
      <SubBanner title="Contact Us" />
      <div className="top-bg" />
      <section id="features" className="section text-center pt-[30px] pb-[30px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-2/12 px-3" />
            <div className="lg:w-8/12 px-3">
              <h2>
                Contact Us
              </h2>
              <p>
                WebHosting.coop representatives are available to assist you 24/7 with any issues you may have. We are available to help you anytime via live chat, phone, and email.
              </p>
            </div>
            <div className="lg:w-2/12 px-3" />
          </div>
        </div>
      </section>
      <section className="section pb-[75px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-6/12 md:w-6/12 sm:w-6/12 w-full px-3">
              <h4>
                Contact Information
              </h4>
              <ContactForm />
            </div>
            <div className="lg:w-6/12 md:w-6/12 sm:w-6/12 w-full contact-col px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-6/12 w-full contact-row px-3">
                  <div className="contact-icon">
                    <img src="/images/contact-us/live-chat.svg" className="contact" alt="" />
                  </div>
                  <div className="contact-txt">
                    <h4>
                      Live Chat
                    </h4>
                    <p>
                      <a href="mailto:contact@webhosting.coop">contact@webhosting.coop</a>
                    </p>
                  </div>
                </div>
                <div className="lg:w-6/12 w-full contact-row px-3">
                  <div className="contact-icon">
                    <img src="/images/contact-us/phone.svg" className="contact" alt="" />
                  </div>
                  <div className="contact-txt">
                    <h4>
                      Phone
                    </h4>
                    <p>
                      855.512 (COOP)
                      <br />
                      855.512.2667
                    </p>
                  </div>
                </div>
              </div>
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-6/12 w-full contact-row px-3">
                  <div className="contact-icon">
                    <img src="/images/contact-us/email.svg" className="contact" alt="" />
                  </div>
                  <div className="contact-txt" style={{ whiteSpace: "nowrap" }}>
                    <h4>
                      Email
                    </h4>
                    <p>
                      <a href="mailto:contact@webhosting.coop">
                        contact@webhosting.coop
                      </a>
                    </p>
                  </div>
                </div>
                <div className="lg:w-6/12 w-full contact-row px-3">
                  <div className="contact-icon">
                    <img src="/images/contact-us/address.svg" className="contact" alt="" />
                  </div>
                  <div className="contact-txt">
                    <h4>
                      Address
                    </h4>
                    <p>
                      1105 W Oltorf Ste 110
                      <br />
                      Austin, TX 78704
                      <br />
                      United States
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
