import type { RefObject } from "react";

import type { SalesNavigatorResult } from "../../types/SalesNavigator";
import SalesNavigatorResultCard from "./SalesNavigatorResultsCard";

type Props = {
  results: SalesNavigatorResult[];
  loading?: boolean;
  emptyMessage?: string;
  listRef?: RefObject<HTMLElement | null>;
};

const SalesNavigatorResults = ({
  results = [],
  loading = false,
  emptyMessage = "Brak wyników",
  listRef,
}: Props) => {

  if (loading) {
    return (
      <div
        className="
          sales-navigator-results
          sales-navigator-results--loading
        "
        role="status"
        aria-live="polite"
      >
        Ładowanie wyników...
      </div>
    );
  }

  if (!results.length) {
    return (
      <div
        className="
          sales-navigator-results
          sales-navigator-results--empty
        "
        role="status"
      >
        {emptyMessage}
      </div>
    );
  }

  return (
    <section
      ref={listRef}
      className="sales-navigator-results"
      aria-labelledby="search-results-heading"
    >
      <h2
        className="
          h2-header
          uppercase
          text-font-light
          sales-navigator-results__title
        "
        id="search-results-heading"
      >
        Wyniki wyszukiwania ({results.length})
      </h2>

      <div className="
        sales-navigator-results
        grid
        grid--1-col
        grid--2-col-tablet-down
        grid--3-col-desktop
        padding-top-standard
      ">
        {results.map((item) => (
          <SalesNavigatorResultCard
            key={item.id}
            item={item}
          />
        ))}
      </div>
    </section>
  );
};

export default SalesNavigatorResults;