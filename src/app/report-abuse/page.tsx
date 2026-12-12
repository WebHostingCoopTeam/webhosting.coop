import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import SubBanner from "@/components/SubBanner";

export const metadata: Metadata = pageMetadata({
  "title": "Report Abuse",
  "keywords": "report abuse, abuse, webhosting.coop",
  "description": "Report abuse involving a WebHosting.coop account or service: email contact@webhosting.coop or call 855.512.2667.",
  "path": "/report-abuse/",
  "ogTitle": "Report Abuse",
  "ogDescription": "Report abuse involving a WebHosting.coop account or service.",
  "ogImage": "https://webhosting.coop/images/facebook-share.png"
});

export default function ReportAbusePage() {
  return (
    <>
      <SubBanner title="Report Abuse" />
      <div className="top-bg" />
      <section className="section py-[50px]">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="-mx-3 flex flex-wrap">
            <div className="w-full px-3 lg:w-8/12 lg:ml-2/12 text-center">
              <h2>Report Abuse</h2>
              <p>
                To report abuse involving a WebHosting.coop account or
                service, email us with the details (including any relevant
                URLs, headers, or timestamps) and we will investigate.
              </p>
              <p>
                <a
                  className="btn btn-contrast rounded"
                  href="mailto:contact@webhosting.coop?subject=Abuse%20Report"
                >
                  Email an abuse report
                </a>
              </p>
              <p>
                You can also reach us at{" "}
                <a href="mailto:contact@webhosting.coop">contact@webhosting.coop</a>{" "}
                or by phone at <a href="tel:8555122667">855.512.2667</a>.
                Members can also sign in via the{" "}
                <a href="https://dashboard.webhosting.coop/index.php/login">
                  member dashboard
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
