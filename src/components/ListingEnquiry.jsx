import { useState } from "react";
import { Link } from "react-router-dom";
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
  const [status, setStatus] = useState("");
  const contact = listing.contactInformation ?? siteContact;
  const emailHref = `mailto:${contact.email}?subject=${encodeURIComponent(`Listing enquiry — ${listing.id}`)}`;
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
    if (!payload.name || !payload.message || !buyerTypes.includes(payload.buyer_type) || (confidential && !payload.nda_acknowledgement)) {
      setStatus("invalid");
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
        <h2 id="listing-enquiry-title" className="font-display text-3xl font-bold text-[#102B40] sm:text-4xl">{heading}</h2>
        <p className="mt-4 max-w-md leading-7 text-[#293138]">Qualified prospective purchasers are invited to contact the listing representative to discuss this opportunity and request further information.</p>
        <address id="listing-representative" className="mt-8 scroll-mt-24 break-words border-l-2 border-[#BDA477] pl-5 not-italic leading-7 text-[#293138]">
          <p className="text-lg font-bold text-[#102B40]">{contact.name}</p>
          <p>REALTOR®</p>
          <p>{contact.brokerage}</p>
          <a className="mt-3 block underline underline-offset-4" href={contact.phoneHref}>{contact.phoneHref === siteContact.phoneHref ? "+1 604-355-9763" : contact.phoneDisplay}</a>
          <a className="block underline underline-offset-4" href={emailHref}>{contact.email}</a>
          <a className="block underline underline-offset-4" href="https://trustrealty.ca">trustrealty.ca</a>
        </address>
      </div>
      <form onSubmit={submit} aria-busy={status === "sending"} className="card grid gap-5 sm:grid-cols-2">
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {fields.map(({ label, ...props }) => <label key={props.name} className="text-sm font-semibold">{label}
          <input {...props} maxLength={160} className={inputStyle} />
        </label>)}
        <label className="text-sm font-semibold sm:col-span-2">Buyer Type
          <select required name="buyer_type" defaultValue="" className={inputStyle}>
            <option disabled value="">Select buyer type</option>
            {buyerTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold sm:col-span-2">Message
          <textarea required name="message" rows={4} maxLength={3000} className={inputStyle} />
        </label>
        {confidential && <label className="flex items-start gap-3 text-sm leading-6 text-slate-700 sm:col-span-2">
          <input required name="nda_acknowledgement" value="Yes" type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-ink" />{acknowledgement}
        </label>}
        <p className="text-xs leading-5 text-slate-600 sm:col-span-2">See how we handle enquiry information in our <Link className="underline underline-offset-4" to="/privacy">Privacy Policy</Link>.</p>
        {listing.status === "Draft" && <p className="text-sm text-slate-700 sm:col-span-2">Draft preview. Submitting this form sends a real enquiry.</p>}
        <div className="sm:col-span-2">
          <button type="submit" disabled={status === "sending"} className="btn-dark disabled:cursor-wait disabled:opacity-60">{status === "sending" ? "Sending…" : "Request Information"}</button>
          <div aria-live="polite">
            {status === "sent" && <p className="mt-3 text-sm text-green-800">Your enquiry has been submitted.</p>}
            {status === "invalid" && <p className="mt-3 text-sm text-red-800">Please complete the required fields.</p>}
            {status === "error" && <p className="mt-3 text-sm text-red-800">We couldn’t submit your enquiry. Please try again or <a className="underline" href={emailHref}>email the listing representative</a>.</p>}
          </div>
        </div>
      </form>
    </div>
  </section>;
}
