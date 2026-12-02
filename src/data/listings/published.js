export const publishedListings = [];

export const publicStatuses = ["Active", "Under Offer", "Sold"];
export const publicListings = publishedListings.filter(
  (listing) => listing.published && publicStatuses.includes(listing.status),
);
