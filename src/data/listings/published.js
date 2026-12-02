export const publishedListings = [{
  id: "TR-C001",
  slug: "tr-c001",
  title: "Aggregate Quarry Acquisition Opportunity",
  categories: ["Commercial", "Business Opportunities"],
  location: "Interior British Columbia, Canada",
  price: "Price Upon Request",
  status: "Active",
  published: true,
  confidentiality: "Confidential Opportunity",
  shortDescription: "A confidential opportunity to acquire an established aggregate quarry asset in Interior British Columbia, serving the construction materials and infrastructure sectors.",
  image: "/assets/aggregate-quarry-bc-01.webp",
  imageAltText: "Illustrative photograph of a terraced aggregate quarry",
  imageCaption: "Illustrative quarry photograph",
  imageCredit: "Christian Holzner · Public domain",
  imageSource: "https://commons.wikimedia.org/wiki/File:Quarry.jpg",
  seo: {
    title: "Confidential Aggregate Quarry Acquisition Opportunity | Trust Realty",
    description: "Explore a confidential aggregate quarry acquisition opportunity in Interior British Columbia. Further information is available to qualified prospective purchasers.",
  },
  heroLabel: "Confidential Commercial Opportunity",
  summary: {
    "Asset Type": "Aggregate Quarry",
    Location: "Interior British Columbia",
    "Transaction Structure": "Asset Sale or Share Sale — TBD",
    "Information Access": "NDA Required",
  },
  fullDescription: [
    "A confidential opportunity to acquire an aggregate quarry asset in Interior British Columbia, targeting qualified purchasers in the construction materials, aggregate production, and infrastructure sectors.",
    "The opportunity may be suitable for established industry operators and strategic purchasers seeking to expand their presence in British Columbia.",
  ],
  highlights: [
    "Established quarry asset with reported operational history.",
    "Crushed rock and aggregate resource opportunity.",
    "Access to regional construction and infrastructure markets.",
    "Existing site infrastructure, subject to verification.",
    "Potential for operational expansion, subject to regulatory approvals and technical assessment.",
    "Flexible transaction structure, subject to seller approval.",
  ],
  targetBuyers: [
    "Aggregate Producers", "Construction Companies", "Infrastructure Contractors",
    "Concrete and Asphalt Producers", "Building Materials Suppliers", "Strategic Acquirers",
    "Qualified Private Investors",
  ],
  transactionType: "The proposed transaction structure has not yet been finalized. Both an asset sale and a share sale may be considered, subject to seller approval, mutually acceptable terms, and applicable legal and regulatory requirements.",
  confidentialInformation: "Detailed information regarding land tenure, resource estimates, permits, operational infrastructure, production capacity, and financial performance may be made available to qualified prospective purchasers following the execution of a Non-Disclosure Agreement (NDA).",
  process: [
    "Initial Expression of Interest", "Buyer Qualification", "Non-Disclosure Agreement",
    "Confidential Information Review and Site Visit", "Offer Submission and Due Diligence",
  ],
  disclaimer: "All information is preliminary and subject to independent verification. No representation or warranty is made as to its accuracy or completeness. Prospective purchasers are responsible for conducting their own legal, financial, environmental, technical, and regulatory due diligence. Any proposed transaction is subject to seller approval and applicable legal and regulatory requirements.",
}];

export const publicStatuses = ["Active", "Under Offer", "Sold"];
export const publicListings = publishedListings.filter(
  (listing) => listing.published && publicStatuses.includes(listing.status),
);
