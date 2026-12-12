import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import Icon from "@/components/Icon";
import { YouTubeEmbed } from "@/components/VideoModal";

export const metadata: Metadata = pageMetadata({
  "title": "Enterprise Hosting: Cluster Your Cloud and Dedicated Hosting Environments With Enterprise Hosting from WebHosting.coop!",
  "keywords": "Enterprise Hosting, Cloud Hosting, Dedicated Servers, Dedicated Hosting, Hosting, Bare Metal, Dedicated, Load Balancers, Firewalls",
  "description": "Get Enterprise hosting today and build your dream network. Cluster your dedicated hosting, cloud hosting, load balancers, and hardware firewalls, all under 1 plan!",
  "path": "/enterprise-hosting/",
  "ogTitle": "Enterprise Hosting: Cluster Your Cloud and Dedicated Hosting Environments With Enterprise Hosting from WebHosting.coop!",
  "ogDescription": "Get Enterprise hosting today and build your dream network. Cluster your dedicated hosting, cloud hosting, load balancers, and hardware firewalls, all under 1 plan!",
  "ogImage": "https://webhosting.coop/images/dedicated-hosting/dedicated-banner3.jpg"
});

export default function EnterpriseHostingPage() {
  return (
    <>
      <section id="enterprise-banner">
        <div className="w-full px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="mx-auto w-full max-w-6xl px-4">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-6/12 banner-txt px-3">
                  <h1>
                    Cluster Your Environments With Enterprise Hosting
                  </h1>
                  <p>
                    Starting at{' '}
                    <strong>
                      $150/month
                    </strong>
                  </p>
                  <ul>
                    <li>
                      <Icon name="check" />{' '}
                      <strong>
                        Hardware Firewall
                      </strong>{' '}
                      With Every Plan
                    </li>
                    <li>
                      <Icon name="check" />{' '}
                      <strong>
                        Load Balancer
                      </strong>{' '}
                      Options Avialable
                    </li>
                    <li>
                      <Icon name="check" />{' '}
                      <strong>
                        Cluster
                      </strong>{' '}
                      Both Cloud and Dedicated Hosting
                    </li>
                  </ul>
                  <div>
                    <a href="#dedicated-hosting" className="btn btn-contrast btn-order">
                      <Icon name="search" />{' '}
                      View Dedicated Servers
                    </a>
                  </div>
                </div>
                <div className="lg:w-6/12 px-3">
                  &lt;
                  <div className="bannerimg">
                    <img src="/images/enterprise-hosting/enterpriseimg.png" alt="" />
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
                  <a href="#dedicated-hosting" title="Dedicated Hosting">
                    Dedicated Hosting
                  </a>
                </li>
                <li>
                  <a href="#dedicated-hosting" title="Why Dedicated">
                    Why Dedicated
                  </a>
                </li>
                <li>
                  <a href="#features" title="Features">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#hosting-addons" title="Hosting Addons">
                    Addons
                  </a>
                </li>
                <li>
                  <a href="#network-datacenter" title="Networks">
                    Network
                  </a>
                </li>
                <li>
                  <a href="#support" title="Support">
                    Support
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <div className="top-bg" />
      <section id="dedicated-hosting" className="section py-[30px]" />
      <section id="product-select-3" className="section">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap featured-products">
            <div className="lg:w-4/12 md:w-4/12 sm:w-full w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full feat-server left-server px-3">
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color px-3">
                      <h2>
                        Best Value
                      </h2>
                      <p className="price">
                        $77{' '}
                        <span className="mo">
                          /month
                        </span>
                      </p>
                      <p className="membership">
                        + Plus Membership
                      </p>
                      <p className="menuserver">
                        <img src="/images/dedicated-hosting/server.png" alt="" />
                      </p>
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        Xeon Quad
                      </span>{' '}
                      Core (E3-1271v3)
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        3.5 GHz
                      </span>{' '}
                      Processors
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        8GB
                      </span>{' '}
                      RAM
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        1 TB
                      </span>{' '}
                      SATA Drive
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        30TB
                      </span>{' '}
                      Outbound Bandwidth
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap line-color3">
                    <div className="lg:w-full px-3">
                      <p>
                        <a href="https://dashboard.webhosting.coop/index.php/store/web-hosting/webhostingcoop-membership-cpanel-account" className="btn btn-contrast btn-order">
                          Order Now!{' '}
                          <Icon name="chevron-right" />
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-4/12 md:w-4/12 sm:w-full w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full feat-server2 center-server px-3">
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color px-3">
                      <h2>
                        High Performance
                      </h2>
                      <p className="price">
                        $150{' '}
                        <span className="mo">
                          /month
                        </span>
                      </p>
                      <p className="membership">
                        + Plus Membership
                      </p>
                      <p className="menuserver">
                        <img src="/images/dedicated-hosting/server.png" alt="" />
                      </p>
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        Xeon Quad
                      </span>{' '}
                      Core (E3-1271v3)
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        3.5 GHz
                      </span>{' '}
                      Processors
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        8GB
                      </span>{' '}
                      RAM
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        1 TB
                      </span>{' '}
                      SATA Drive
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        30TB
                      </span>{' '}
                      Outbound Bandwidth
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap line-color3">
                    <div className="lg:w-full px-3" style={{ paddingBottom: "26px" }}>
                      <p>
                        <a href="https://dashboard.webhosting.coop/index.php/store/web-hosting/webhostingcoop-membership-cpanel-account" className="btn btn-contrast btn-order">
                          Order Now!{' '}
                          <Icon name="chevron-right" />
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-4/12 md:w-4/12 sm:w-full w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full feat-server right-server px-3">
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color px-3">
                      <h2>
                        Extreme Power
                      </h2>
                      <p className="price">
                        $300{' '}
                        <span className="mo">
                          /month
                        </span>
                      </p>
                      <p className="membership">
                        + Plus Membership
                      </p>
                      <p className="menuserver">
                        <img src="/images/dedicated-hosting/server.png" alt="" />
                      </p>
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        Xeon Quad
                      </span>{' '}
                      Core (E3-1271v3)
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        3.5 GHz
                      </span>{' '}
                      Processors
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        8GB
                      </span>{' '}
                      RAM
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        1 TB
                      </span>{' '}
                      SATA Drive
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        30TB
                      </span>{' '}
                      Outbound Bandwidth
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap line-color3">
                    <div className="lg:w-full px-3">
                      <p>
                        <a href="https://dashboard.webhosting.coop/index.php/store/web-hosting/webhostingcoop-membership-cpanel-account" className="btn btn-contrast btn-order">
                          Order Now!{' '}
                          <Icon name="chevron-right" />
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="section text-center py-[40px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full py-[20px] px-3">
              <h2>
                Dedicated Hosting Features
              </h2>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap server-features">
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/dedicated-hosting/processor.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Fully Customizable
              </h4>
              <p>
                Configure your server with a variety of different hardware configurations
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/dedicated-hosting/root-admin.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Root/Administrative Access
              </h4>
              <p>
                Gain total control over your infrastructure with direct administrative access.
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/dedicated-hosting/cat5.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Up to 30TB Bandwidth
              </h4>
              <p>
                Large amounts of data transfer available to handle high traffic loads.
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/dedicated-hosting/control-panel.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Free Control Panel
              </h4>
              <p>
                Easily manage domain names, websites, and email from an easy to use interface.
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/dedicated-hosting/server-monitor.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Free Server Monitor
              </h4>
              <p>
                Receive live mission critical alerts on your network and server’s status
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/dedicated-hosting/gears.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Various Configurations
              </h4>
              <p>
                Provision your server with various software configurations to fit any need
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/dedicated-hosting/ipmi.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                IPMI / Network Access
              </h4>
              <p>
                Get direct access to the network in case your server is inaccessible.
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/dedicated-hosting/network.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Tier-1 Class Network
              </h4>
              <p>
                Top-of-the-line technology spread through multi-regional datacenters.
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/dedicated-hosting/support.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                24/7 Hand-Holding Support
              </h4>
              <p>
                We are here 24/7 to help walk you through any of your questions or concerns.
              </p>
            </div>
          </div>
          <div className="clear-both w-full" />
        </div>
      </section>
      <section id="hosting-addons" className="section py-[40px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-1/12 md:w-1/12 px-3" />
            <div className="lg:w-10/12 md:w-10/12 inc-benefits-title px-3">
              <h2>
                Server & Network Addons
              </h2>
              <p>
                Asymmetrical beard vinyl trust fund knausgaard. Schlitz beard plaid man braid everyday carry. Williamsburg locavore hoodie keffiyeh photo booth craft beer. Paleo chicharrones bespoke, migas sustainable shabby chic stumptown schlitz
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 px-3" />
            <div className="clear-both w-full" />
          </div>
          <div className="-mx-3 flex flex-wrap server-addons">
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/dedicated-hosting/control-panel.svg" alt="" />
              </p>
              <h4>
                Control Panels
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/dedicated-hosting/backups.svg" alt="" />
              </p>
              <h4>
                Backups
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/dedicated-hosting/storage.svg" alt="" />
              </p>
              <h4>
                Storage
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/dedicated-hosting/load-balancer.svg" alt="" />
              </p>
              <h4>
                Load Balancers
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/dedicated-hosting/firewalls.svg" alt="" />
              </p>
              <h4>
                Firewalls
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/dedicated-hosting/cdn.svg" alt="" />
              </p>
              <h4>
                CDN
              </h4>
            </div>
          </div>
        </div>
      </section>
      <section id="network-datacenter" className="section py-[20px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-6/12 md:w-6/12 sm:w-full w-full photo-gallery px-3">
              <img src="/images/dedicated-hosting/dc2.svg" className="network-map" alt="Map of current datacenters in Phoenix, AZ, Dallas, TX, and Ashburn, VA, with potential new datacenter locations" />
              <YouTubeEmbed videoId="YUddTrEyuXk" />
            </div>
            <div className="lg:w-6/12 why-text px-3">
              <h3>
                Our Network and Datacenters
              </h3>
              <p>
                WebHosting.coop believes in forming the most effeciant and redundant network available. We have partnered with a variety of datacenters in order to maintain multi-datacenter and multi-vendor network redundancy. The majority of our data centers are SAE 16 SAS 70 certified and are equipped with top-of-the-line network technology.
              </p>
              <p>
                <a href="/datacenters-technology/" className="btn btn-inverted-ghost btn-a">
                  Learn More{' '}
                  <Icon name="chevron-right" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="support" className="section py-[20px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-8/12 md:w-8/12 sm:w-full w-full py-[20px] px-3">
              <h3>
                24/7 Technical Support
              </h3>
              <p>
                Member support is our top priority. Unlike traditional web hosting companies that just fix your issues when you have them, we fix your issues and teach you our solutions in order to give you a deeper understanding of why the issue occurred and how to prevent it from happening again in the future. Our team is also available at anytime to answer and discuss any questions or concerns you may have.
              </p>
              <div className="w-full px-4">
                <div className="-mx-3 flex flex-wrap text-center help-icons py-[20px]">
                  <div className="lg:w-3/12 md:w-3/12 sm:w-6/12 w-6/12 px-3">
                    <img src="/images/template/help-phone.svg" alt="" />
                    <br />
                    Phone
                  </div>
                  <div className="lg:w-3/12 md:w-3/12 sm:w-6/12 w-6/12 px-3">
                    <img src="/images/template/help-chat.svg" alt="" />
                    <br />
                    Live Chat
                  </div>
                  <div className="lg:w-3/12 md:w-3/12 sm:w-6/12 w-6/12 px-3">
                    <img src="/images/template/help-email.svg" alt="" />
                    <br />
                    Email
                  </div>
                  <div className="lg:w-3/12 md:w-3/12 sm:w-6/12 w-6/12 px-3">
                    <img src="/images/template/help-community.svg" alt="" />
                    <br />
                    Community
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-4/12 md:w-4/12 sm:w-full w-full supportguy px-3">
              <p className="supportguy">
                <img src="/images/dedicated-hosting/support-guy.svg" style={{ width: "100%" }} alt="" />
              </p>
            </div>
          </div>
          <div className="clear-both w-full" />
        </div>
      </section>
    </>
  );
}
