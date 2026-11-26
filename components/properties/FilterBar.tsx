"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Search, ChevronDown } from "lucide-react";
import {
  TYPE_OPTIONS,
  CATEGORY_OPTIONS,
  STATUS_OPTIONS,
  SORT_OPTIONS,
  type PropertyFilters,
} from "@/lib/filterProperties";

type Option = { value: string; label: string };

function SelectCell({
  label,
  name,
  value,
  options,
}: {
  label: string;
  name: string;
  value: string;
  options: Option[];
}) {
  return (
    <label className="relative block bg-white px-4 py-3 transition-colors focus-within:bg-sand">
      <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
        {label}
      </span>
      <select
        name={name}
        defaultValue={value}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="mt-1 w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm font-medium outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute bottom-3.5 right-4 h-4 w-4 text-muted" />
    </label>
  );
}

export default function FilterBar({ values }: { values: PropertyFilters }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function apply(form: HTMLFormElement) {
    const data = new FormData(form);
    const params = new URLSearchParams();
    for (const [key, raw] of data.entries()) {
      const value = String(raw).trim();
      if (value && !(key === "sort" && value === "newest")) params.set(key, value);
    }
    const qs = params.toString();
    startTransition(() => {
      router.push(qs ? `/properties?${qs}` : "/properties", { scroll: false });
    });
  }

  return (
    <form
      // Remount when the URL changes so "Clear filters" resets every field
      key={JSON.stringify(values)}
      role="search"
      aria-busy={pending}
      onSubmit={(e) => {
        e.preventDefault();
        apply(e.currentTarget);
      }}
      className={`grid grid-cols-2 gap-px bg-line shadow-xl transition-opacity lg:grid-cols-[1.7fr_1fr_1fr_1fr_1fr_auto] ${
        pending ? "opacity-70" : ""
      }`}
    >
      <label className="col-span-2 block bg-white px-4 py-3 transition-colors focus-within:bg-sand lg:col-span-1">
        <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
          Location or keyword
        </span>
        <input
          type="text"
          name="q"
          defaultValue={values.q}
          placeholder="Lekki, Ikoyi, Ajah..."
          className="mt-1 w-full bg-transparent text-sm font-medium outline-none placeholder:text-muted/70"
        />
      </label>

      <SelectCell label="Type" name="type" value={values.type} options={TYPE_OPTIONS} />
      <SelectCell label="Category" name="category" value={values.category} options={CATEGORY_OPTIONS} />
      <SelectCell label="Status" name="status" value={values.status} options={STATUS_OPTIONS} />
      <SelectCell label="Sort by" name="sort" value={values.sort} options={SORT_OPTIONS} />

      <button
        type="submit"
        className="btn btn-primary col-span-2 rounded-none px-8 py-4 lg:col-span-1 lg:py-0"
      >
        <Search className="h-4 w-4" />
        Search
      </button>
    </form>
  );
}
