import {
  useCallback,
  useEffect,
  useState,
  type BaseSyntheticEvent,
} from "react";
import clsx from "clsx";

import type { CardProps } from "../types/card";
import Card from "../component/card";
import FakeResultPageLoading from "../component/fakeResultPageLoading";

import mock1 from "../data/cards-set-1.json";
import mock2 from "../data/cards-set-2.json";
import mock3 from "../data/cards-set-3.json";
import { filtration } from "../utils/filtration";

export interface FilterOptions {
  types: string;
  tags: string[];
}

const ResultPage = () => {
  const [data, setData] = useState<CardProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDataSet, setSelectedDataSet] = useState<string>("");

  const [appliedFilterOptions, setAppliedFilterOptions] =
    useState<FilterOptions>({ types: "", tags: [] });

  const onFilterClick = useCallback(
    (title: keyof FilterOptions, filter: string) => {
      if (title === "types") {
        setAppliedFilterOptions({
          types: filter,
          tags: [],
        });
        return;
      }
      setAppliedFilterOptions((prev) => ({
        ...prev,
        tags: [...prev.tags, filter],
      }));
    },
    []
  );

  const onFilterClearClick = useCallback(
    (title: keyof FilterOptions, filter: string) => {
      if (title === "types") {
        setAppliedFilterOptions((prev) => ({
          ...prev,
          types: "",
        }));
        return;
      }
      setAppliedFilterOptions((prev) => ({
        ...prev,
        tags: prev.tags.filter((item) => item !== filter),
      }));
    },
    []
  );

  const handleDataSetChange = useCallback((e: BaseSyntheticEvent) => {
    const value = e.target.value;
    setSelectedDataSet(value);
    setAppliedFilterOptions({ types: "", tags: [] }); // Reset filters
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 1000);

    switch (value) {
      case "1":
        setData(mock1 as CardProps[]);
        break;
      case "2":
        setData(mock2 as CardProps[]);
        break;
      case "3":
        setData(mock3 as CardProps[]);
        break;
      default:
        setData([]);
    }
  }, []);

  const { filteredData, availableFiltrationOptions } = filtration(
    data,
    appliedFilterOptions
  );

  useEffect(() => {
    // Fake API call to load data
    setTimeout(() => {
      setData(mock1 as CardProps[]);
      setLoading(false);
    }, 1000);
  }, []);

  const renderDataSelection = () => {
    return (
      <div className="mb-4 flex justify-end items-center gap-4">
        <label htmlFor="data-set">Select Data Set:</label>
        <select
          name="data"
          value={selectedDataSet}
          id="data-set"
          onChange={handleDataSetChange}
        >
          <option value="1">Data Set 1</option>
          <option value="2">Data Set 2</option>
          <option value="3">Data Set 3</option>
          <option value="4">Empty Data Set</option>
        </select>
      </div>
    );
  };

  const isFilterApplied = (title: keyof FilterOptions, filter: string) => {
    if (title === "types") {
      return appliedFilterOptions.types === filter;
    }
    return appliedFilterOptions.tags.includes(filter);
  };

  const handleFilterToggle = useCallback(
    (title: keyof FilterOptions, filter: string) => {
      const applied = isFilterApplied(title, filter);
      if (applied) {
        onFilterClearClick(title, filter);
      } else {
        onFilterClick(title, filter);
      }
    },
    [appliedFilterOptions, onFilterClick, onFilterClearClick]
  );

  // Loading state & no data state
  if (loading) return <FakeResultPageLoading />;

  if (data.length === 0)
    return (
      <main id="layout" className="layout">
        {renderDataSelection()}
        <hr />
        <div className="mt-4 mb-8 text-center text-2xl font-bold">
          Oups !<br /> No data found.
          <br /> Please select another data set.
        </div>
      </main>
    );

  const noDataAfterFiltration = () => (
    <div className="mt-4 mb-8 text-center text-2xl font-bold">
      Oups !<br /> No data found after filtration.
    </div>
  );

  return (
    <main id="layout" className="layout">
      {renderDataSelection()}

      <div className="mt-4 mb-8 ">
        <h1 className="text-2xl font-bold  mb-4">Filtration</h1>
        <div className="flex flex-col gap-3">
          <hr />
          {Object.entries(availableFiltrationOptions).map(
            ([filtrationTitle, filtrationOptions], idx) => (
              <div className="flex items-center gap-2" key={idx}>
                <h3 className="font-medium capitalize">{filtrationTitle}</h3>
                <div className="flex gap-3 flex-wrap">
                  {filtrationOptions.map((filter, filterIdx) => (
                    <button
                      value={filter}
                      key={filterIdx}
                      aria-label={`Filter by ${filtrationTitle}: ${filter}`}
                      onClick={() =>
                        handleFilterToggle(
                          filtrationTitle as keyof FilterOptions,
                          filter
                        )
                      }
                      className={clsx(
                        "px-6 py-2 bg-white hover:bg-stone-100 font-medium rounded-lg shadow-sm transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-stone-500  cursor-pointer capitalize",
                        isFilterApplied(
                          filtrationTitle as keyof FilterOptions,
                          filter
                        ) && "ring-1 ring-stone-500"
                      )}
                    >
                      {filter}
                      {isFilterApplied(
                        filtrationTitle as keyof FilterOptions,
                        filter
                      ) && <span className="ml-2 text-gray-500">X</span>}
                    </button>
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      </div>
      {filteredData.length === 0 && noDataAfterFiltration()}
      <section className="card-layout">
        {filteredData.map((card, idx) => (
          <Card key={idx} {...card} />
        ))}
      </section>
    </main>
  );
};

export default ResultPage;
