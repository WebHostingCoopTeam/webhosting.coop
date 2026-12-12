import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import GalleryLightbox from "@/components/GalleryLightbox";
import SubBanner from "@/components/SubBanner";
import SubNav from "@/components/SubNav";
import Tabs from "@/components/Tabs";

export const metadata: Metadata = pageMetadata({
  "title": "Datacenter / Technology - WebHosting.coop",
  "keywords": "datacenters, data centers, technology, network, webhosting.coop",
  "description": "Learn about WebHosting.coop's data centers and network.",
  "path": "/datacenters-technology/",
  "ogTitle": "Datacenter / Technology - WebHosting.coop",
  "ogDescription": "Learn about WebHosting.coop's data centers and network.",
  "ogImage": "https://webhosting.coop/images/facebook-share.png"
});

export default function DatacentersTechnologyPage() {
  return (
    <>
      <SubBanner title="Datacenter / Technology - WebHosting.coop" />
      <SubNav links={[{"href": "#what-is-domain-name", "label": "Datacenters"}, {"href": "#testimonials", "label": "Testimonials"}, {"href": "#hosting-advantages", "label": "Advantages"}]} />
      <div className="top-bg" />
      <section id="what-is-domain-name" className="section py-[30px]">
        <div className="w-full px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-10/12 lg:ml-1/12 main-title px-3">
              <h2>
                Datacenters / Technology
              </h2>
              <p>
                A cooperative is an autonomous association of persons united voluntarily to meet their common economic, social, and cultural needs and aspirations through a jointly-owned and democratically-controlled enterprise. Cooperatives are based on the values of democracy, equality, equity, and solidarity. In the tradition of their founders, cooperative members believe in the ethical values of honesty, openness, social responsibility and caring for others.
              </p>
              <div>
                <img src="/images/cloud-hosting/ssd-cloud-hosting.png" className="maindatacenter" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="what-is-domain-name-2" className="section pt-[50px] pb-[75px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-2/12 px-3" />
            <div className="lg:w-8/12 main-title px-3">
              <h2>
                Our Datacenters and Technology
              </h2>
              <p>
                A cooperative is an autonomous association of persons united voluntarily to meet their common economic, social, and cultural needs and aspirations through a jointly-owned
              </p>
            </div>
            <div className="lg:w-2/12 px-3" />
          </div>
          <div className="-mx-3 flex flex-wrap">
            <Tabs labels={["Data Centers", "Network Redundancy", "Transparency", "Photo Gallery"]} orientation="horizontal">
              <div>
                <div className="-mx-3 flex flex-wrap subfeatures">
                  <div className="lg:w-4/12 md:w-5/12 sm:w-5/12 w-full text-center px-3">
                    <p>
                      <img src="/images/dedicated-hosting/servers2.png" style={{ width: "76%" }} className="website-features" alt="" />
                    </p>
                  </div>
                  <div className="lg:w-8/12 md:w-7/12 sm:w-7/12 w-full px-3">
                    <div className="-mx-3 flex flex-wrap">
                      <div className="lg:w-full mid-sec px-3">
                        <h4>
                          State-Of-The-Art Datacenters
                        </h4>
                        <p>
                          Each plan comes with a plethora of easy-to-use web hosting features. You will receive free easy-to-use website building tools, unlimited email accounts, visitor statistics reports, password protected directories, and more. Our support team is also available 24/7 to assist you understand how to use any feature offered in your plan.
                        </p>
                      </div>
                    </div>
                    <div className="clear-both w-full" />
                  </div>
                </div>
              </div>
              <div>
                <div className="-mx-3 flex flex-wrap subfeatures">
                  <div className="lg:w-4/12 md:w-5/12 sm:w-5/12 w-full text-center px-3">
                    <p>
                      <img src="/images/home-page/different-3.svg" alt="" />
                    </p>
                  </div>
                  <div className="lg:w-8/12 md:w-7/12 sm:w-7/12 w-full px-3">
                    <div className="-mx-3 flex flex-wrap">
                      <div className="lg:w-full mid-sec px-3">
                        <h4>
                          Multi-Tier Network Redundancy
                        </h4>
                        <p>
                          Each plan comes with a plethora of easy-to-use web hosting features. You will receive free easy-to-use website building tools, unlimited email accounts, visitor statistics reports, password protected directories, and more. Our support team is also available 24/7 to assist you understand how to use any feature offered in your plan.
                        </p>
                      </div>
                    </div>
                    <div className="clear-both w-full" />
                  </div>
                </div>
              </div>
              <div>
                <div className="-mx-3 flex flex-wrap subfeatures">
                  <div className="lg:w-4/12 md:w-5/12 sm:w-5/12 w-full text-center px-3">
                    <p>
                      <img src="/images/home-page/different-2.svg" className="website-features" alt="" />
                    </p>
                  </div>
                  <div className="lg:w-8/12 md:w-7/12 sm:w-7/12 w-full px-3">
                    <div className="-mx-3 flex flex-wrap">
                      <div className="lg:w-full mid-sec px-3">
                        <h4>
                          Transparency
                        </h4>
                        <p>
                          Each plan comes with a plethora of easy-to-use web hosting features. You will receive free easy-to-use website building tools, unlimited email accounts, visitor statistics reports, password protected directories, and more. Our support team is also available 24/7 to assist you understand how to use any feature offered in your plan.
                        </p>
                      </div>
                    </div>
                    <div className="clear-both w-full" />
                  </div>
                </div>
              </div>
              <div>
                <GalleryLightbox images={[{"full": "/images/about-us/gallery/big/1.jpg", "thumb": "/images/about-us/gallery/small/1.jpg", "alt": "Datacenter 1"}, {"full": "/images/about-us/gallery/big/2.jpg", "thumb": "/images/about-us/gallery/small/2.jpg", "alt": "Datacenter 2"}, {"full": "/images/about-us/gallery/big/3.jpg", "thumb": "/images/about-us/gallery/small/3.jpg", "alt": "Datacenter 3"}, {"full": "/images/about-us/gallery/big/4.jpg", "thumb": "/images/about-us/gallery/small/4.jpg", "alt": "Datacenter 4"}, {"full": "/images/about-us/gallery/big/5.jpg", "thumb": "/images/about-us/gallery/small/5.jpg", "alt": "Datacenter 5"}, {"full": "/images/about-us/gallery/big/6.jpg", "thumb": "/images/about-us/gallery/small/6.jpg", "alt": "Datacenter 6"}, {"full": "/images/about-us/gallery/big/7.jpg", "thumb": "/images/about-us/gallery/small/7.jpg", "alt": "Datacenter 6"}, {"full": "/images/about-us/gallery/big/8.jpg", "thumb": "/images/about-us/gallery/small/8.jpg", "alt": "Datacenter 6"}]} />
              </div>
            </Tabs>
          </div>
        </div>
      </section>
      <section>
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full index-logos px-3">
              <img className="logo-google" alt="" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAABUAQMAAABa71weAAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABZJREFUeNpjYBgFo2AUjIJRMAoGHgAABpAAAfENhlYAAAAASUVORK5CYII=" />
              <img className="logo-intel" alt="" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAABUAQMAAABa71weAAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABZJREFUeNpjYBgFo2AUjIJRMAoGHgAABpAAAfENhlYAAAAASUVORK5CYII=" />
              <img className="logo-cisco" alt="" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAABUAQMAAABa71weAAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABZJREFUeNpjYBgFo2AUjIJRMAoGHgAABpAAAfENhlYAAAAASUVORK5CYII=" />
              <img className="logo-cpanel" alt="" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAABUAQMAAABa71weAAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABZJREFUeNpjYBgFo2AUjIJRMAoGHgAABpAAAfENhlYAAAAASUVORK5CYII=" />
              <img className="logo-odin" alt="" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAABUAQMAAABa71weAAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABZJREFUeNpjYBgFo2AUjIJRMAoGHgAABpAAAfENhlYAAAAASUVORK5CYII=" />
              <img className="logo-microsoft" alt="" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAABUAQMAAABa71weAAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABZJREFUeNpjYBgFo2AUjIJRMAoGHgAABpAAAfENhlYAAAAASUVORK5CYII=" />
              <img className="logo-openstack" alt="" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAABUAQMAAABa71weAAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABZJREFUeNpjYBgFo2AUjIJRMAoGHgAABpAAAfENhlYAAAAASUVORK5CYII=" />
            </div>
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
              <h5>
                “ Amazing artist who brings soul into each stroke of his brush. A true inspiration. ”
              </h5>
              <div className="author">
                <p>
                  GG Bailey, Artist
                  <br />
                  <a href="https://www.ggbaileyartwork.com" title="GG Bailey Artwork">
                    www.ggbaileyartwork.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="hosting-advantages" className="section py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-1/12 md:w-1/12 px-3" />
            <div className="lg:w-10/12 md:w-10/12 inc-benefits-title px-3">
              <h2 style={{ marginTop: "0" }}>
                Dedicated Hosting Advantages
              </h2>
              <p>
                Experience the power and flexibility you get with dedicated hosting. We strive to deliver the best dedicated hosting at the most affordable costs. Feel secure knowing that we have one of the most robust and redundant networks in the industry.
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 px-3" />
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-7/12 col-lg-push-5 col-md-push-5 md:w-7/12 sm:w-7/12 w-full px-3">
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
            <div className="lg:w-5/12 col-lg-pull-7 col-md-pull-7 md:w-5/12 sm:w-5/12 w-full px-3">
              <p>
                <img src="/images/dedicated-hosting/servers2.png" className="servers" alt="" />
              </p>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-7/12 md:w-7/12 sm:w-7/12 w-full px-3">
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
            <div className="lg:w-5/12 md:w-5/12 sm:w-5/12 w-full px-3">
              <p>
                <img src="/images/dedicated-hosting/hardware.png" className="hardware" alt="" />
              </p>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-7/12 col-lg-push-5 col-md-push-5 md:w-7/12 sm:w-7/12 w-full px-3">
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
            <div className="lg:w-5/12 col-lg-pull-7 col-md-pull-7 md:w-5/12 sm:w-5/12 w-full px-3">
              <p>
                <img src="/images/dedicated-hosting/root.png" className="root" alt="" />
              </p>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-7/12 md:w-7/12 sm:w-7/12 w-full px-3">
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
            <div className="lg:w-5/12 md:w-5/12 sm:w-5/12 w-full px-3">
              <p>
                <img src="/images/dedicated-hosting/provision.png" className="provisions" alt="" />
              </p>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap">
            <div className="clear-both w-full" />
          </div>
          <div className="clear-both w-full" />
        </div>
      </section>
      <section id="what-is-domain-name-3" className="section py-[30px]">
        <div className="w-full px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-2/12 px-3" />
            <div className="lg:w-8/12 main-title px-3">
              <h2>
                Our Datacenters
              </h2>
              <p>
                A cooperative is an autonomous association of persons united voluntarily to meet their common economic, social, and cultural needs and aspirations through a jointly-owned and democratically-controlled enterprise.
              </p>
            </div>
            <div className="lg:w-2/12 px-3" />
          </div>
        </div>
      </section>
      <div className="mx-auto w-full max-w-6xl px-4">
        <GalleryLightbox images={[{"full": "/images/about-us/gallery/big/1.jpg", "thumb": "/images/about-us/gallery/small/1.jpg", "alt": "Datacenter 1"}, {"full": "/images/about-us/gallery/big/2.jpg", "thumb": "/images/about-us/gallery/small/2.jpg", "alt": "Datacenter 2"}, {"full": "/images/about-us/gallery/big/3.jpg", "thumb": "/images/about-us/gallery/small/3.jpg", "alt": "Datacenter 3"}, {"full": "/images/about-us/gallery/big/4.jpg", "thumb": "/images/about-us/gallery/small/4.jpg", "alt": "Datacenter 4"}, {"full": "/images/about-us/gallery/big/5.jpg", "thumb": "/images/about-us/gallery/small/5.jpg", "alt": "Datacenter 5"}, {"full": "/images/about-us/gallery/big/6.jpg", "thumb": "/images/about-us/gallery/small/6.jpg", "alt": "Datacenter 6"}, {"full": "/images/about-us/gallery/big/7.jpg", "thumb": "/images/about-us/gallery/small/7.jpg", "alt": "Datacenter 6"}, {"full": "/images/about-us/gallery/big/8.jpg", "thumb": "/images/about-us/gallery/small/8.jpg", "alt": "Datacenter 6"}]} />
      </div>
    </>
  );
}
