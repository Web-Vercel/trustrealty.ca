import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../App";
import { listingLabel } from "../data/listings/translations";
import { contact as siteContact } from "../data/siteContent";
import { sendContact } from "../services/contactService";

const acknowledgement = "I understand that confidential information may only be released to qualified prospective purchasers following the execution of a Non-Disclosure Agreement.";
const buyerTypes = [
  "Aggregate Producer", "Construction Company", "Infrastructure Contractor",
  "Building Materials Supplier", "Private Investor", "Real Estate Broker / Advisor", "Other",
];
const fields = [
  { label: "Full Name", name: "name", autoComplete: "name", required: true },
  { label: "Company Name", name: "company", autoComplete: "organization" },
  { label: "Email Address", name: "email", autoComplete: "email", type: "email", required: true },
  { label: "Phone Number", name: "phone", autoComplete: "tel", type: "tel" },
];
const inputStyle = "mt-2 w-full rounded-md border border-slate-300 bg-white p-3 font-normal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export default function ListingEnquiry({ listing }) {
  const { lang } = useLanguage();
  const t = (label) => listingLabel(lang, label);
  const [status, setStatus] = useState("");
  const contact = listing.contactInformation ?? siteContact;
  const emailHref = `mailto:${contact.email}?subject=${encodeURIComponent(`${t("Listing enquiry")} — ${listing.id}`)}`;
  const confidential = Boolean(listing.confidentiality);
  const heading = confidential ? "Request Confidential Information" : "Request Information";

  async function submit(event) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    if (payload.botcheck) return;
    delete payload.botcheck;
    for (const key of Object.keys(payload)) payload[key] = payload[key].trim();
    if (!form.checkValidity() || !payload.name || !payload.message || !buyerTypes.includes(payload.buyer_type) || (confidential && !payload.nda_acknowledgement)) {
      setStatus("invalid");
      (form.querySelector(":invalid") ?? form.elements.namedItem(!payload.name ? "name" : "message"))?.focus();
      return;
    }
    setStatus("sending");
    try {
      await sendContact({ ...payload, listing_reference: listing.id });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return <section id="listing-enquiry" className="scroll-mt-24 bg-[#F3F4F5] py-12 sm:py-16" aria-labelledby="listing-enquiry-title">
    <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <h2 id="listing-enquiry-title" className="font-display text-3xl font-bold text-[#102B40] sm:text-4xl">{t(heading)}</h2>
        <p className="mt-4 max-w-md leading-7 text-[#293138]">{t("Qualified prospective purchasers are invited to contact the listing representative to discuss this opportunity and request further information.")}</p>
        <address id="listing-representative" className="mt-8 scroll-mt-24 break-words border-l-2 border-[#BDA477] pl-5 not-italic leading-7 text-[#293138]">
          <p className="text-lg font-bold text-[#102B40]">{contact.name}</p>
          <p>{t("REALTOR®")}</p>
          <p>{contact.brokerage}</p>
          <a className="mt-3 block underline underline-offset-4" href={contact.phoneHref}>{contact.phoneHref === siteContact.phoneHref ? "+1 604-355-9763" : contact.phoneDisplay}</a>
          <a className="block underline underline-offset-4" href={emailHref}>{contact.email}</a>
          <a className="block underline underline-offset-4" href="https://trustrealty.ca">trustrealty.ca</a>
        </address>
      </div>
      <form onSubmit={submit} noValidate aria-busy={status === "sending"} className="card grid gap-5 sm:grid-cols-2">
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {fields.map(({ label, ...props }) => <label key={props.name} className="text-sm font-semibold">{t(label)}
          <input {...props} maxLength={160} className={inputStyle} />
        </label>)}
        <label className="text-sm font-semibold sm:col-span-2">{t("Buyer Type")}
          <select required name="buyer_type" defaultValue="" className={inputStyle}>
            <option disabled value="">{t("Select buyer type")}</option>
            {buyerTypes.map((type) => <option key={type} value={type}>{t(type)}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold sm:col-span-2">{t("Message")}
          <textarea required name="message" rows={4} maxLength={3000} className={inputStyle} />
        </label>
        {confidential && <label className="flex items-start gap-3 text-sm leading-6 text-slate-700 sm:col-span-2">
          <input required name="nda_acknowledgement" value="Yes" type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-ink" />{t(acknowledgement)}
        </label>}
        <p className="text-xs leading-5 text-slate-600 sm:col-span-2">{t("See how we handle enquiry information in our ")}<Link className="underline underline-offset-4" to="/privacy">{t("Privacy Policy")}</Link>{lang === "en" ? "." : t("privacy notice ending")}</p>
        {listing.status === "Draft" && <p className="text-sm text-slate-700 sm:col-span-2">{t("Draft preview. Submitting this form sends a real enquiry.")}</p>}
        <div className="sm:col-span-2">
          <button type="submit" disabled={status === "sending"} className="btn-dark disabled:cursor-wait disabled:opacity-60">{t(status === "sending" ? "Sending…" : "Request Information")}</button>
          <div aria-live="polite">
            {status === "sent" && <p className="mt-3 text-sm text-green-800">{t("Your enquiry has been submitted.")}</p>}
            {status === "invalid" && <p className="mt-3 text-sm text-red-800">{t("Please complete the required fields and check your email address.")}</p>}
            {status === "error" && <p className="mt-3 text-sm text-red-800">{t("We couldn’t submit your enquiry. Please try again or ")}<a className="underline" href={emailHref}>{t("email the listing representative")}</a>{t(".")}</p>}
          </div>
        </div>
      </form>
    </div>
  </section>;
}
