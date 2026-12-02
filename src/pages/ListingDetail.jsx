import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Building2, Check, ClipboardCheck, Layers3, MapPin, Mountain, TrendingUp } from "lucide-react";
import { useLanguage } from "../App";
import { listingLabel, localizeListing } from "../data/listings/translations";
import ListingMetadata from "../components/ListingMetadata";
import ListingEnquiry from "../components/ListingEnquiry";
import { listings } from "../data/listings/catalog";
import NotFound from "./NotFound";

const highlightIcons = [Mountain, Layers3, MapPin, Building2, TrendingUp, ClipboardCheck];
const heading = "font-display text-3xl font-bold text-[#102B40] sm:text-4xl";

export default function ListingDetail() {
  const { lang } = useLanguage();
  const t = (label) => listingLabel(lang, label);
  const { slug } = useParams();
  const entry = listings.find((entry) => entry.slug === slug);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [slug]);
  if (!entry) return <NotFound />;
  const listing = localizeListing(entry, lang);
  const showFullImage = listing.image && listing.showFullImage;

  return <div className="text-[#293138]">
    <ListingMetadata listing={listing} />
    <section className="relative isolate overflow-hidden bg-[#102B40] text-white">
      {listing.image && !showFullImage && <>
        <img src={listing.image} alt={listing.imageAltText} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102B40]/95 via-[#102B40]/80 to-[#102B40]/50" />
      </>}
      <div className={showFullImage ? "wrap grid items-center gap-6 py-10 lg:grid-cols-2 lg:gap-10 lg:py-12" : "wrap"}>
        <div className={showFullImage ? "min-w-0" : "min-h-[28rem] py-10 sm:min-h-[34rem] sm:py-16 flex flex-col items-start justify-center"}>
          <Link to="/listings" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white hover:underline"><ArrowLeft aria-hidden="true" size={16} /> {t("Current Listings")}</Link>
          {listing.status === "Draft" && <span className="mb-4 rounded bg-white/15 px-2.5 py-1 text-xs font-semibold">{t("Draft preview")}</span>}
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#EDD7AF]">{listing.heroLabel ?? listing.categories.map(t).join(" / ")}</p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold leading-tight sm:text-6xl">{listing.title}</h1>
          <p className="mt-5 flex items-center gap-2 text-slate-100"><MapPin aria-hidden="true" size={18} />{listing.location}</p>
          <p className="mt-2 text-sm text-slate-200">{t("Listing Reference")} · {listing.id}</p>
          <p className="mt-4 text-xl font-bold text-[#EDD7AF]">{listing.price}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#listing-enquiry" className="btn bg-[#EDD7AF] text-[#102B40] hover:bg-[#F7E8CE]">{t(listing.confidentiality ? "Request Confidential Information" : "Request Information")}</a>
            <a href="#listing-representative" className="btn border border-white bg-[#102B40]/60 text-white hover:bg-[#102B40]">{t("Contact Listing Representative")}</a>
          </div>
          {listing.imageCaption && <p className="mt-6 text-xs text-slate-100">{listing.imageCaption}{listing.imageSource && <> · <a className="underline underline-offset-2" href={listing.imageSource}>{listing.imageCredit}</a></>}</p>}
        </div>
        {showFullImage && <img src={listing.image} alt={listing.imageAltText} fetchPriority="high" className="block h-auto w-full rounded-xl" />}
      </div>
    </section>
    {listing.summary && <section aria-label={t("Opportunity Summary")} className="bg-[#F3F4F5] py-5 sm:py-7">
      <dl className="wrap grid grid-cols-2 gap-3 md:grid-cols-4">
        {Object.entries(listing.summary).map(([label, value]) => <div key={label} className="rounded-lg border border-slate-200 bg-white p-3 sm:p-5">
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">{label}</dt><dd className="mt-2 text-sm font-bold text-[#102B40] sm:text-base">{value}</dd>
        </div>)}
      </dl>
    </section>}
    <div className="wrap space-y-12 py-12 sm:space-y-16 sm:py-16">
      <section>
        <h2 className={heading}>{t("Opportunity Overview")}</h2>
        {(listing.fullDescription ?? [listing.shortDescription]).map((paragraph) => <p key={paragraph} className="mt-4 max-w-3xl leading-7">{paragraph}</p>)}
      </section>
      {listing.highlights?.length > 0 && <section>
        <h2 className={heading}>{t("Investment Highlights")}</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {listing.highlights.map((highlight, index) => {
            const Icon = highlightIcons[index % highlightIcons.length];
            return <li key={highlight} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-[#F3F4F5] p-5 text-sm leading-6">
              <Icon aria-hidden="true" size={22} className="shrink-0 text-[#102B40]" />{highlight}
            </li>;
          })}
        </ul>
      </section>}
      {listing.targetBuyers?.length > 0 && <section className="border-y border-slate-200 py-8">
        <h2 className={heading}>{t("Potential Purchasers")}</h2>
        <p className="mt-4">{t("This opportunity may be of interest to:")}</p>
        <ul className="mt-5 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {listing.targetBuyers.map((buyer) => <li key={buyer} className="flex items-center gap-2"><Check aria-hidden="true" size={17} className="shrink-0 text-[#102B40]" />{buyer}</li>)}
        </ul>
      </section>}
      {(listing.transactionType || listing.confidentialInformation) && <div className="grid gap-8 md:grid-cols-2">
        {listing.transactionType && <section><h2 className={heading}>{t("Transaction Structure")}</h2><p className="mt-4 leading-7">{listing.transactionType}</p></section>}
        {listing.confidentialInformation && <section><h2 className={heading}>{t("Confidential Information")}</h2><p className="mt-4 leading-7">{listing.confidentialInformation}</p></section>}
      </div>}
      {listing.process?.length > 0 && <section>
        <h2 className={heading}>{t("Acquisition Process")}</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-5">
          {listing.process.map((step, index) => <li key={step} className="flex items-start gap-3 border-l-2 border-[#BDA477] pl-4 md:block md:border-l-0 md:border-t-2 md:pl-0 md:pt-4">
            <span aria-hidden="true" className="font-display text-2xl font-bold text-[#102B40]">{String(index + 1).padStart(2, "0")}</span>
            <p className="pt-1 text-sm font-semibold leading-6">{step}</p>
          </li>)}
        </ol>
      </section>}
    </div>
    <ListingEnquiry listing={listing} />
    {listing.disclaimer && <aside className="wrap py-8 text-sm leading-6 text-slate-600" aria-label={t("Disclaimer")}>{listing.disclaimer}</aside>}
  </div>;
}
