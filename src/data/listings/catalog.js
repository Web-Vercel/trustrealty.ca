import { draftListings, publicListings } from "virtual:listing-catalogue";

export const listings = [...draftListings.filter((listing) => listing.status === "Draft"), ...publicListings];
export const categories = ["All Listings", "Residential", "Commercial", "Business Opportunities"];
