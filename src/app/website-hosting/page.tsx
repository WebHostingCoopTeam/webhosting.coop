import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import Icon from "@/components/Icon";
import { YouTubeEmbed } from "@/components/VideoModal";

export const metadata: Metadata = pageMetadata({
  "title": "Website Hosting: Get Your Website Online Today with Website Hosting from WebHosting.coop!",
  "keywords": "web hosting, hosting, webhosting, website hosting, cooperative association, website, domain name, .coop",
  "description": "Host your website with one of the fastest and most redundant website hosting providers in the US. Get premium website hosting with 24/7/365 customer support, 99.99% uptime, and a risk-free money-back guarantee.",
  "path": "/website-hosting",
  "ogTitle": "Website Hosting: Get Your Website Online Today with Website Hosting from WebHosting.coop!",
  "ogDescription": "Host your website with one of the fastest and most redundant website hosting providers in the US. Get premium website hosting with 24/7/365 customer support, 99.99% uptime, and a risk-free money-back guarantee.",
  "ogImage": "https://webhosting.coop/images/facebook-share.png"
});

export default function WebsiteHostingPage() {
  return (
    <>
      <section id="website-banner">
        <div className="w-full px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="mx-auto w-full max-w-6xl px-4">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-6/12 md:w-6/12 banner-txt px-3">
                  <h1>
                    Get a Website Online Today With Website Hosting!
                  </h1>
                  <p>
                    Starting at{' '}
                    <strong>
                      $50/year
                    </strong>
                  </p>
                  <ul>
                    <li>
                      <Icon name="check" />{' '}
                      <strong>
                        Free
                      </strong>{' '}
                      Domain Name
                    </li>
                    <li>
                      <Icon name="check" />{' '}
                      <strong>
                        Unlimited
                      </strong>{' '}
                      Email Accounts
                    </li>
                    <li>
                      <Icon name="check" />{' '}
                      <strong>
                        Detailed
                      </strong>{' '}
                      Website Traffic Statistics
                    </li>
                  </ul>
                  <div>
                    <a href="#hosting-plans" className="btn btn-contrast rounded btn-order" style={{ margin: "20px 0 0 0" }}>
                      <Icon name="search" />{' '}
                      View Website Hosting
                    </a>
                  </div>
                </div>
                <div className="lg:w-6/12 md:w-6/12 px-3">
                  <div className="websitebannerimg">
                    <img src="/images/website-hosting/websitebannerimg.png" alt="" />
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
                  <a href="#website-banner" title="">
                    Website Hosting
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
                  <a href="#hosting-tools" title="">
                    Website Tools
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
      <div id="hosting-plans" className="sec" />
      <section className="section pt-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap featured-products">
            <div className="lg:w-4/12 md:w-4/12 sm:w-full w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full feat-server left-server px-3">
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color px-3">
                      <h2>
                        Basic
                      </h2>
                      <p className="price">
                        $50{' '}
                        <span className="mo">
                          /year
                        </span>
                      </p>
                      <p className="membership">
                        (Membership Included)
                      </p>
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        Free
                      </span>{' '}
                      Domain Name
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        1
                      </span>{' '}
                      Website
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        Unlimited
                      </span>{' '}
                      Disk Space & Bandwidth
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        Unlimited
                      </span>{' '}
                      Email Addresses
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        Free
                      </span>{' '}
                      SSL Certificate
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
                        Enhanced
                      </h2>
                      <p className="price">
                        $75{' '}
                        <span className="mo">
                          /year
                        </span>
                      </p>
                      <p className="membership">
                        (Membership Included)
                      </p>
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        Free
                      </span>{' '}
                      Domain Name
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        20
                      </span>{' '}
                      Websites
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        Unlimited
                      </span>{' '}
                      Disk Space & Bandwidth
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        Unlimited
                      </span>{' '}
                      Email Addresses
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        Free
                      </span>{' '}
                      SSL Certificate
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
                        Pro
                      </h2>
                      <p className="price">
                        $100{' '}
                        <span className="mo">
                          /year
                        </span>
                      </p>
                      <p className="membership">
                        (Membership Included)
                      </p>
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        Free
                      </span>{' '}
                      Domain Name
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        Unlimited
                      </span>{' '}
                      Websites
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        Unlimited
                      </span>{' '}
                      Disk Space & Bandwidth
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        Unlimited
                      </span>{' '}
                      Email Addresses
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        Free
                      </span>{' '}
                      SSL Certificate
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
      <div id="features" className="sec" />
      <section className="section text-center py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full py-[20px] px-3">
              <h2>
                Website Hosting Features
              </h2>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap server-features">
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/website-hosting/unlimited-sites.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Free Domain Name
              </h4>
              <p>
                Allow visitors to access your website through a free domain name (.com,.net,.org)
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/website-hosting/unlimited-email.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Unlimited Email Addresses
              </h4>
              <p>
                Create your own email addresses and manage them from webmail, mail client, or phone
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/website-hosting/free-website-tools.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Free Website Building Tools
              </h4>
              <p>
                Choose from over 310 open source website building apps that can be installed
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/website-hosting/traffic-reports.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Website Traffic Reports
              </h4>
              <p>
                Access website traffic reports to find out who and how your visitors are coming to your website
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/website-hosting/server-monitor.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Free Server Monitor
              </h4>
              <p>
                View the server status your website resides on to ensure all services are operational
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/website-hosting/website-backups.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Daily Backups
              </h4>
              <p>
                We perform incremental daily off-site backups of all your files, email, and databases
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/website-hosting/ssl-certificates.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Free SSL Certificate
              </h4>
              <p>
                Secure your website with HTTPS and ensure that hackers can’t steal your information
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/website-hosting/managed-security.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Managed Security
              </h4>
              <p>
                We manage all the security of your website so you don;t have to worry about hackers
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/website-hosting/technical-support.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                24/7 Hand-Holding Support
              </h4>
              <p>
                We offer live chat, phone, and ticket support to assist you with any issues you may face
              </p>
            </div>
          </div>
          <div className="clear-both w-full" />
        </div>
      </section>
      <div id="hosting-tools" className="sec" />
      <section className="section greybg py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4 hosting-tools2">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-10/12 lg:ml-1/12 md:w-10/12 md:ml-1/12 inc-benefits-title px-3">
              <h2>
                Website Building Tools
              </h2>
              <p>
                We offer over 310 open source website building applications that can be easily and automatically be installed with 1-click. Whether your looking to create a basic website or sell products online, WebHosting.coop has the tools you need to build your online presence.
              </p>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap server-addons">
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/dedicated-hosting/control-panel.svg" alt="" />
              </p>
              <h4>
                Websites
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/dedicated-hosting/backups.svg" alt="" />
              </p>
              <h4>
                Blogs
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/dedicated-hosting/storage.svg" alt="" />
              </p>
              <h4>
                Shopping Carts
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/dedicated-hosting/load-balancer.svg" alt="" />
              </p>
              <h4>
                Forums
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/dedicated-hosting/load-balancer.svg" alt="" />
              </p>
              <h4>
                Social Networks
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/dedicated-hosting/cdn.svg" alt="" />
              </p>
              <h4>
                Wikis
              </h4>
            </div>
          </div>
        </div>
      </section>
      <div id="hosting-advantages" className="sec" />
      <section className="section py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-10/12 lg:ml-1/12 md:w-10/12 md:ml-2/12 inc-benefits-title px-3">
              <h2 style={{ marginTop: "0" }}>
                Website Hosting Advantages
              </h2>
              <p>
                As a member of WebHosting.coop, you are not a customer but an active participant in a dynamic ever evolving non-profit cooperative association. As a non-profit cooperative, we offer many beneficial website hosting advantages.
              </p>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-5/12 md:w-5/12 sm:w-5/12 w-full text-center px-3">
              <p>
                <img src="/images/website-hosting/features.png" className="website-features" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec px-3">
                  <h3>
                    Excellent Website Hosting
                  </h3>
                  <p>
                    Each plan comes with a plethora of easy-to-use web hosting features. You will receive free easy-to-use website building tools, unlimited email accounts, visitor statistics reports, password protected directories, and more. Our support team is also available 24/7 to assist you understand how to use any feature offered in your plan.
                  </p>
                </div>
              </div>
              <div className="clear-both w-full" />
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-5/12 md:w-5/12 sm:w-5/12 col-lg-push-7 col-md-push-7 w-full text-center px-3">
              <p>
                <img src="/images/website-hosting/speed.png" className="speed" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 col-lg-pull-5 col-md-pull-5 sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec px-3">
                  <h3>
                    Exceptional Website Speed
                  </h3>
                  <p>
                    Your website will be running on top-of-the-line Quad-Core Intel servers with 128gigs of ram all the while operating out of one of the most advanced data centers in the United States. On top of that, we only limit our servers to only have 250 users per shared environment, where a traditional for-profit web host will fill a server with over 2000 plus users. This will give you the speed and freedom of resources in case you receive spikes in traffic.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-5/12 md:w-5/12 sm:w-5/12 w-full text-center px-3" style={{ textAlign: "right" }}>
              <p>
                <img src="/images/website-hosting/redundancy.png" className="redundancy" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec px-3">
                  <h3>
                    Data Backup & Server Redundancy
                  </h3>
                  <p>
                    WebHosting.coop believes that data backup and redundancy are paramount. Your data and email are backed up every day to 2 different locations to ensure that your information is always safely protected. Never worry if your email or website is down again. WebHosting.coop offers advanced multi-regional and multi-datacenter DNS / Email redundancy to ensure that your website and email remain online at all times.
                  </p>
                </div>
              </div>
              <div className="clear-both w-full" />
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-5/12 md:w-5/12 col-lg-push-7 col-md-push-7 sm:w-5/12 w-full text-center px-3">
              <p>
                <img src="/images/website-hosting/security.png" className="security" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 col-lg-pull-5 col-md-pull-5 sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec px-3">
                  <h3>
                    Website & Server Security
                  </h3>
                  <p>
                    All servers have been secured with the most advanced security firewalls available. On top of that, all website hosting plans come with a free SSL certificate which provides your visitors with a secure connection to your website. This will prevent any hackers from capturing your visitor’s sessions or data. Never worry about your online data again!
                  </p>
                </div>
              </div>
              <div className="clear-both w-full" />
            </div>
          </div>
          <div className="clear-both w-full" />
        </div>
      </section>
      <section id="network-datacenter" className="section py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-6/12 md:w-6/12 sm:w-full w-full datacenter px-3">
              <img src="/images/dedicated-hosting/dc2.png" style={{ width: "100%" }} alt="" />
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
                <a href="/datacenters-technology" className="btn btn-inverted-ghost btn-a">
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
                <img src="/images/dedicated-hosting/support-guy.svg" alt="" />
              </p>
            </div>
          </div>
          <div className="clear-both w-full" />
        </div>
      </section>
    </>
  );
}
