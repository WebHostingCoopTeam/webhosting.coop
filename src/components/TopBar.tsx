import Link from "next/link";
import Icon from "./Icon";
import { DASHBOARD_LOGIN_URL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export default function TopBar() {
  return (
    <section className="bg-primary-deep text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm">
        <ul className="m-0 list-none p-0">
          <li>
            <Link
              href="/about-coop"
              title="WebHosting.coop Membership"
              className="text-primary-100 no-underline hover:text-white hover:underline"
            >
              What is a Cooperative
            </Link>
          </li>
        </ul>
        <ul className="m-0 flex list-none items-center gap-4 p-0">
          <li>
            <Icon name="phone" />{" "}
            <a
              href={PHONE_HREF}
              className="text-primary-100 no-underline hover:text-white hover:underline"
            >
              {PHONE_DISPLAY}
            </a>
          </li>
          <li>
            <a
              href={DASHBOARD_LOGIN_URL}
              className="btn btn-contrast btn-top rounded"
            >
              Login <Icon name="sign-in" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
