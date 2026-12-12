import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { FaqAccordion, FaqItem } from "@/components/FaqAccordion";
import SubBanner from "@/components/SubBanner";

export const metadata: Metadata = pageMetadata({
  "title": "WebHosting.coop Membership: Become a WebHosting.coop Member Today and Experience the Benefits of Joining a Cooperative Association!",
  "keywords": "Cooperative Association, Cooperative Membership, Membership, Cooperative, Coop, WebHosting.coop Membership, Membership",
  "description": "Become a member today and start reaping the benefits of joining a non-profit web hosting cooperative association!",
  "path": "/membership/",
  "ogTitle": "WebHosting.coop Membership: Become a WebHosting.coop Member Today and Experience the Benefits of Joining a Cooperative Association!",
  "ogDescription": "Become a member today and start reaping the benefits of joining a non-profit web hosting cooperative association!",
  "ogImage": "https://webhosting.coop/images/facebook-share.png"
});

export default function MembershipPage() {
  return (
    <>
      <SubBanner title="Membership" id="website-banner" />
      <section id="page-nav2" className="section">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full page-nav p-0 px-3">
              <ul>
                <li>
                  <a href="#website-banner" title="">
                    Co-op Membership
                  </a>
                </li>
                <li>
                  <a href="#features" title="">
                    Membership Features
                  </a>
                </li>
                <li>
                  <a href="#features" title="">
                    Community TownHall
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
      <div className="top-bg" />
      <section id="what-is-domain-name" className="section py-[30px]">
        <div className="w-full px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-8/12 lg:ml-2/12 main-title px-3">
              <h2>
                Become a Co-op Member Today!
              </h2>
              <p>
                A cooperative is an autonomous association of persons united voluntarily to meet their common economic, social, and cultural needs and aspirations through a jointly-owned and democratically-controlled enterprise. Cooperatives are based on the values of democracy, equality, equity, and solidarity. In the tradition of their founders, cooperative members believe in the ethical values of honesty, openness, social responsibility and caring for others.
              </p>
              <div>
                <img src="/images/about-coops/maincoop2.png" className="maincoop" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="section text-center pb-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full inc-benefits-title px-3">
              <h2>
                Co-op Membership Includes
              </h2>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap server-features">
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/membership/townhall.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Access To TownHall
              </h4>
              <p>
                Gain access to the community TownHall and discuss important topics that affect the Co-op
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/membership/voting.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Digital Voting Rights
              </h4>
              <p>
                Vote on important topics that affect the co-op’s products, services, and network
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/membership/price.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Discounted Product Costs
              </h4>
              <p>
                Receive discounted pricing on WebHosting.coop’s web hosting products and services
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/membership/quality.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Higher Quality Services
              </h4>
              <p>
                Receive higher quality hosting services included in all web hosting plans
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/membership/meetings.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Online Board Meetings
              </h4>
              <p>
                Join one of our monthly online board meetings and watch democracy in action
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/membership/forums.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Community Support Forum
              </h4>
              <p>
                Receive community support from other members of the cooperative
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/membership/reports.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Transparency Reports
              </h4>
              <p>
                View transparent financial and server reports pertaining to WebHosting.coop
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/membership/education.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                Free Educational Classes
              </h4>
              <p>
                Learn how to use WebHosting.coop’s services with free online classes
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-4/12 feat-img px-3">
              <img src="/images/membership/support.svg" alt="" />
            </div>
            <div className="lg:w-3/12 md:w-3/12 sm:w-4/12 w-8/12 feat-txt px-3">
              <h4>
                24/7 Technical Support
              </h4>
              <p>
                We are here 24/7 to help walk you through any of your questions or concerns
              </p>
            </div>
          </div>
          <div className="clear-both w-full" />
        </div>
      </section>
      <section className="section py-[75px] bluebg">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-10/12 lg:ml-1/12 main-title px-3">
              <h2>
                Community TownHall
              </h2>
              <p>
                Traditionally, Town hall meetings have been conducted in person for hundreds of years. With the creation of the internet, people from all over the world are now able to communicate and conduct meetings online. Town hall is the name of the software we created to provide our members with the ability to propose, discuss, and vote on ideas regarding innovative ways to evolve the future of the internet.
              </p>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap three-features v-margin-sm py-[50px]">
            <div className="lg:w-4/12 md:w-4/12 px-3">
              <div>
                <img src="/images/membership/vote.svg" style={{ width: "60%" }} alt="" />
              </div>
              <h4 className="text-center">
                Digital Voting Rights
              </h4>
              <p>
                This class will walk you through how websites and email work. We discuss different kinds of web hostng and email services.
              </p>
            </div>
            <div className="lg:w-4/12 md:w-4/12 px-3">
              <div>
                <img src="/images/about-coops/maincoop2.png" style={{ width: "80%" }} alt="" />
              </div>
              <h4 className="text-center">
                Community Discussion
              </h4>
              <p>
                This class walks your through understanding of web servers and how the serve websites. We guide you in configuring your own server.
              </p>
            </div>
            <div className="lg:w-4/12 md:w-4/12 px-3">
              <div>
                <img src="/images/membership/video.svg" style={{ width: "78%" }} alt="" />
              </div>
              <h4 className="text-center">
                Video Board Meetings
              </h4>
              <p>
                This class discusses DNS and how domain name work. We guide you and show you how names connect to your web hosting account.
              </p>
            </div>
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
            <FaqItem title={"What is a WebHosting.coop cooperative membership?"}>
              <p>
                Cooperatives are member-owned, member-governed businesses that operate for the benefit of their members. By becoming a member, you will have a say in how the cooperatives offers its products and services and also receive special benefits that can only be available through the cooperative business model.
              </p>
              <p>
                Each hosting account and domain name purchase comes with a free webhosting.coop membership. As a member, you will enjoy special benefits such as access to our community TownHall, digital voting rights, access to our community support, viewable online board meetings, free educational classes, discounted pricing, and higher quality of products and services.
              </p>
            </FaqItem>
            <FaqItem title={"How long does the membership last?"}>
              <p>
                The membership lasts the duration of your web hosting plan or when your domain name expires. Memberships are renewed with the renewal of your web hosting plan or domain name. If you decide to cancel before your membership is over, you will be refunded remaining costs left in your membership.
              </p>
            </FaqItem>
            <FaqItem title={"How much does a membership cost and can I purchase a membership without a hosting plan or domain name?"}>
              <p>
                We include membership for free in all of our web hosting plans and domain name purchases. If you would like to be a member without purchasing web hosting, you most certainly can. Memberships cost $25/year. You will then have access to all of the cooperative benefits including access to our membership townhall and online board meetings where you can vote on important issues that affect the cooperative.
              </p>
            </FaqItem>
            <FaqItem title={"Who is eligible to have a membership?"}>
              <p>
                Cooperatives are voluntary organizations, open to all persons able to use their services and who are willing to accept the responsibilities of membership without consideration of gender, social status, race, political affiliation, religion, nation of origin,, age, or physical disability. When you sign up for a web hosting plan, domain name, or membership, we will contact you and ensure that you will not be using our services for anything that could violate our “Terms Of Service:, (Ex. Spam, Click Bait, Illegal activity). Since you will be part owner in the cooperative, we ensure that the services you will be offering through our platform will be ethical and moral. Click here to find out what we will not allow on our platform and what disqualifies your to have a WebHosting.coop membership.
              </p>
            </FaqItem>
            <FaqItem title={"What is the Community TownHall?"}>
              <p>
                The WebHosting.coop Community Townhall is a member-only online forum which allows our members to interact, discuss, and vote on important topics that affect the cooperative. It also acts as an archive to important material such as online board meetings, transparency reports, and any other important related material. Members can also find community support to some of the issues they may be experiencing. Members can also directly speak to other members who are offering the same type of services and build new kinds of partnerships.
              </p>
            </FaqItem>
            <FaqItem title={"How do I submit a petition to be voted on?"}>
              <p>
                Members can vote on a variety of different topics. For example, members can vote on new kinds of services to be added or changes they would like to see in their current service. (Ex. New kinds of cloud configurations). Members can vote on almost any topic except anything that would negatively affect the cooperative. (Ex. Excessive price drop)
              </p>
            </FaqItem>
            <FaqItem title={"How does a vote get passed and how are the changes implemented?"}>
              <p>
                Once a month, WebHosting.coop holds an online digital board meeting. All members are invited to watch the meeting. In this meeting, all votes from the Community TownHall will be openly discussed. The board will then vote on the topic and decide where the changes will fit within the Co-op’s priorities and distinguish how and when the changes will occur. The board’s responsibilities are to ensure that no one vote will hurt the cooperative in any way while making sure that the requests from the members are met. If members do not like the decisions of the board, then they can submit another vote to overturn the decision. If the vote gets a ⅘ majority from all the members, the decision will be overturned.
              </p>
            </FaqItem>
            <FaqItem title={"How often are video board meetings held?"}>
              <p>
                Online board meetings are held once a month unless a vote occurs to change the frequency of the meetings. Meetings are usually held at the end of every month.
              </p>
            </FaqItem>
            <FaqItem title={"How do I access video board meetings?"}>
              <p>
                Meetings will be held online via video conferencing and recorded. A link to the live video conference will be placed in the Community TownHall and also emailed to all of our members. Recorded board meetings will be archived in the Community TownHall for later viewing.
              </p>
            </FaqItem>
            <FaqItem title={"What are the service advantages I will receive with a membership?"}>
              <p>
                Since WebHosting.coop is a non-profit cooperative association, all profits are redistributed back into the company to increase the quality of service to our members. This means your web hosting account will have greater redundancy to ensure that your website is always running at optimum speed and is never down. An example would be with our shared web hosting services. Each shared web hosting server is backed by 2 other backup servers to ensure optimum uptime. Also, we limit each shared server to 250 users per server where traditional web hosting companies will fill each server with 2000 users. This ensures that your site will not go down or suspended in case you get a spike in traffic.
              </p>
              <p>
                Members will also have more server resources for the price. We are able to offer more powerful dedicated servers for less cost. Members will receive discounted pricing for their services.
              </p>
            </FaqItem>
            <FaqItem title={"How does WebHosting.coop\u2019s non-profit status affect the membership?"}>
              All of WebHosting.coops profits are divided in a few ways. The majority of the profits will go back into providing the customers with a higher quality of service at lower costs. At the end of the year, the remaining profit will be voted on by our members in order to decide which non-profit charities to give the profits to. Members will decide how much and to which non-profit to fund. This is our way of giving back to the community.
            </FaqItem>
            <FaqItem title={"What kind of transparent reports will I have access to?"}>
              <p>
                Members will have access to special transparent reports which will be archived in the Community TownHall. Transparent server reports will disclose all member’s' website addresses to everyone who resides on the same server in order for our members to know who they share their server with. Transparent server reports will also show resource usage from all members on the same server. Email blacklist reports will also be reported to ensure that no user abuses email by sending spam. Members can also vote on new kinds of information they would like to see in the transparency reports.
              </p>
            </FaqItem>
          </FaqAccordion>
        </div>
      </section>
    </>
  );
}
