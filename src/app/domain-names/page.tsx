import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import DomainSearch from "@/components/DomainSearch";

export const metadata: Metadata = pageMetadata({
  "title": "Domain Names: Get Your Domain Name for Only $15/year with WebHosting.coop!",
  "keywords": "domain names, domains, domain name registration, domain name transfer, registration, transfer",
  "description": "Search for your perfect domain name and get your website online today! Domain names starting at $15/year!",
  "path": "/domain-names/",
  "ogTitle": "Domain Names: Get Your Domain Name for Only $15/year with WebHosting.coop!",
  "ogDescription": "Search for your perfect domain name and get your website online today! Domain names starting at $15/year!",
  "ogImage": "https://webhosting.coop/images/facebook-share.png"
});

export default function DomainNamesPage() {
  return (
    <>
      <section id="domain-names" className="section py-[75px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap" />
          <div className="-mx-3 flex flex-wrap domain-title">
            <div className="lg:w-full px-3">
              <h1>
                Get a Domain Name For Only $15/year!
              </h1>
              <h2>
                Begin The Search For Your Perfect Domain Name!
              </h2>
            </div>
          </div>
          <div className="mx-auto w-full max-w-6xl px-4">
            <div className="-mx-3 flex flex-wrap">
              <div className="lg:w-6/12 lg:ml-3/12 px-3">
                <div className="domainform">
                  <DomainSearch id="frmDomainHomepage" />
                </div>
              </div>
              <div className="lg:w-full px-3" />
            </div>
            <div className="-mx-3 flex flex-wrap domain-tlds">
              <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 tld-col px-3">
                <div className="tld-box">
                  <div className="tld">
                    .com
                  </div>
                  <div className="tld-price">
                    $15/yr
                  </div>
                </div>
              </div>
              <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 tld-col px-3">
                <div className="tld-box">
                  <div className="tld">
                    .net
                  </div>
                  <div className="tld-price">
                    $15/yr
                  </div>
                </div>
              </div>
              <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 tld-col px-3">
                <div className="tld-box">
                  <div className="tld">
                    .org
                  </div>
                  <div className="tld-price">
                    $15/yr
                  </div>
                </div>
              </div>
              <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 tld-col px-3">
                <div className="tld-box">
                  <div className="tld">
                    .info
                  </div>
                  <div className="tld-price">
                    $15/yr
                  </div>
                </div>
              </div>
              <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 tld-col px-3">
                <div className="tld-box">
                  <div className="tld">
                    .biz
                  </div>
                  <div className="tld-price">
                    $15/yr
                  </div>
                </div>
              </div>
              <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 tld-col px-3">
                <div className="tld-box">
                  <div className="tld">
                    .mobi
                  </div>
                  <div className="tld-price">
                    $15/yr
                  </div>
                </div>
              </div>
              <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 tld-col px-3">
                <div className="tld-box">
                  <div className="tld">
                    .coop
                  </div>
                  <div className="tld-price">
                    $15/yr
                  </div>
                </div>
              </div>
              <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 tld-col px-3">
                <div className="tld-box">
                  <div className="tld">
                    .co
                  </div>
                  <div className="tld-price">
                    $15/yr
                  </div>
                </div>
              </div>
              <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 tld-col px-3">
                <div className="tld-box">
                  <div className="tld">
                    .me
                  </div>
                  <div className="tld-price">
                    $15/yr
                  </div>
                </div>
              </div>
              <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 tld-col px-3">
                <div className="tld-box">
                  <div className="tld">
                    .us
                  </div>
                  <div className="tld-price">
                    $15/yr
                  </div>
                </div>
              </div>
              <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 tld-col px-3">
                <div className="tld-box">
                  <div className="tld">
                    .co.uk
                  </div>
                  <div className="tld-price">
                    $15/yr
                  </div>
                </div>
              </div>
              <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 tld-col px-3">
                <div className="tld-box">
                  <div className="tld">
                    .com
                  </div>
                  <div className="tld-price">
                    $15/yr
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="page-nav2" className="section">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full page-nav p-0 px-3">
              <ul>
                <li>
                  <a href="#what-is-domain-name" title="">
                    Domain Names
                  </a>
                </li>
                <li>
                  <a href="#domain-features" title="">
                    Domain Features
                  </a>
                </li>
                <li>
                  <a href="#domain-pricing" title="">
                    Domain Pricing
                  </a>
                </li>
                <li>
                  <a href="#domain-transfers" title="">
                    Advantages
                  </a>
                </li>
                <li>
                  <a href="#domain-transfers" title="">
                    Domain Transfers
                  </a>
                </li>
                <li>
                  <a href="/support/" title="">
                    Support
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <div className="top-bg" />
      <section id="what-is-domain-name" className="section py-[50px]">
        <div className="w-full px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-2/12 px-3" />
            <div className="lg:w-8/12 main-title px-3">
              <h2>
                Get Your Domain Name Today!
              </h2>
              <p>
                Gain full control, flexibility, and privacy with the added performance from your own dedicated resources. Gain full control, flexibility, and privacy with the added performance from your own dedicated resources.
              </p>
              <div>
                <img src="/images/domain-names/url.png" className="address" alt="" />
              </div>
            </div>
            <div className="lg:w-2/12 px-3" />
          </div>
        </div>
      </section>
      <section id="features" className="section text-center pt-[50px] pb-[100px]">
        <span id="domain-features" />
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full inc-benefits-title px-3">
              <h2>
                Domain Name Features
              </h2>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap server-features">
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/domain-names/renew.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Auto-Renew
              </h4>
              <p>
                Never worry about your domain expiring when you have the auto-renew feature on
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/domain-names/lock.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Domain Locking
              </h4>
              <p>
                Secure your domain name and prevent your domain from being transferred
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/domain-names/arrow.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Domain Forwarding
              </h4>
              <p>
                Redirect your domain name and forward the traffic to another website or url
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/domain-names/privacy.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Free Domain Privacy
              </h4>
              <p>
                Prevent anyone from seeing or accessing your domain ownership information
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/domain-names/dns.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                DNS Management
              </h4>
              <p>
                Allow anyone to see contact information for the website administrator and owner
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/domain-names/gears.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Easy Control Panel
              </h4>
              <p>
                Modify the settings of your domain name with our easy-to-use control panel
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/cloud-hosting/community.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                .COOP Membership
              </h4>
              <p>
                Gain access to WebHosting.coop town hall when you can vote on important issues
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/domain-names/community2.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Online Community
              </h4>
              <p>
                Ask questions to our community and get help on issues from a variety of opinions
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/cloud-hosting/support.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                24/7 Technical Support
              </h4>
              <p>
                We offer live chat, phone, and ticket support to assist you with any issues you may face
              </p>
            </div>
          </div>
          <div className="clear-both w-full" />
        </div>
      </section>
      <section id="domain-prices" className="section py-[50px]">
        <span id="domain-pricing" />
        <div className="mx-auto w-full max-w-6xl px-4 domain-prices2">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-2/12 px-3" />
            <div className="lg:w-8/12 w-full text-center py-[20px] px-3">
              <h2>
                Domain Name Prices
              </h2>
              <p>
                Bottom dollar prices. Host your website, application, something something something something something something something somewthing something
              </p>
            </div>
            <div className="lg:w-2/12 px-3" />
          </div>
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full px-3">
              <table className="table table-striped price-table" style={{ color: "#000", backgroundColor: "#FFF" }}>
                <thead>
                  <tr>
                    <th className="table-col-1">
                      Extention
                    </th>
                    <th className="table-col-2">
                      New Price
                    </th>
                    <th className="table-col-3">
                      Transfer
                    </th>
                    <th className="table-col-4">
                      Renewal
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>
                        .com
                      </strong>
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        .net
                      </strong>
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        .org
                      </strong>
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        .biz
                      </strong>
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        .info
                      </strong>
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        .mobi
                      </strong>
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        .coop
                      </strong>
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        .me
                      </strong>
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                    <td>
                      $15
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <section id="hosting-advantages" className="section py-[75px]">
        <span id="domain-transfers" />
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-1/12 md:w-1/12 px-3" />
            <div className="lg:w-10/12 md:w-10/12 inc-benefits-title px-3">
              <h2 style={{ marginTop: "0" }}>
                Domain Name Advantages
              </h2>
              <p>
                Experience the power and flexibility you get with dedicated hosting. We strive to deliver the best dedicated hosting at the most affordable costs. Feel secure knowing that we have one of the most robust and redundant networks in the industry.
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 px-3" />
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-5/12 md:w-5/12 sm:w-5/12 w-full px-3">
              <p>
                <img src="/images/domain-names/tlds.png" className="servers" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec px-3">
                  <h3>
                    Tons of TLDs To Choose From
                  </h3>
                  <p>
                    WebHosting.coop has some of the most powerful dedicated servers on the market. As a non-profit cooperative association, we can deliver high performance dedicated hosting services at very affordable prices. All servers are prepared, provisioned, and configured within 24 hours from the time you place your order.
                  </p>
                </div>
              </div>
              <div className="clear-both w-full" />
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-5/12 md:w-5/12 col-lg-push-7 col-md-push-7 sm:w-5/12 w-full px-3">
              <p>
                <img src="/images/domain-names/features.png" className="hardware" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 col-lg-pull-5 col-md-pull-5 sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec px-3">
                  <h3>
                    Tons of Domain Name Features
                  </h3>
                  <p>
                    All dedicated servers are equipped with state-of-the-art hardware. We use brand name hardware such as Intel, Dell, Western Digital, and Cisco in order to deliver optimum service. At any time, you can always request to upgrade specific components like memory, hard drives, etc.
                  </p>
                </div>
              </div>
              <div className="clear-both w-full" />
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-5/12 md:w-5/12 sm:w-5/12 w-full px-3">
              <p>
                <img src="/images/dedicated-hosting/root.png" className="root" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec px-3">
                  <h3>
                    Very Affordable Prices
                  </h3>
                  <p>
                    Control all aspects of your dedicated server with full administrative access. You can use bash shell or remote desktop to remotely control your entire hosting environment. We also provide IPMI access to your server in case you can not access root or admin.
                  </p>
                </div>
              </div>
              <div className="clear-both w-full" />
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap">
            <div className="clear-both w-full" />
          </div>
          <div className="clear-both w-full" />
        </div>
      </section>
      <section id="tld-bottom" className="py-[100px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-2/12 px-3" />
            <div className="lg:w-8/12 main-title px-3">
              <h2>
                Search For Your Perfect Domain Today!
              </h2>
              <p>
                Gain full control, flexibility, and privacy with the added performance from your own dedicated resources. Gain full control, flexibility, and privacy with the added performance
              </p>
            </div>
            <div className="lg:w-2/12 px-3" />
          </div>
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full px-3">
              <DomainSearch id="frmDomainHomepage-2" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
