import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import Icon from "@/components/Icon";
import { YouTubeEmbed } from "@/components/VideoModal";

export const metadata: Metadata = pageMetadata({
  "title": "Cloud Hosting: Host Your Website or App with Cloud Hosting from Webhosting.coop!",
  "keywords": "Cloud Hosting, App Hosting, Hosting, Cloud, App Development, Application, development",
  "description": "Experience the fastest and most redundant cloud hosting platform in the industry. Cloud Hosting plans starting as low as $10/month with membership.",
  "path": "/cloud-hosting/",
  "ogTitle": "Cloud Hosting: Host Your Website or App with Cloud Hosting from Webhosting.coop!",
  "ogDescription": "Experience the fastest and most redundant cloud hosting platform in the industry. Cloud Hosting plans starting as low as $10/month with membership.",
  "ogImage": "https://webhosting.coop/images/facebook-share.png"
});

export default function CloudHostingPage() {
  return (
    <>
      <div id="cloud-hosting" />
      <section id="cloud-banner">
        <div className="w-full px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="mx-auto w-full max-w-6xl px-4">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-6/12 md:w-6/12 banner-txt px-3">
                  <h1>
                    Host Your Website or App with Cloud Hosting
                  </h1>
                  <p>
                    Starting at{' '}
                    <strong>
                      $10/month
                    </strong>
                  </p>
                  <ul>
                    <li>
                      <Icon name="check" />{' '}
                      <strong>
                        Deploy
                      </strong>{' '}
                      to Multiple Regions
                    </li>
                    <li>
                      <Icon name="check" />{' '}
                      <strong>
                        SSD
                      </strong>{' '}
                      Powered
                    </li>
                    <li>
                      <Icon name="check" />{' '}
                      <strong>
                        Root
                      </strong>{' '}
                      Administrative Access
                    </li>
                  </ul>
                  <div>
                    <a href="#hosting-plans" className="btn btn-contrast rounded btn-order" style={{ margin: "20px 0 0 0" }}>
                      <Icon name="search" />{' '}
                      View Cloud Hosting
                    </a>
                  </div>
                </div>
                <div className="lg:w-6/12 md:w-6/12 px-3">
                  <div className="cloudimg">
                    <img src="/images/cloud-hosting/cloudimg.png" style={{ width: "94%" }} alt="" />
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
                  <a href="#cloud-hosting" title="">
                    Cloud Hosting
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
                    Configurations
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
      <div id="hosting-plans" className="sec" />
      <section id="" className="section pt-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap featured-products">
            <div className="lg:w-3/12 md:w-3/12 sm:w-6/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full feat-server right-server px-3">
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color px-3">
                      <h2>
                        Cloud 1
                      </h2>
                      <p className="price">
                        $10{' '}
                        <span className="mo">
                          /mo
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
                        2
                      </span>{' '}
                      VCPU
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        8GB
                      </span>{' '}
                      RAM
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        64GB
                      </span>{' '}
                      Disk Space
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
            <div className="lg:w-3/12 md:w-3/12 sm:w-6/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full feat-server left-server px-3">
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color px-3">
                      <h2>
                        Cloud 2
                      </h2>
                      <p className="price">
                        $25{' '}
                        <span className="mo">
                          /mo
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
                        6
                      </span>{' '}
                      VCPU
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        16GB
                      </span>{' '}
                      RAM
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        120GB
                      </span>{' '}
                      Disk Space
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
            <div className="lg:w-3/12 md:w-3/12 sm:w-6/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full feat-server2 center-server px-3">
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color px-3">
                      <h2>
                        Cloud 3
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
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        10
                      </span>{' '}
                      Core VCPU
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        32BG
                      </span>{' '}
                      RAM
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        256GB
                      </span>{' '}
                      Disk Space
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
            <div className="lg:w-3/12 md:w-3/12 sm:w-6/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full feat-server right-server px-3">
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color px-3">
                      <h2>
                        Cloud 4
                      </h2>
                      <p className="price">
                        $75{' '}
                        <span className="mo">
                          /mo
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
                        16
                      </span>{' '}
                      VCPU
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color2 px-3">
                      <span className="font-bold">
                        64GB
                      </span>{' '}
                      RAM
                    </div>
                  </div>
                  <div className="-mx-3 flex flex-wrap">
                    <div className="lg:w-full line-color1 px-3">
                      <span className="font-bold">
                        512BG
                      </span>{' '}
                      Disk Space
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
      <section id="-2" className="section text-center py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full inc-benefits-title px-3">
              <h2>
                Cloud Hosting Features
              </h2>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap server-features">
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/cloud-hosting/ssd.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                SSD Powered
              </h4>
              <p>
                Configure your server with a variety of different hardware configurations
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/cloud-hosting/regions.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Multiple Regions
              </h4>
              <p>
                Quickly deploy your cloud account to your choice of region in the United States
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/cloud-hosting/tools.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Various Configurations
              </h4>
              <p>
                Choose from a wide variety of cloud configurations to provision your account with
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/cloud-hosting/easy.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Easy to Use
              </h4>
              <p>
                Whether your a novice or an expert, our cloud hosting is designed for anyone to use
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/cloud-hosting/scale.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Scale Instantly
              </h4>
              <p>
                You can increase or decrease the size or speed of your cloud anytime
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/cloud-hosting/api.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Advanced API
              </h4>
              <p>
                Use our advanced API to code your applications to be automated and redundant
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/cloud-hosting/community.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Online Community
              </h4>
              <p>
                Join our online community and vote for changes you want to see in your services
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/cloud-hosting/provision.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Fast Provisioning
              </h4>
              <p>
                We will provision your cloud hosting account within 24 hours of your purchase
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
      <div id="hosting-addons" className="sec" />
      <section id="-3" className="section greybg py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-10/12 lg:ml-1/12 md:w-10/12 md:ml-1/12 inc-benefits-title px-3">
              <div className="line">
                <h2 style={{ marginTop: "0" }}>
                  <span>
                    Available Operating Systems & Configurations
                  </span>
                </h2>
              </div>
              <p>
                You can have your cloud hosting account provisioned with a wide array of operating systems and configurations. Each of these configurations can be provisioned with your cloud hosting account upon purchase.
              </p>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap server-addons">
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/cloud-hosting/microsoft.png" alt="" />
              </p>
              <h4>
                Windows
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/cloud-hosting/fedora.png" alt="" />
              </p>
              <h4>
                Fedora
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/cloud-hosting/ubuntu.png" alt="" />
              </p>
              <h4>
                Ubuntu
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/cloud-hosting/centos.png" alt="" />
              </p>
              <h4>
                CentOS
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/cloud-hosting/debian.png" alt="" />
              </p>
              <h4>
                Debian
              </h4>
            </div>
            <div className="lg:w-2/12 md:w-2/12 sm:w-4/12 w-6/12 px-3">
              <p>
                <img src="/images/cloud-hosting/free-bsd.png" alt="" />
              </p>
              <h4>
                Free BSD
              </h4>
            </div>
          </div>
        </div>
      </section>
      <div id="hosting-advantages" className="sec" />
      <section id="-4" className="section py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-10/12 lg:ml-1/12 md:w-10/12 md:ml-1/12 inc-benefits-title px-3">
              <h2 style={{ marginTop: "0" }}>
                Cloud Hosting Advantages
              </h2>
              <p>
                WebHosting.coop’s cloud platform is one of the fastest and most redundant cloud platforms on the market today. As a cooperative association, we are able to offer cloud hosting at very affordable prices.
              </p>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-5/12 md:w-5/12 sm:w-5/12 w-full px-3">
              <p>
                <img src="/images/cloud-hosting/ssd-cloud-hosting.png" className="ssd" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec px-3">
                  <h3>
                    SSD Powered Cloud Hosting
                  </h3>
                  <p>
                    All of WebHosting.coop’s cloud hosting plans operate using SSD hard drives. This allows you to have a significant increase in speed when loading your app or website. Our SSD powered cloud is one of the fastest cloud hosting platforms in the industry.
                  </p>
                </div>
              </div>
              <div className="clear-both w-full" />
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-5/12 md:w-5/12 col-lg-push-7 col-md-push-7 sm:w-5/12 w-full px-3">
              <p>
                <img src="/images/cloud-hosting/developers.svg" className="developers" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 col-lg-pull-5 col-md-pull-5 sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec px-3">
                  <h3>
                    Build Your App in The Cloud!
                  </h3>
                  <p>
                    The WebHosting.coop cloud is perfect for developers. Each cloud hosting plan is customizable with multiple options to provision your account with. You have the option of choosing the operating system, control panel, web server, and programming languages you would like your cloud to be provisioned with.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-5/12 md:w-5/12 sm:w-5/12 w-full px-3">
              <p>
                <img src="/images/cloud-hosting/cloud-hosting.png" className="region" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec px-3">
                  <h3>
                    Deploy Your Cloud To Multiple Regions!
                  </h3>
                  <p>
                    Choose from 3 locations across the United States where you would like your cloud hosting account to reside. You can choose to house your cloud account in the western, central, or eastern regions of the United States. You can also network multiple cloud accounts together from different regions to have multi-datacenter redundancy.
                  </p>
                </div>
              </div>
              <div className="clear-both w-full" />
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-5/12 md:w-5/12 col-lg-push-7 col-md-push-7 sm:w-5/12 w-full px-3">
              <p>
                <img src="/images/cloud-hosting/scale2.png" className="scale" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 col-lg-pull-5 col-md-pull-5 sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec px-3">
                  <h3>
                    Scale Your Cloud At Anytime!
                  </h3>
                  <p>
                    You can increase or decrease the size and speed of your cloud hosting account at any time. This is usually good if your website or application starts getting more traffic and or starts needing more additional resources. The sky's the limit with how big you would like to scale your cloud to.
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
              <p>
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
