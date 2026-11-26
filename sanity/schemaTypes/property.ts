import { defineArrayMember, defineField, defineType } from "sanity";

// NOTE: field names are used by the website (lib/sanity/index.ts). Don't rename them.

const naira = (n?: number) => (n ? `₦${n.toLocaleString("en-NG")}` : "No price");

export default defineType({
  name: "property",
  title: "Properties",
  type: "document",
  icon: () => "🏠",
  groups: [
    { name: "basics", title: "1. Basics", default: true },
    { name: "pricing", title: "2. Price" },
    { name: "details", title: "3. Details" },
    { name: "photos", title: "4. Photos" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Property title",
      type: "string",
      group: "basics",
      description: 'The headline visitors see, e.g. "4 Bedroom Duplex in Ajah".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      group: "basics",
      description: "Press Generate after typing the title. Don't change it once published, or shared links will break.",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      group: "basics",
      options: {
        list: [
          { title: "Available", value: "available" },
          { title: "Pending", value: "pending" },
          { title: "Sold", value: "sold" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "available",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Show on homepage",
      type: "boolean",
      group: "basics",
      description: "Turn on to feature this property. Sold properties are never featured.",
      initialValue: false,
    }),
    defineField({
      name: "type",
      title: "Property type",
      type: "string",
      group: "basics",
      options: {
        list: [
          { title: "Building / House", value: "building" },
          { title: "Land / Plot", value: "land" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "array",
      group: "basics",
      description: "Tick all that apply.",
      of: [defineArrayMember({ type: "string" })],
      options: {
        list: [
          { title: "Residential", value: "residential" },
          { title: "Commercial", value: "commercial" },
          { title: "Industrial", value: "industrial" },
        ],
      },
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      group: "basics",
      description: 'Include the area name so search finds it, e.g. "Thomas Estate, Ajah, Lagos".',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "priceType",
      title: "How should the price show?",
      type: "string",
      group: "pricing",
      options: {
        list: [
          { title: "One price", value: "fixed" },
          { title: "Price range", value: "range" },
          { title: "Contact for price", value: "on_request" },
        ],
        layout: "radio",
      },
      initialValue: "fixed",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "price",
      title: "Price (₦)",
      type: "number",
      group: "pricing",
      description: "Numbers only, no commas. 50 million is 50000000.",
      hidden: ({ document }) => document?.priceType !== "fixed",
      validation: (Rule) =>
        Rule.positive().custom((value, context) =>
          context.document?.priceType === "fixed" && !value ? "Enter the price" : true
        ),
    }),
    defineField({
      name: "priceFrom",
      title: "Price from (₦)",
      type: "number",
      group: "pricing",
      description: "Numbers only, no commas.",
      hidden: ({ document }) => document?.priceType !== "range",
      validation: (Rule) =>
        Rule.positive().custom((value, context) =>
          context.document?.priceType === "range" && !value ? "Enter the lowest price" : true
        ),
    }),
    defineField({
      name: "priceTo",
      title: "Price to (₦)",
      type: "number",
      group: "pricing",
      description: "Numbers only, no commas.",
      hidden: ({ document }) => document?.priceType !== "range",
      validation: (Rule) =>
        Rule.positive().custom((value, context) => {
          if (context.document?.priceType !== "range") return true;
          if (!value) return "Enter the highest price";
          const from = context.document?.priceFrom as number | undefined;
          return from && value < from ? "This must be higher than 'Price from'" : true;
        }),
    }),
    defineField({
      name: "priceDisplay",
      title: "Custom price text (optional)",
      type: "string",
      group: "pricing",
      description: 'Replaces the price on the website, e.g. "₦5,000,000 per plot". Usually leave empty.',
      hidden: ({ document }) => document?.priceType !== "fixed",
    }),

    defineField({
      name: "shortDescription",
      title: "Short summary",
      type: "string",
      group: "details",
      description: "One line shown on the property card (up to 120 characters).",
      validation: (Rule) => Rule.max(120),
    }),
    defineField({
      name: "description",
      title: "Full description",
      type: "text",
      rows: 8,
      group: "details",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "sizeType",
      title: "Size",
      type: "string",
      group: "details",
      options: {
        list: [
          { title: "One size", value: "single" },
          { title: "Size range", value: "range" },
          { title: "Don't show", value: "unspecified" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "single",
    }),
    defineField({
      name: "size",
      title: "Size",
      type: "string",
      group: "details",
      description: 'Include the unit, e.g. "350 sqm".',
      hidden: ({ document }) => document?.sizeType !== "single",
    }),
    defineField({
      name: "sizeFrom",
      title: "Size from (sqm)",
      type: "string",
      group: "details",
      description: "Number only, e.g. 200.",
      hidden: ({ document }) => document?.sizeType !== "range",
    }),
    defineField({
      name: "sizeTo",
      title: "Size to (sqm)",
      type: "string",
      group: "details",
      description: "Number only, e.g. 500.",
      hidden: ({ document }) => document?.sizeType !== "range",
    }),
    defineField({
      name: "bedrooms",
      title: "Bedrooms",
      type: "number",
      group: "details",
      hidden: ({ document }) => document?.type === "land",
      validation: (Rule) => Rule.integer().min(0),
    }),
    defineField({
      name: "bathrooms",
      title: "Bathrooms",
      type: "number",
      group: "details",
      hidden: ({ document }) => document?.type === "land",
      validation: (Rule) => Rule.integer().min(0),
    }),
    defineField({
      name: "features",
      title: "Key features",
      type: "array",
      group: "details",
      description: 'Type one feature and press Enter, e.g. "24-hour security".',
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),

    defineField({
      name: "images",
      title: "Photos",
      type: "array",
      group: "photos",
      description: "The first photo is the cover. Drag to reorder. Landscape photos look best.",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "caption",
              title: "Caption (optional)",
              type: "string",
              description: 'What the photo shows, e.g. "Living room".',
            }),
          ],
        }),
      ],
      validation: (Rule) => Rule.required().min(1).error("Add at least one photo"),
    }),

    defineField({
      name: "publishedAt",
      title: "Listing date",
      type: "datetime",
      group: "basics",
      description: "Filled in for you. Newest listings show first.",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  orderings: [
    { title: "Newest first", name: "dateDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: {
    select: {
      title: "title",
      location: "location",
      media: "images.0",
      status: "status",
      featured: "featured",
      priceType: "priceType",
      price: "price",
      priceFrom: "priceFrom",
    },
    prepare({ title, location, media, status, featured, priceType, price, priceFrom }) {
      const amount =
        priceType === "on_request"
          ? "Contact for price"
          : priceType === "range"
            ? `From ${naira(priceFrom)}`
            : naira(price);
      const state = status === "sold" ? "SOLD" : status === "pending" ? "Pending" : "Available";
      return {
        title: `${featured ? "★ " : ""}${title || "Untitled property"}`,
        subtitle: `${state} · ${amount} · ${location || "No location"}`,
        media,
      };
    },
  },
});
