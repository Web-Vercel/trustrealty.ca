import { useEffect } from "react";
import { listingMetadata } from "../data/listings/metadata";

export default function ListingMetadata({ listing }) {
  useEffect(() => {
    const metadata = listingMetadata(listing);
    const previousTitle = document.title;
    document.title = metadata.title;
    const tags = [
      ["link", "rel", "canonical", "href", metadata.url],
      ["meta", "name", "description", "content", metadata.description],
      ["meta", "property", "og:title", "content", metadata.title],
      ["meta", "property", "og:description", "content", metadata.description],
      ["meta", "property", "og:url", "content", metadata.url],
      ["meta", "property", "og:image", "content", !listing || listing.published ? metadata.image : ""],
      ["meta", "name", "robots", "content", import.meta.env.DEV ? "noindex, nofollow" : ""],
    ];
    const restore = tags.map(([type, key, name, attr, value]) => {
      const previous = document.head.querySelector(`${type}[${key}="${name}"]`);
      const element = document.createElement(type);
      element.setAttribute(key, name);
      element.setAttribute(attr, value);
      previous?.remove();
      if (value) document.head.append(element);
      return () => {
        element.remove();
        if (previous) document.head.append(previous);
      };
    });
    return () => {
      document.title = previousTitle;
      restore.forEach((reset) => reset());
    };
  }, [listing]);

  return null;
}
