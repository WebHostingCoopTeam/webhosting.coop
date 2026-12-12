import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import Carousel from "@/components/Carousel";
import { FaqAccordion, FaqItem } from "@/components/FaqAccordion";
import GalleryLightbox from "@/components/GalleryLightbox";
import Icon from "@/components/Icon";
import SubBanner from "@/components/SubBanner";
import Tabs from "@/components/Tabs";

export const metadata: Metadata = pageMetadata({
  "title": "About WebHosting.coop Cooperative Association: Learn About WebHosting.coop, Our Team, Our Data centers, and Our History",
  "keywords": "WebHosting.coop Cooperative Association, Cooperative, Cooperative Association, WebHosting.coop, Web Hosting Cooperative, Web Hosting",
  "description": "Since 2013 we have delivered affordable, secure and reliable web hosting services to satisfied customers, from our headquarters in Austin, TX.",
  "path": "/about-us",
  "ogTitle": "About WebHosting.coop Cooperative Association: Learn About WebHosting.coop, Our Team, Our Data centers, and Our History",
  "ogDescription": "Since 2013 we have delivered affordable, secure and reliable web hosting services to satisfied customers, from our headquarters in Austin, TX.",
  "ogImage": "https://webhosting.coop/images/facebook-share.png"
});

export default function AboutUsPage() {
  return (
    <>
      <SubBanner title="About Us" id="website-banner" />
      <div className="top-bg" />
      <section id="page-nav2" className="section">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full page-nav p-0 px-3">
              <ul>
                <li>
                  <a href="#website-banner" title="">
                    About WebHosting.coop
                  </a>
                </li>
                <li>
                  <a href="#hosting-plans" title="">
                    The WebHosting.coop Team
                  </a>
                </li>
                <li>
                  <a href="#features" title="">
                    Co-op History
                  </a>
                </li>
                <li>
                  <a href="#hosting-tools" title="">
                    Frequently Asked Questions
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section id="what-is-domain-name" className="section pt-[50px] pb-[100px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-10/12 lg:ml-1/12 main-title px-3">
              <h2>
                About WebHosting.coop
              </h2>
              <p>
                Our goal is to change the way business is conducted on the internet. We strive for the good of humanity and believe all people should have a voice! Our goal is to change the way business is conducted on the internet. We strive for the good of humanity and believe all people should have a voice!
              </p>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap subfeatures">
            <div className="lg:w-5/12 md:w-5/12 sm:w-5/12 w-full px-3">
              <p>
                <img src="/images/dedicated-hosting/servers2.png" className="servers about-servers" alt="" />
              </p>
            </div>
            <div className="lg:w-7/12 md:w-7/12 sm:w-7/12 w-full px-3">
              <div className="-mx-3 flex flex-wrap">
                <div className="lg:w-full mid-sec2 px-3">
                  <p>
                    At WebHosting.coop, our primary objective is not just to provide the best quality shared hosting available but also to change the way people view business. Our belief is that we live in a finite world within an infinite universe. We should not be limited by the ways of our past but be open to new ideas put forth by the people. The first step in doing this is to provide the people with the freedom to make change.
                    <br />
                    <br />
                  </p>
                  <p>
                    Cooperative associations range from small store-fronts to large Fortune 500 companies. In many ways, they're like any other business. The difference is a coop is owned and governed by its members - the people who use it. Profits are reinvested in the coop or distributed to its members.
                  </p>
                </div>
              </div>
              <div className="clear-both w-full" />
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="mx-auto w-full max-w-6xl px-4" />
      </section>
      <section className="section py-[75px] bluebg" id="hosting-plans">
        <div className="mx-auto w-full max-w-6xl px-4 text-center">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-10/12 lg:ml-1/12 main-title px-3">
              <h2>
                The WebHosting.coop Team
              </h2>
              <p>
                A cooperative is an autonomous association of persons united voluntarily to meet their common economic, social, and cultural needs and aspirations through a jointly-owned. A cooperative is an autonomous association of persons united voluntarily to meet their common economic, social, and cultural needs and aspirations through a jointly-owned.
              </p>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap">
            <div className="sm:w-10/12 sm:ml-1/12 px-3">
              <div className="md:w-4/12 sm:w-6/12 px-3">
                <div className="card-container">
                  <div className="card">
                    <div className="front">
                      <div className="cover">
                        <img src="/images/about-us/test/art.jpg" />
                      </div>
                      <div className="user">
                        <img className="img-circle" src="/images/about-us/test/brian.jpg" />
                      </div>
                      <div className="content">
                        <div className="main">
                          <h3 className="name">
                            Brian Modansky
                          </h3>
                          <p className="profession">
                            Creative Director
                          </p>
                          <p className="text-center">
                            "How well we communicate is determined not by how well we say things, but how well we are understood."
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="back">
                      <div className="header">
                        <h5 className="motto">
                          "To be or not to be, this is my awesome motto!"
                        </h5>
                      </div>
                      <div className="content">
                        <div className="main">
                          <div className="text-center">
                            <img src="/images/about-us/test/art.svg" className="card-img" alt="" />
                          </div>
                          <h4 className="text-center">
                            Job Description
                          </h4>
                          <p className="text-center">
                            Brian is responsible for the creative vision and design of the WebHosting.coop brand.
                          </p>
                        </div>
                      </div>
                      <div className="footer">
                        <div className="social-links text-center">
                          <a href="https://creative-tim.com" className="facebook">
                            <Icon name="facebook" />
                          </a>
                          <a href="https://creative-tim.com" className="google">
                            <Icon name="google-plus" />
                          </a>
                          <a href="https://creative-tim.com" className="twitter">
                            <Icon name="twitter" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-4/12 sm:w-6/12 px-3">
                <div className="card-container">
                  <div className="card">
                    <div className="front">
                      <div className="cover">
                        <img src="/images/about-us/test/servers3.jpg" />
                      </div>
                      <div className="user">
                        <img className="img-circle" src="/images/about-us/test/rotating_card_profile2.png" />
                      </div>
                      <div className="content">
                        <div className="main">
                          <h3 className="name">
                            John Van Lowe
                          </h3>
                          <p className="profession">
                            Director of Operations
                          </p>
                          <p className="text-center">
                            "The Web as I envisaged it, we have not seen it yet. The future is still so much bigger than the past."
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="back">
                      <div className="header">
                        <h5 className="motto">
                          "To be or not to be, this is my awesome motto!"
                        </h5>
                      </div>
                      <div className="content">
                        <div className="main">
                          <div className="text-center">
                            <img src="/images/about-us/test/servers.svg" className="card-img" alt="" />
                          </div>
                          <h4 className="text-center">
                            Job Description
                          </h4>
                          <p className="text-center">
                            John is responsible for WebHosting.coop's operations, infrastructure, and network security.
                          </p>
                        </div>
                      </div>
                      <div className="footer">
                        <div className="social-links text-center">
                          <a href="https://creative-tim.com" className="facebook">
                            <Icon name="facebook" />
                          </a>
                          <a href="https://creative-tim.com" className="google">
                            <Icon name="google-plus" />
                          </a>
                          <a href="https://creative-tim.com" className="twitter">
                            <Icon name="twitter" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-4/12 sm:w-6/12 px-3">
                <div className="card-container">
                  <div className="card">
                    <div className="front">
                      <div className="cover">
                        <img src="/images/about-us/test/code.jpg" />
                      </div>
                      <div className="user">
                        <img className="img-circle" src="/images/about-us/test/josh.jpg" />
                      </div>
                      <div className="content">
                        <div className="main">
                          <h3 className="name">
                            Josh Cox
                          </h3>
                          <p className="profession">
                            Director of Technology
                          </p>
                          <p className="text-center">
                            "Technology should empower individuals to collaborate on creative activities, leaving the tedious working in solitude to the machines"
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="back">
                      <div className="header">
                        <h5 className="motto">
                          "To be or not to be, this is my awesome motto!"
                        </h5>
                      </div>
                      <div className="content">
                        <div className="main">
                          <div className="text-center">
                            <img src="/images/about-us/test/code.svg" className="card-img" alt="" />
                          </div>
                          <h4 className="text-center">
                            Job Description
                          </h4>
                          <p className="text-center">
                            Josh is responsible for WebHosting.coop's technology and development.
                          </p>
                        </div>
                      </div>
                      <div className="footer">
                        <div className="social-links text-center">
                          <a href="https://creative-tim.com" className="facebook">
                            <Icon name="facebook" />
                          </a>
                          <a href="https://creative-tim.com" className="google">
                            <Icon name="google-plus" />
                          </a>
                          <a href="https://creative-tim.com" className="twitter">
                            <Icon name="twitter" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="what-is-domain-name-2" className="section pt-[100px] pb-[50px]">
        <span id="features" />
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-10/12 lg:ml-1/12 main-title px-3">
              <h2>
                The History of WebHosting.coop
              </h2>
              <p>
                A cooperative is an autonomous association of persons united voluntarily to meet their common economic, social, and cultural needs and aspirations through a jointly-owned and democratically-controlled enterprise. Cooperatives are based on the values of democracy, equality, equity, and solidarity. In the tradition of their founders, cooperative members believe in the ethical
              </p>
            </div>
          </div>
          <ul className="timeline">
            <li>
              <div className="timeline-badge info">
                <Icon name="hand-left" />
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    Bootstrap released
                  </h4>
                  <p>
                    <small className="text-muted">
                      <Icon name="time" />{' '}
                      August 2011
                    </small>
                  </p>
                </div>
                <div className="timeline-body">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis pharetra varius quam sit amet vulputate. Quisque mauris augue, molestie tincidunt condimentum vitae, gravida a libero. Aenean sit amet felis dolor, in sagittis nisi. Sed ac orci quis tortor imperdiet venenatis. Duis elementum auctor accumsan. Aliquam in felis sit amet augue.
                  </p>
                </div>
              </div>
            </li>
            <li className="timeline-inverted">
              <div className="timeline-badge warning">
                <Icon name="chevron-right" />
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    Bootstrap 2
                  </h4>
                  <p>
                    <small className="text-muted">
                      <Icon name="time" />{' '}
                      August 2011
                    </small>
                  </p>
                </div>
                <div className="timeline-body">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis pharetra varius quam sit amet vulputate. Quisque mauris augue, molestie tincidunt condimentum vitae, gravida a libero. Aenean sit amet felis dolor, in sagittis nisi. Sed ac orci quis tortor imperdiet venenatis. Duis elementum auctor accumsan. Aliquam in felis sit amet augue.
                  </p>
                </div>
              </div>
            </li>
            <li>
              <div className="timeline-badge danger">
                <Icon name="eye-open" />
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    Left Event
                  </h4>
                  <p>
                    <small className="text-muted">
                      <Icon name="time" />{' '}
                      August 2011
                    </small>
                  </p>
                </div>
                <div className="timeline-body">
                  <p>
                    Add more progress events and milestones to the left or right side of the timeline. Each event can be tagged with a date and given a beautiful icon to symbolize it's spectacular meaning.
                  </p>
                </div>
              </div>
            </li>
            <li className="timeline-inverted">
              <div className="timeline-badge default">
                <Icon name="home" />
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    Right Event
                  </h4>
                  <p>
                    <small className="text-muted">
                      <Icon name="time" />{' '}
                      August 2011
                    </small>
                  </p>
                </div>
                <div className="timeline-body">
                  <p>
                    Add more progress events and milestones to the left or right side of the timeline. Each event can be tagged with a date and given a beautiful icon to symbolize it's spectacular meaning.
                  </p>
                </div>
              </div>
            </li>
            <li>
              <div className="timeline-badge default">
                <Icon name="home" />
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    Left Event
                  </h4>
                  <p>
                    <small className="text-muted">
                      <Icon name="time" />{' '}
                      August 2011
                    </small>
                  </p>
                </div>
                <div className="timeline-body">
                  <p>
                    Add more progress events and milestones to the left or right side of the timeline. Each event can be tagged with a date and given a beautiful icon to symbolize it's spectacular meaning.
                  </p>
                </div>
              </div>
            </li>
            <li>
              <div className="timeline-badge default">
                <Icon name="arrow-left" />
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    Left Event
                  </h4>
                  <p>
                    <small className="text-muted">
                      <Icon name="time" />{' '}
                      August 2011
                    </small>
                  </p>
                </div>
                <div className="timeline-body">
                  <p>
                    Add more progress events and milestones to the left or right side of the timeline. Each event can be tagged with a date and given a beautiful icon to symbolize it's spectacular meaning.
                  </p>
                </div>
              </div>
            </li>
            <li className="timeline-inverted">
              <div className="timeline-badge success">
                <Icon name="thumbs-up" />
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    Oldest event
                  </h4>
                  <p>
                    <small className="text-muted">
                      <Icon name="time" />{' '}
                      August 2011
                    </small>
                  </p>
                </div>
                <div className="timeline-body">
                  <p>
                    Add more progress events and milestones to the left or right side of the timeline. Each event can be tagged with a date and given a beautiful icon to symbolize it's spectacular meaning.
                  </p>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </section>
      <section className="section greybg py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="md:w-full px-3">
              <Carousel>
                <div>
                  <blockquote>
                    <div className="-mx-3 flex flex-wrap">
                      <div className="sm:w-8/12 sm:ml-2/12 px-3">
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. !
                        </p>
                        <small>
                          Someone famous
                        </small>
                      </div>
                    </div>
                  </blockquote>
                </div>
                <div>
                  <blockquote>
                    <div className="-mx-3 flex flex-wrap">
                      <div className="sm:w-8/12 sm:ml-2/12 px-3">
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                        </p>
                        <small>
                          Someone famous
                        </small>
                      </div>
                    </div>
                  </blockquote>
                </div>
                <div>
                  <blockquote>
                    <div className="-mx-3 flex flex-wrap">
                      <div className="sm:w-8/12 sm:ml-2/12 px-3">
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. .
                        </p>
                        <small>
                          Someone famous
                        </small>
                      </div>
                    </div>
                  </blockquote>
                </div>
              </Carousel>
            </div>
          </div>
        </div>
      </section>
      <section id="what-is-domain-name-3" className="section pt-[50px] pb-[75px]">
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
      <section className="section py-[100px]">
        <div className="mx-auto w-full max-w-6xl px-4 demo">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-10/12 lg:ml-1/12 main-title px-3">
              <h2>
                Frequently Asked Questions
              </h2>
              <p>
                A cooperative is an autonomous association of persons united voluntarily to meet their common economic, social, and cultural needs and aspirations through a jointly-owned and democratically-controlled enterprise. Cooperatives are based on the values of democracy,
              </p>
            </div>
          </div>
          <FaqAccordion id="hosting-tools">
            <FaqItem title={"How much does a new website cost?"}>
              Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.
            </FaqItem>
            <FaqItem title={"How much does a new website cost?"}>
              Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.
            </FaqItem>
            <FaqItem title={"How much does a new website cost?"}>
              Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.
            </FaqItem>
            <FaqItem title={"How much does a new website cost?"}>
              Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.
            </FaqItem>
            <FaqItem title={"How much does a new website cost?"}>
              Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.
            </FaqItem>
            <FaqItem title={"How much does a new website cost?"}>
              Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.
            </FaqItem>
            <FaqItem title={"How much does a new website cost?"}>
              Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.
            </FaqItem>
            <FaqItem title={"How much does a new website cost?"}>
              Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.
            </FaqItem>
          </FaqAccordion>
        </div>
      </section>
    </>
  );
}
