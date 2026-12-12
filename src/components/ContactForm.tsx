"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

/**
 * The legacy form posted to "#" (nowhere). This composes a mailto: to
 * contact@webhosting.coop from the same fields instead.
 */
export default function ContactForm() {
  const [fields, setFields] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    comment: "",
  });

  const set =
    (name: keyof typeof fields) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) =>
      setFields((v) => ({ ...v, [name]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Website contact from ${fields.firstname} ${fields.lastname}`.trim();
    const body = [
      `Name: ${fields.firstname} ${fields.lastname}`,
      `E-mail: ${fields.email}`,
      `Phone: ${fields.phone}`,
      "",
      fields.comment,
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={onSubmit} acceptCharset="utf-8">
      <div style={{ padding: "5px" }}>
        <div className="-mx-3 flex flex-wrap">
          <div className="w-full px-3 sm:w-1/2">
            <label className="sr-only" htmlFor="contact-firstname">
              First name
            </label>
            <input
              className="form-control"
              id="contact-firstname"
              name="firstname"
              autoComplete="given-name"
              placeholder="First name"
              type="text"
              required
              value={fields.firstname}
              onChange={set("firstname")}
            />
          </div>
          <div className="w-full px-3 sm:w-1/2">
            <label className="sr-only" htmlFor="contact-lastname">
              Last name
            </label>
            <input
              className="form-control"
              id="contact-lastname"
              name="lastname"
              autoComplete="family-name"
              placeholder="Last name"
              type="text"
              required
              value={fields.lastname}
              onChange={set("lastname")}
            />
          </div>
        </div>
        <div className="-mx-3 flex flex-wrap">
          <div className="w-full px-3">
            <label className="sr-only" htmlFor="contact-email">
              E-mail
            </label>
            <input
              className="form-control"
              id="contact-email"
              name="email"
              autoComplete="email"
              placeholder="E-mail"
              type="email"
              required
              value={fields.email}
              onChange={set("email")}
            />
          </div>
        </div>
        <div className="-mx-3 flex flex-wrap">
          <div className="w-full px-3">
            <label className="sr-only" htmlFor="contact-phone">
              Phone Number
            </label>
            <input
              className="form-control"
              id="contact-phone"
              name="phone"
              autoComplete="tel"
              placeholder="Phone Number"
              type="tel"
              required
              value={fields.phone}
              onChange={set("phone")}
            />
          </div>
        </div>
        <div className="-mx-3 flex flex-wrap">
          <div className="w-full px-3">
            <label className="sr-only" htmlFor="contact-comment">
              Message
            </label>
            <textarea
              style={{ resize: "vertical" }}
              className="form-control"
              id="contact-comment"
              placeholder="Message..."
              rows={6}
              name="comment"
              required
              value={fields.comment}
              onChange={set("comment")}
            />
          </div>
        </div>
      </div>
      <div style={{ float: "right" }}>
        <input type="submit" className="btn btn-contrast rounded" value="Send Message" />
      </div>
      <p className="clear-both pt-3 text-sm text-muted">
        Sending opens your email program with a message addressed to{" "}
        {CONTACT_EMAIL}.
      </p>
    </form>
  );
}
