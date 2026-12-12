import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import Icon from "@/components/Icon";
import { YouTubeEmbed } from "@/components/VideoModal";

export const metadata: Metadata = pageMetadata({
  "title": "Dedicated Hosting: Experience The Power Of Dedicated Hosting from WebHosting.coop!",
  "keywords": "Dedicated Hosting, Dedicated Servers, Hosting, Bare Metal, Bare Metal Servers, Dedicated",
  "description": "Get high performance dedicated hosting Today! Browse our selection of bare metal dedicated servers at affordable prices.",
  "path": "/dedicated-hosting/",
  "ogTitle": "Dedicated Hosting: Experience The Power Of Dedicated Hosting from WebHosting.coop!",
  "ogDescription": "Dedicated Hosting, Dedicated Servers, Hosting, Bare Metal, Bare Metal Servers, Dedicated",
  "ogImage": "https://webhosting.coop/images/facebook-share.png"
});

export default function DedicatedHostingPage() {
  return (
    <>
      <section id="dedicated-banner">
        <div className="w-full px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="mx-auto w-full max-w-6xl px-4">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-6/12 md:w-6/12 sm:w-full banner-txt px-3">
                  <h1>
                    Experience The Power Of Dedicated Hosting
                  </h1>
                  <p>
                    Starting at{' '}
                    <strong>
                      $50/mo
                    </strong>
                  </p>
                  <ul>
                    <li>
                      <Icon name="check" />{' '}
                      <strong>
                        Full
                      </strong>{' '}
                      Administrative Access
                    </li>
                    <li>
                      <Icon name="check" />{' '}
                      <strong>
                        High Performance
                      </strong>{' '}
                      Hardware and Network
                    </li>
                    <li>
                      <Icon name="check" />{' '}
                      <strong>
                        Dedicated
                      </strong>{' '}
                      Resources
                    </li>
                  </ul>
                  <div>
                    <a href="#hosting-plans" className="btn btn-contrast rounded btn-order" style={{ margin: "20px 0 0 0" }}>
                      <Icon name="search" />{' '}
                      View Dedicated Hosting
                    </a>
                  </div>
                </div>
                <div className="lg:w-6/12 md:w-6/12 sm:w-full px-3">
                  <div className="bannerimg">
                    <img src="/images/dedicated-hosting/dedicated-servers.png" className="mainservers" alt="" />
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
                  <a href="#dedicated-banner" title="">
                    Dedicated Hosting
                  </a>
                </li>
                <li>
                  <a href="#hosting-plans" title="">
                    Hosting Plans
                  </a>
                </li>
                <li>
                  <a href="#features" title="">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#hosting-addons" title="">
                    Addons
                  </a>
                </li>
                <li>
                  <a href="#hosting-advantages" title="">
                    Advantages
                  </a>
                </li>
                <li>
                  <a href="#network-datacenter" title="">
                    Network
                  </a>
                </li>
                <li>
                  <a href="#support" title="">
                    Support
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <div className="top-bg" />
      <section id="dedicated-hosting" className="section py-[50px]" />
      <section id="hosting-plans" className="section pt-[50px]">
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
                        $50{' '}
                        <span className="mo">
                          /mo
                        </span>
                      </p>
                      <p className="membership">
                        (Membership Included)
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
                        <a href="https://dashboard.webhosting.coop/index.php/store/web-hosting/webhostingcoop-membership-cpanel-account" className="btn btn-contrast rounded btn-order">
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
                        $100{' '}
                        <span className="mo">
                          /mo
                        </span>
                      </p>
                      <p className="membership">
                        (Membership Included)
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
                        <a href="https://dashboard.webhosting.coop/index.php/store/web-hosting/webhostingcoop-membership-cpanel-account" className="btn btn-contrast rounded btn-order">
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
                        $150{' '}
                        <span className="mo">
                          /mo
                        </span>
                      </p>
                      <p className="membership">
                        (Membership Included)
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
                        <a href="https://dashboard.webhosting.coop/index.php/store/web-hosting/webhostingcoop-membership-cpanel-account" className="btn btn-contrast rounded btn-order">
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
      <section id="features" className="section text-center py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full inc-benefits-title px-3">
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
                Root/Admin Access
              </h4>
              <p>
                Gain total control over your infrastructure with direct administrative access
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
                Large amounts of data transfer available to handle high traffic loads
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
                Easily manage domain names, websites, and email from an easy to use interface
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
                Get direct access to the network in case your server is inaccessible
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
                Top-of-the-line technology spread through multi-regional datacenters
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
                We are here 24/7 to help walk you through any of your questions or concerns
              </p>
            </div>
          </div>
          <div className="clear-both w-full" />
        </div>
      </section>
      <section id="hosting-addons" className="section py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-10/12 lg:ml-1/12 md:w-10/12 md:ml-1/12 inc-benefits-title px-3">
              <h2>
                Server & Network Addons
              </h2>
              <p>
                We offer all the server and network addons you will ever need. Secure your server with a hardware firewall. Mitigate traffic to your server(s) with a load balancer. You can add more additional hard drives for backups, redundancy, or space. You can request these server addons at any time during your membership.
              </p>
            </div>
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
      <section id="hosting-advantages" className="section py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-10/12 lg:ml-1/12 md:w-10/12 md:ml-1/12 inc-benefits-title px-3">
              <h2 style={{ marginTop: "0" }}>
                Dedicated Hosting Advantages
              </h2>
              <p>
                Experience the power and flexibility you get with dedicated hosting. We strive to deliver the best dedicated hosting at the most affordable costs. Feel secure knowing that we have one of the most robust and redundant networks in the industry.
              </p>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-5/12 md:w-5/12 sm:w-5/12 w-full px-3">
              <p>
                <img src="/images/dedicated-hosting/servers2.png" className="servers" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec px-3">
                  <h3>
                    High Performance Dedicated Hosting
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
                <img src="/images/dedicated-hosting/hardware.png" className="hardware" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 col-lg-pull-5 col-md-pull sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec px-3">
                  <h3>
                    State-Of-The-Art Hardware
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
                    Full Administrative Control
                  </h3>
                  <p>
                    Control all aspects of your dedicated server with full administrative access. You can use bash shell or remote desktop to remotely control your entire hosting environment. We also provide IPMI access to your server in case you can not access root or admin.
                  </p>
                </div>
              </div>
              <div className="clear-both w-full" />
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-5/12 md:w-5/12 col-lg-push-7 col-md-push-7 sm:w-5/12 w-full px-3">
              <p>
                <img src="/images/dedicated-hosting/provision.png" className="provisions" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 col-lg-pull-5 col-md-pull-5 sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec px-3">
                  <h3>
                    Many Server Provisioning Options
                  </h3>
                  <p>
                    We can provision your server with a multitude of provisioning options. You can provision your server with your choice of operating systems such as Linux or Windows. You can have specific control panels installed such as cPanel, Odin, or no control panel. You can also have your server provisioned with your choice of web servers such as Apache and Nginx. Lastly, you can have specific programming languages installed such as Python, PHP, Node JS, and Angular.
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
      <section id="network-datacenter" className="section py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-6/12 md:w-6/12 sm:w-full w-full datacenter px-3">
              <img src="/images/dedicated-hosting/dc2.svg" className="network-map" alt="Map of current datacenters in Phoenix, AZ, Dallas, TX, and Ashburn, VA, with potential new datacenter locations" />
              <YouTubeEmbed videoId="YUddTrEyuXk" />
            </div>
            <div className="lg:w-6/12 why-text px-3">
              <h3>
                Our Network and Datacenters
              </h3>
              <p>
                WebHosting.coop operates one of the most efficient and redundant networks in the industry. We have partnered with a variety of datacenters in order to maintain multi-datacenter and multi-region network redundancy. The data centers are SAE 16 SAS 70 certified and are equipped with top-of-the-line data center technology.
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
      <section id="support" className="section py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-8/12 md:w-8/12 sm:w-full w-full py-[30px] px-3">
              <h3>
                24/7 Technical Support
              </h3>
              <p>
                Our member support is our top priority. We offer 24/7 live chat, phone, and ticket support to assist you with any issue you may face. We work with you hand-in-hand to not only fix your issues but also educate you about why the issue occurred and provide advice on how to prevent the problem from occurring again in the future. Also, Our team is available anytime to walk you through any questions or concerns you may have about how to use your hosting account.
              </p>
              <div className="lg:w-3/12 md:w-3/12 sm:w-3/12 w-6/12 text-center help-icons px-3">
                <img src="/images/template/help-phone.svg" alt="" />
                <br />
                Phone
              </div>
              <div className="lg:w-3/12 md:w-3/12 sm:w-3/12 w-6/12 text-center help-icons px-3">
                <img src="/images/template/help-chat.svg" alt="" />
                <br />
                Live Chat
              </div>
              <div className="lg:w-3/12 md:w-3/12 sm:w-3/12 w-6/12 text-center help-icons px-3">
                <img src="/images/template/help-email.svg" alt="" />
                <br />
                Email
              </div>
              <div className="lg:w-3/12 md:w-3/12 sm:w-3/12 w-6/12 text-center help-icons px-3">
                <img src="/images/template/help-community.svg" alt="" />
                <br />
                Community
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
