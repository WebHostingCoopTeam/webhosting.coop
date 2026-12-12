import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { FaqAccordion, FaqItem } from "@/components/FaqAccordion";
import SubBanner from "@/components/SubBanner";

export const metadata: Metadata = pageMetadata({
  "title": "About Cooperative Associations: Learn About All the Advantages of Joining a Cooperative Association",
  "keywords": "Cooperative association, cooperative, coop, cooperatives, about cooperatives associations, about,",
  "description": "Find out what a cooperative association is, how they work, and the 7 guiding principles for which they are built upon.",
  "path": "/about-coop",
  "ogTitle": "About WebHosting.coop Cooperative Association: Learn About WebHosting.coop, Our Team, Our Data centers, and Our History",
  "ogDescription": "Find out what a cooperative association is, how they work, and the 7 guiding principles for which they are built upon.",
  "ogImage": "https://webhosting.coop/images/facebook-share.png"
});

export default function AboutCoopPage() {
  return (
    <>
      <SubBanner title="About Cooperative Associations: Learn About All the Advantages of Joining a Cooperative Association" id="website-banner" />
      <section id="page-nav2" className="section">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full page-nav p-0 px-3">
              <ul>
                <li>
                  <a href="#website-banner" title="">
                    Cooperative Associations
                  </a>
                </li>
                <li>
                  <a href="#features" title="">
                    7 Guiding Principles
                  </a>
                </li>
                <li>
                  <a href="#hosting-tools" title="">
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
                Cooperative Associations: The Future of Business!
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
            <div className="lg:w-full py-[20px] px-3">
              <h2>
                7 Guiding Cooperative Principles
              </h2>
            </div>
          </div>
          <div className="-mx-3 flex flex-wrap server-features">
            <div className="lg:w-1/12 md:w-1/12 sm:w-1/12 w-3/12 feat-img px-3">
              <img src="/images/about-coops/volunteer.svg" alt="" />
            </div>
            <div className="lg:w-11/12 md:w-9/12 sm:w-9/12 w-9/12 feat-txt px-3">
              <h4>
                Voluntary and Open Membership
              </h4>
              <p>
                Cooperatives are voluntary organizations, open to all persons able to use their services and who are willing to accept the responsibilities of membership without consideration of gender, social status, race, political affiliation, religion, nation of origin,, age, or physical disability. We are truly an open community for everyone.
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-1/12 w-3/12 feat-img px-3">
              <img src="/images/about-coops/democratic.svg" alt="" />
            </div>
            <div className="lg:w-11/12 md:w-9/12 sm:w-9/12 w-9/12 feat-txt px-3">
              <h4>
                Democratic Member Control
              </h4>
              <p>
                Cooperatives are democratic organizations controlled by their members, who actively participate in setting their policies and making decisions. Men and women serving as elected representatives are accountable to the membership. In primary cooperatives, members have equal voting rights (one member, one vote) and cooperatives at other levels are also organized in a democratic manner.
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-1/12 w-3/12 feat-img px-3">
              <img src="/images/about-coops/econmonmic.svg" alt="" />
            </div>
            <div className="lg:w-11/12 md:w-9/12 sm:w-9/12 w-9/12 feat-txt px-3">
              <h4>
                Member Economic Participation
              </h4>
              <p>
                Members allocate surpluses for any or all of the following purposes: developing their cooperative, possibly by setting up reserves, part of which at least would be indivisible; benefiting members in proportion to their transactions with the cooperative; and supporting other activities approved by the membership.
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-1/12 w-3/12 feat-img px-3">
              <img src="/images/about-coops/autonomy.svg" alt="" />
            </div>
            <div className="lg:w-11/12 md:w-9/12 sm:w-9/12 w-9/12 feat-txt px-3">
              <h4>
                Autonomy and Independance
              </h4>
              <p>
                Cooperatives are autonomous, self-help organizations controlled by their members. If they enter into agreements with other organizations, including governments, or raise capital from external sources, they do so on terms that ensure democratic control by their members and maintain their cooperative autonomy.
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-3/12 feat-img px-3">
              <img src="/images/about-coops/education.svg" alt="" />
            </div>
            <div className="lg:w-11/12 md:w-9/12 sm:w-9/12 w-9/12 feat-txt px-3">
              <h4>
                Education, Training, and Information
              </h4>
              <p>
                Cooperatives provide education and training for their members, elected representatives, managers, and employees so they can contribute effectively to the development of their cooperatives. They inform the general - public - particularly young people and opinion leaders - about the nature and benefits of cooperation.
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-3/12 f feat-img px-3">
              <img src="/images/about-coops/coopsvcoops.svg" alt="" />
            </div>
            <div className="lg:w-11/12 md:w-9/12 sm:w-9/12 w-9/12 feat-txt px-3">
              <h4>
                Cooperation Among Cooperatives
              </h4>
              <p>
                Cooperatives serve their members most effectively and strengthen the cooperative movement by working together through local, national, regional, and international structures.
              </p>
            </div>
            <div className="lg:w-1/12 md:w-1/12 sm:w-2/12 w-3/12 feat-img px-3">
              <img src="/images/about-coops/community.svg" alt="" />
            </div>
            <div className="lg:w-11/12 md:w-9/12 sm:w-9/12 w-9/12 feat-txt px-3">
              <h4>
                Concern for Community
              </h4>
              <p>
                Cooperatives work for the sustainable development of their communities through policies approved by their members.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section py-[50px] bluebg">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-1/12 px-3" />
            <div className="lg:w-10/12 main-title px-3">
              <h2>
                Community TownHall
              </h2>
              <p>
                A cooperative is an autonomous association of persons united voluntarily to meet their common economic, social, and cultural needs and aspirations through a jointly-owned and democratically-controlled enterprise. Cooperatives are based on the values of democracy,
              </p>
            </div>
            <div className="lg:w-1/12 px-3" />
          </div>
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-full px-3" style={{ height: "500px" }} />
          </div>
        </div>
      </section>
      <section className="section py-[100px]">
        <div className="mx-auto w-full max-w-6xl px-4 demo">
          <div className="-mx-3 flex flex-wrap">
            <div className="lg:w-1/12 px-3" />
            <div className="lg:w-10/12 main-title px-3">
              <h2>
                Frequently Asked Questions
              </h2>
              <p>
                A cooperative is an autonomous association of persons united voluntarily to meet their common economic, social, and cultural needs and aspirations through a jointly-owned and democratically-controlled enterprise. Cooperatives are based on the values of democracy,
              </p>
            </div>
            <div className="lg:w-1/12 px-3" />
          </div>
          <FaqAccordion id="hosting-tools">
            <FaqItem title={"What is a cooperative association?"}>
              <p>
                A cooperative (also known as co-operative, co-op, or coop) is "an autonomous association of persons united voluntarily to meet their common economic, social, and cultural needs and aspirationsthrough a jointly-owned enterprise". Cooperatives are democratically owned by their members, with each member having one vote in electing the board of directors. Cooperatives may include:
              </p>
              <ul>
                <li>
                  businesses owned and managed by the people who use their services (a consumer cooperative)
                </li>
                <li>
                  organizations managed by the people who work there (worker cooperatives)
                </li>
                <li>
                  multi-stakeholder or hybrid cooperatives that share ownership between different stakeholder groups. For example, care cooperatives where ownership is shared between both care-givers and receivers. Stakeholders might also include non-profits or investors.
                </li>
                <li>
                  second- and third-tier cooperatives whose members are other cooperatives
                </li>
                <li>
                  platform cooperatives that use a cooperatively owned and governed website, mobile app or a protocol to facilitate the sale of goods and services.
                </li>
              </ul>
            </FaqItem>
            <FaqItem title={"How is a coop different from other businesses?"}>
              <p>
                A cooperative is a specialized form of business. Having more in common with a traditional business than, say, a nonprofit organization, a cooperative distinguishes itself by a member ownership, benefits, and control model which puts power in the hands of the customers rather than a single owner or small group of partners.
              </p>
            </FaqItem>
            <FaqItem title={"Who owns and operates a cooperative?"}>
              <p>
                Traditional businesses concentrate the power of ownership in a single individual or sometimes a small group of partners. This idea is turned completely on its head with the cooperative model, where every customer is a member and every member a part owner. Cooperative member owners share equally in control of the organization. They meet regularly to analyze operations reports and elect members from among themselves to a board that hires administrators to tend to day-to-day operations.
              </p>
              <p>
                It would be hasty to equate cooperative members directly to shareholders in a traditional company. A single person can seize control of a stock-issuing company by buying a majority of shares, thus gaining superior voting power. With a cooperative, no member can buy or control the share of another. Each member has equal voting power and decisions must be made in conjunction with the wishes of the majority. Power truly rests in the hands of lowest common denominator -- the customer.
              </p>
            </FaqItem>
            <FaqItem title={"What are the 7 guiding principles of a cooperative?"}>
              <p>
                Cooperatives around the world operate according to the same set of core principles and values, adopted by the International Co-operative Alliance. Cooperatives trace the roots of these principles to the first modern cooperative founded in Rochdale, England in 1844. These principles are a key reason that America’s electric cooperatives operate differently from other electric utilities, putting the needs of their members first.
              </p>
              <ul>
                <li>
                  Open and Voluntary Membership
                </li>
                <li>
                  Democratic Member Control
                </li>
                <li>
                  Members' Economic Participation
                </li>
                <li>
                  Autonomy and Independence
                </li>
                <li>
                  Education, Training, and Information
                </li>
                <li>
                  Cooperation Among Cooperatives
                </li>
                <li>
                  Concern for Community
                </li>
              </ul>
            </FaqItem>
            <FaqItem title={"What is the difference between a collective and a cooperative?"}>
              <p>
                A collective is an overarching term for any group of legal entities working together because of some shared goal or interest. A cooperative, on the other hand, is a collective specifically formed for mutual benefit, generally of an economic type, such as making money or saving money by working together.
              </p>
            </FaqItem>
            <FaqItem title={"What are the different types of cooperatives?"}>
              <p>
                Cooperatives span many different activities and services from childcare to transportation, farming to solar energy, financial services to purchasing school supplies. Cooperatives are owned by their members, which could be consumers, producers/farmers, workers, businesses or organizations, municipalities, and other co-ops.
              </p>
              <p>
                Here we define cooperatives by type of membership, or more simply, who owns the cooperative.
              </p>
              <h4>
                1. Consumer Cooperatives
              </h4>
              <p>
                Consumer cooperatives are owned by members who use the co-op to purchase the goods or services that they need. By combining member demand, the co-op can provide better availability, selection, pricing, or delivery of products or services to individual consumers. The model is used in many sectors and includes credit unions, grocery co-ops, telephone and electrical distribution, housing and childcare.
              </p>
              <h4>
                2. Worker Cooperatives
              </h4>
              <p>
                Worker cooperatives are businesses that are owned by their workers. Ownership allows the worker-members to control the operations and strategic direction of the business and to directly benefit from the business’s success. Profit distribution to worker owners is based on some combination of job position, hours worked, seniority, and salary. Worker cooperatives are found in a wide variety of industries.
              </p>
              <h4>
                3. Producer Cooperatives
              </h4>
              <p>
                Producer cooperatives are owned by people who produce similar types of goods or services. The members use the cooperative to more effectively negotiate prices and to access larger markets. The cooperative can further process member products to add value and increase producer returns. Some producer cooperatives also pool member demand for production inputs to obtain better pricing for those inputs. Many agricultural cooperatives provide both types of services to their members.
              </p>
              <h4>
                4. Purchasing or Shared Cooperatives
              </h4>
              <p>
                Purchasing cooperatives combine member demand to achieve better pricing, availability, and delivery of products or services. The members of purchasing cooperatives are businesses or organizations, rather than individual consumers, that use the cooperative to more efficiently manage their operations. Purchasing co-ops are used by hospitals, independent retail stores, farm supply cooperatives and educational institutions for cost-effective wholesale purchases. /p&gt;
                <h4>
                  Multi-Stakeholder Cooperatives
                </h4>
                <p>
                  Also referred to as hybrid or solidarity model cooperatives, multi-stakeholder cooperatives are owned by two or more types of members who have different roles and interests in an enterprise that more broadly benefits them all. Member classes may include consumers (either individuals or businesses), producers, workers, or investors.
                </p>
              </p>
            </FaqItem>
          </FaqAccordion>
        </div>
      </section>
    </>
  );
}
