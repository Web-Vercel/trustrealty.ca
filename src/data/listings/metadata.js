const site = "https://www.trustrealty.ca";

export function listingMetadata(listing) {
  if (listing) {
    return {
      title: listing.seo?.title ?? `${listing.title} | Trust Realty`,
      description: listing.seo?.description ?? listing.shortDescription,
      url: `${site}/listings/${listing.slug}`,
      image: listing.image ? new URL(listing.image, site).href : "",
    };
  }

  return {
    title: "Current Listings | Trust Realty",
    description: "Explore residential, commercial real estate, and business acquisition opportunities in British Columbia with Trust Realty.",
    url: `${site}/listings`,
    image: `${site}/assets/current-listings-social.jpg`,
  };
}
