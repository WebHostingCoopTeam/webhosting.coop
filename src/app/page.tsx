import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import DomainSearch from "@/components/DomainSearch";
import Hero from "@/components/Hero";
import Icon from "@/components/Icon";
import Tabs from "@/components/Tabs";
import { VideoButton } from "@/components/VideoModal";

export const metadata: Metadata = pageMetadata({
  "title": "WebHosting.coop: A Non-Profit Web Hosting Cooperative Association!",
  "keywords": "web hosting, hosting, webhosting, website hosting, cooperative association, website, domain name, .coop",
  "description": "Web Hosting that rewards you for being you! Reap the benefits of an Internet ran non-profit web hosting cooperative association!",
  "path": "/",
  "ogTitle": "WebHosting.coop: A Non-Profit Web Hosting Cooperative Association!",
  "ogDescription": "Web Hosting that rewards you for being you! Reap the benefits of an Internet ran non-profit web hosting cooperative association!",
  "ogImage": "https://webhosting.coop/images/facebook-share.png"
});

export default function HomePage() {
  return (
    <>
      <Hero>
        <div className="mx-auto w-full max-w-6xl px-4 p-0">
          <div className="lg:w-full px-3">
            <h1>
              Get Your Website Online Today!
            </h1>
            <h2>
              Website Hosting Starting at{' '}
              <strong>
                $50/year!
              </strong>
            </h2>
          </div>
          <div className="-mx-3 flex flex-wrap">
            <div className="w-full px-3">
              <VideoButton videoId="YUddTrEyuXk" className="video-btn" showFooter>
                <img src="/images/home-page/play.png" alt="" />
              </VideoButton>
            </div>
          </div>
          <div className="lg:w-full px-3">
            <div>
              <a href="/website-hosting/" className="btn btn-contrast rounded btn-order" style={{ margin: "20px 0 0 0" }}>
                <Icon name="search" />{' '}
                View Website Hosting
              </a>
            </div>
          </div>
        </div>
      </Hero>
      <section className="section py-[20px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="w-full px-3 md:w-6/12">
              <h3>Get Started with a great domain name!</h3>
            </div>
            <div className="w-full px-3 md:w-6/12">
              <DomainSearch id="frmDomainHomepage" />
            </div>
          </div>
        </div>
      </section>
      <section id="hosting-products" className="section py-[50px]">
        <div className="w-full px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="sm:w-full px-3">
              <div className="sm:w-2/12 sm:ml-1/12 show px-3">
                <h2>
                  <a href="/domain-names/" title="Domain Names">
                    Domain Names
                  </a>
                </h2>
                <p>
                  <a href="/domain-names/" aria-label="Domain Names">
                    <img src="/images/template/domains.svg" alt="" />
                  </a>
                </p>
                <p>
                  Get a website online and gain wisdom from real-life development
                </p>
                <p>
                  <a href="/domain-names/" className="btn btn-ghost btn-lg">
                    View Domains{' '}
                    <Icon name="chevron-right" />
                  </a>
                </p>
              </div>
              <div className="sm:w-2/12 show px-3">
                <h2>
                  <a href="/website-hosting/" title="Website Hosting">
                    Website Hosting
                  </a>
                </h2>
                <p>
                  <a href="/website-hosting/" aria-label="Website Hosting">
                    <img src="/images/template/websites.svg" alt="" />
                  </a>
                </p>
                <p>
                  Get a website online and start enjoying feature-rich website hosting
                </p>
                <p>
                  <a href="/website-hosting/" className="btn btn-ghost btn-lg">
                    View Hosting{' '}
                    <Icon name="chevron-right" />
                  </a>
                </p>
              </div>
              <div className="sm:w-2/12 show px-3">
                <h2>
                  <a href="/cloud-hosting/" title="Cloud Hosting">
                    Cloud Hosting
                  </a>
                </h2>
                <p>
                  <a href="/cloud-hosting/" aria-label="Cloud Hosting">
                    <img src="/images/template/clouds.svg" alt="" />
                  </a>
                </p>
                <p>
                  Host your application or website in the WebHosting.coop cloud
                </p>
                <p>
                  <a href="/cloud-hosting/" className="btn btn-ghost btn-lg">
                    View Hosting{' '}
                    <Icon name="chevron-right" />
                  </a>
                </p>
              </div>
              <div className="sm:w-2/12 show px-3">
                <h2>
                  <a href="/dedicated-hosting/" title="Dedicated Hosting">
                    Dedicated Hosting
                  </a>
                </h2>
                <p>
                  <a href="/dedicated-hosting/" aria-label="Dedicated Hosting">
                    <img src="/images/template/servers.svg" alt="" />
                  </a>
                </p>
                <p>
                  Receive high performance dedicated hosting at an affordable cost
                </p>
                <p>
                  <a href="/dedicated-hosting/" className="btn btn-ghost btn-lg">
                    View Hosting{' '}
                    <Icon name="chevron-right" />
                  </a>
                </p>
              </div>
              <div className="sm:w-2/12 show px-3">
                <h2>
                  <a href="/enterprise-hosting/" title="Enterprise Hosting">
                    Enterprise Hosting
                  </a>
                </h2>
                <p>
                  <a href="/enterprise-hosting/" aria-label="Enterprise Hosting">
                    <img src="/images/template/enterprise.svg" alt="" />
                  </a>
                </p>
                <p>
                  Cluster your web hosting environments to gain the ultimate advantage
                </p>
                <p>
                  <a href="/enterprise-hosting/" className="btn btn-ghost btn-lg">
                    View Hosting{' '}
                    <Icon name="chevron-right" />
                  </a>
                </p>
              </div>
            </div>
            <div className="clear-both w-full" />
          </div>
        </div>
      </section>
      <section id="testimonials" className="section py-[30px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-3/12 md:w-3/12 sm:w-3/12 w-full text-center px-3">
              <img src="/images/home-page/testimonial-logo1.png" alt="GG Bailey Artwork" />
            </div>
            <div className="lg:w-9/12 md:w-9/12 sm:w-9/12 w-full px-3">
              <p className="testimonial-quote">
                “ WebHosting.coop is always there when I need them and the service is amazing!”
              </p>
              <div className="author">
                <p>
                  John Smith, Director of Operations
                  <br />
                  <a href="https://ggbailey48.com" title="GG Bailey Artwork">
                    www.ggbailey48.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="lg:w-2/12 px-3" />
          <div className="lg:w-8/12 md:w-8/12 text-center reasons px-3">
            <h3>
              Why We Are Different and Unique?
            </h3>
            <p>
              WebHosting.coop is a non-profit web hosting cooperative association. This provides us with many beneficial advantages as a web hosting company. Below are some of the benefits.
            </p>
          </div>
          <div className="lg:w-2/12 px-3" />
          <div className="-mx-3 flex flex-wrap">
            <Tabs labels={["Cooperative", "Non-Profit", "Redundancy", "Transparency"]} orientation="vertical">
              <div>
                <div className="-mx-3 flex flex-wrap">
                  <div className="lg:w-8/12 text-center reason-img px-3">
                    <img src="/images/about-coops/maincoop2.png" alt="" style={{ width: "80%" }} />
                  </div>
                  <div className="lg:w-4/12 subreasons px-3">
                    <h4>
                      We Are a Cooperative
                    </h4>
                    <p>
                      WebHosting.coop is a democratically controlled enterprise. Members can vote on important topics that affect the cooperative via our online TownHall. Have an idea for a new feature? We want to hear about it.
                    </p>
                    <a href="/about-coop/" className="btn btn-ghost rounded btn-lg">
                      Learn More{' '}
                      <Icon name="chevron-right" />
                    </a>
                  </div>
                  <div className="clear-both w-full" />
                </div>
              </div>
              <div>
                <div className="-mx-3 flex flex-wrap">
                  <div className="lg:w-8/12 text-center px-3">
                    <img src="/images/home-page/different-2.svg" style={{ width: "80%" }} alt="" />
                  </div>
                  <div className="lg:w-4/12 subreasons px-3">
                    <h4>
                      We Are a Non-Profit
                    </h4>
                    <p>
                      All profit is redistributed back into the company to help reassure and maintain a high quality of service. Any left over profit, at the end of the year, is to be given to the most voted charity.
                    </p>
                    <a href="/about-coop/" className="btn btn-ghost rounded btn-lg">
                      Learn More{' '}
                      <Icon name="chevron-right" />
                    </a>
                  </div>
                  <div className="clear-both w-full" />
                </div>
              </div>
              <div>
                <div className="-mx-3 flex flex-wrap">
                  <div className="lg:w-8/12 text-center reason-img px-3">
                    <img src="/images/home-page/different-3.svg" style={{ width: "80%" }} alt="" />
                  </div>
                  <div className="lg:w-4/12 subreasons px-3">
                    <h4>
                      Multi-Teir Redundancy
                    </h4>
                    <p>
                      WebHosting.coop operates one of the most redundant and efficient networks in the industry. With multi-region and multi-datacenter locations, WebHosting.coop ensures optimum uptime and recovery.
                    </p>
                    <a href="/datacenters-technology/" className="btn btn-ghost rounded btn-lg">
                      Learn More{' '}
                      <Icon name="chevron-right" />
                    </a>
                  </div>
                  <div className="clear-both w-full" />
                </div>
              </div>
              <div>
                <div className="-mx-3 flex flex-wrap">
                  <div className="lg:w-8/12 text-center reason-img px-3">
                    <img src="/images/home-page/different-2.svg" style={{ width: "80%" }} alt="" />
                  </div>
                  <div className="lg:w-4/12 subreasons px-3">
                    <h4>
                      Transparency
                    </h4>
                    <p>
                      All of our public meetings are held digitally online for everyone to see. It is then achieved in our online TownHall. Also, we will disclose important transparent business documents to our members.
                    </p>
                    <a href="/datacenters-technology/" className="btn btn-ghost rounded btn-lg">
                      Learn More{' '}
                      <Icon name="chevron-right" />
                    </a>
                  </div>
                  <div className="clear-both w-full" />
                </div>
              </div>
            </Tabs>
          </div>
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full index-logos px-3">
              <img className="logo-google" alt="Google" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAABUAQMAAABa71weAAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABZJREFUeNpjYBgFo2AUjIJRMAoGHgAABpAAAfENhlYAAAAASUVORK5CYII=" />
              <img className="logo-intel" alt="Intel" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAABUAQMAAABa71weAAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABZJREFUeNpjYBgFo2AUjIJRMAoGHgAABpAAAfENhlYAAAAASUVORK5CYII=" />
              <img className="logo-cisco" alt="Cisco" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAABUAQMAAABa71weAAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABZJREFUeNpjYBgFo2AUjIJRMAoGHgAABpAAAfENhlYAAAAASUVORK5CYII=" />
              <img className="logo-cpanel" alt="cPanel" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAABUAQMAAABa71weAAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABZJREFUeNpjYBgFo2AUjIJRMAoGHgAABpAAAfENhlYAAAAASUVORK5CYII=" />
              <img className="logo-odin" alt="Odin" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAABUAQMAAABa71weAAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABZJREFUeNpjYBgFo2AUjIJRMAoGHgAABpAAAfENhlYAAAAASUVORK5CYII=" />
              <img className="logo-microsoft" alt="Microsoft" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAABUAQMAAABa71weAAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABZJREFUeNpjYBgFo2AUjIJRMAoGHgAABpAAAfENhlYAAAAASUVORK5CYII=" />
              <img className="logo-openstack" alt="OpenStack" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAABUAQMAAABa71weAAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABZJREFUeNpjYBgFo2AUjIJRMAoGHgAABpAAAfENhlYAAAAASUVORK5CYII=" />
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="mx-auto w-full max-w-6xl px-4" />
      </section>
    </>
  );
}
