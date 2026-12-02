import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { useLanguage } from "../App";
import { listingCount, listingLabel, localizeListing } from "../data/listings/translations";
import ListingMetadata from "../components/ListingMetadata";
import { categories, listings } from "../data/listings/catalog";

export default function CurrentListings() {
  const { lang } = useLanguage();
  const t = (label) => listingLabel(lang, label);
  const [category, setCategory] = useState(categories[0]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  const filtered = category === categories[0]
    ? listings
    : listings.filter((listing) => listing.categories.includes(category));

  return <>
    <ListingMetadata lang={lang} />
    <section className="bg-[#102B40] py-14 text-white sm:py-20">
      <div className="wrap">
        <div className="mb-5 h-0.5 w-14 bg-[#BDA477]" aria-hidden="true" />
        <h1 className="font-display text-4xl font-bold sm:text-6xl">{t("Current Listings")}</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
          {t("Explore residential properties, commercial real estate, and business acquisition opportunities in British Columbia.")}
        </p>
      </div>
    </section>
    <section className="bg-[#F3F4F5] py-10 sm:py-14">
      <div className="wrap">
        <div role="group" aria-label={t("Listing categories")} className="flex flex-wrap gap-2">
          {categories.map((option) => <button key={option} type="button" aria-pressed={category === option}
            onClick={() => setCategory(option)}
            className={`rounded-md border px-4 py-2.5 text-sm font-semibold ${category === option ? "border-[#102B40] bg-[#102B40] text-white" : "border-slate-300 bg-white text-[#293138] hover:border-[#102B40]"}`}>
            {t(option)}
          </button>)}
        </div>
        <p aria-live="polite" className="mb-5 mt-7 text-sm text-slate-600">
          {listingCount(lang, filtered.length)}
        </p>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((entry) => localizeListing(entry, lang)).map((listing) => <article key={listing.id} className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            {listing.image && <figure className="relative">
              <img src={listing.image} alt={listing.imageAltText} className={listing.showFullImage ? "block h-auto w-full" : "aspect-video w-full object-cover"} />
              {listing.imageCaption && <figcaption className="absolute bottom-2 right-2 rounded bg-[#102B40]/95 px-2 py-1 text-[11px] text-white">{listing.imageCaption}</figcaption>}
            </figure>}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex flex-wrap gap-2">
                {listing.confidentiality && <span className="rounded bg-[#F2EADC] px-2.5 py-1 text-xs font-semibold text-[#102B40]">{listing.confidentiality}</span>}
                {listing.status !== "Active" && <span className="rounded bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">{t(listing.status === "Draft" ? "Draft preview" : listing.status)}</span>}
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-600">{listing.categories.map(t).join(" / ")}</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#102B40]">{listing.title}</h2>
              <p className="mt-3 flex items-start gap-2 text-sm text-slate-600"><MapPin aria-hidden="true" size={16} className="shrink-0" />{listing.location}</p>
              <p className="mt-4 font-bold text-[#102B40]">{listing.price}</p>
              <p className="mb-5 mt-2 text-sm leading-6 text-[#293138]">{listing.shortDescription}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                <p className="text-xs font-semibold text-slate-600">{t("Listing Reference")} · {listing.id}</p>
                <Link className="btn-dark gap-2" to={`/listings/${listing.slug}`}>{t("View Opportunity")} <ArrowRight aria-hidden="true" size={16} /></Link>
              </div>
            </div>
          </article>)}
        </div>
        {filtered.length === 0 && <p className="rounded-xl border border-slate-200 bg-white p-6 text-slate-700">{t("There are currently no listings in this category.")}</p>}
        {(category === categories[0] || category === "Residential") &&
          <Link className="mt-8 inline-flex items-center gap-2 font-semibold text-[#102B40] underline underline-offset-4" to="/residential">
            {t("Browse selected residential projects")} <ArrowRight aria-hidden="true" size={16} />
          </Link>}
      </div>
    </section>
  </>;
}
