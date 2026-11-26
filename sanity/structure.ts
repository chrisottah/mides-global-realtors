import type { StructureResolver } from "sanity/structure";

/** The menu Anu sees at /admin. */
export const structure: StructureResolver = (S) => {
  const list = (title: string, filter: string) =>
    S.listItem()
      .title(title)
      .id(title.toLowerCase().replace(/\W+/g, "-"))
      .child(
        S.documentList()
          .title(title)
          .schemaType("property")
          .apiVersion("2024-04-01")
          .filter(`_type == "property" && ${filter}`)
          .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
      );

  return S.list()
    .title("Properties")
    .items([
      S.documentTypeListItem("property").title("All properties"),
      S.divider(),
      list("On the homepage", `featured == true && status != "sold"`),
      list("Available", `status == "available"`),
      list("Pending", `status == "pending"`),
      list("Sold", `status == "sold"`),
    ]);
};
