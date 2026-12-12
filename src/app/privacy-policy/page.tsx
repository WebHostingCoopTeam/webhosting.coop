import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import SubBanner from "@/components/SubBanner";

export const metadata: Metadata = pageMetadata({
  "title": "Privacy Policy",
  "keywords": "privacy policy, webhosting.coop, cooperative web hosting",
  "description": "Read the WebHosting.coop privacy policy: what information we collect, how we use it, and the choices you have.",
  "path": "/privacy-policy/",
  "ogTitle": "Privacy Policy",
  "ogDescription": "Read the WebHosting.coop privacy policy: what information we collect, how we use it, and the choices you have.",
  "ogImage": "https://webhosting.coop/images/facebook-share.png"
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <SubBanner title="Privacy Policy" />
      <div className="top-bg" />
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="-mx-3 flex flex-wrap">
          <div className="lg:w-full md:w-full sm:w-full w-full px-3">
            <p>
              This Privacy Policy governs the manner in which WebHosting.Coop collects, uses, maintains and discloses information collected from members (each, a "Member") of the WebHosting.Coop website ("Site"). This privacy policy applies to the Site and all products and services offered by WebHosting.Coop.
            </p>
            <h3>
              Personal identification information
            </h3>
            <p>
              We may collect personal identification information from Members in a variety of ways, including, but not limited to, when Members visit our site, register on the site, place an order, subscribe to the newsletter, respond to a survey, fill out a form, and in connection with other activities, services, features or resources we make available on our Site. Members may be asked for, as appropriate, name, email address, mailing address, phone number, credit card information. Members may, however, visit our Site anonymously. We will collect personal identification information from Members only if they voluntarily submit such information to us. Members can always refuse to supply personally identification information, except that it may prevent them from engaging in certain Site related activities.
            </p>
            <h3>
              Non-personal identification information
            </h3>
            <p>
              We may collect non-personal identification information about Members whenever they interact with our Site. Non-personal identification information may include the browser name, the type of computer and technical information about Members means of connection to our Site, such as the operating system and the Internet service providers utilized and other similar information.
            </p>
            <h3>
              Web browser cookies
            </h3>
            <p>
              Our Site may use "cookies" to enhance Member experience. Member's web browser places cookies on their hard drive for record-keeping purposes and sometimes to track information about them. Member may choose to set their web browser to refuse cookies, or to alert you when cookies are being sent. If they do so, note that some parts of the Site may not function properly.
            </p>
            <h3>
              How we use collected information
            </h3>
            <p>
              WebHosting.Coop may collect and use Members personal information for the following purposes:
            </p>
            <ul>
              <li>
                - To improve customer service
              </li>
              Information you provide helps us respond to your customer service requests and support needs more efficiently.
              <li>
                - To personalize user experience
              </li>
              We may use information in the aggregate to understand how our Users as a group use the services and resources provided on our Site.
              <li>
                - To improve our Site We may use feedback you provide to improve our products and services.
              </li>
              <li>
                - To process payments We may use the information Members provide about themselves when placing an order only to provide service to that order. We do not share this information with outside parties except to the extent necessary to provide the service.
              </li>
              <li>
                - To run a promotion, contest, survey or other Site feature To send Members information they agreed to receive about topics we think will be of interest to them.
              </li>
              <li>
                - To send periodic emails
              </li>
            </ul>
            <p>
              We may use the email address to send Member information and updates pertaining to their order. It may also be used to respond to their inquiries, questions, and/or other requests. If Member decides to opt-in to our mailing list, they will receive emails that may include company news, updates, related product or service information, etc. If at any time the Member would like to unsubscribe from receiving future emails, we include detailed unsubscribe instructions at the bottom of each email.
            </p>
            <h3>
              How we protect your information
            </h3>
            <p>
              We adopt appropriate data collection, storage and processing practices and security measures to protect against unauthorized access, alteration, disclosure or destruction of your personal information, username, password, transaction information and data stored on our Site.
            </p>
            <p>
              Sensitive and private data exchange between the Site and its Members happens over a SSL secured communication channel and is encrypted and protected with digital signatures.
            </p>
            <h3>
              Sharing your personal information
            </h3>
            <p>
              We do not sell, trade, or rent Members personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and Members with our business partners, trusted affiliates and advertisers for the purposes outlined above.
            </p>
            <h3>
              Third party websites
            </h3>
            <p>
              Members may find advertising or other content on our Site that link to the sites and services of our partners, suppliers, advertisers, sponsors, licensors and other third parties. We do not control the content or links that appear on these sites and are not responsible for the practices employed by websites linked to or from our Site. In addition, these sites or services, including their content and links, may be constantly changing. These sites and services may have their own privacy policies and customer service policies. Browsing and interaction on any other website, including websites which have a link to our Site, is subject to that website's own terms and policies.
            </p>
            <h3>
              Compliance with children's online privacy protection act
            </h3>
            <p>
              Protecting the privacy of the very young is especially important. For that reason, we never collect or maintain information at our Site from those we actually know are under 13, and no part of our website is structured to attract anyone under 13.
            </p>
            <h3>
              Changes to this privacy policy
            </h3>
            <p>
              WebHosting.Coop has the discretion to update this privacy policy at any time. When we do, we will revise the updated date at the bottom of this page and send active members an email. We encourage Members to frequently check this page for any changes to stay informed about how we are helping to protect the personal information we collect. You acknowledge and agree that it is your responsibility to review this privacy policy periodically and become aware of modifications.
            </p>
            <h3>
              Your acceptance of these terms
            </h3>
            <p>
              By using this Site, you signify your acceptance of this policy and terms of service. If you do not agree to this policy, please do not use our Site. Your continued use of the Site following the posting of changes to this policy will be deemed your acceptance of those changes.
            </p>
            <h3>
              Contacting us
            </h3>
            <p>
              If you have any questions about this Privacy Policy, the practices of this site, or your dealings with this site, please contact us at: legal@WebHosting.Coop
            </p>
            <p>
              Document Revised: August 08, 2013
              <br />
              Policy Published: November 15, 2013
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
