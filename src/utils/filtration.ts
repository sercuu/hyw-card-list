import type { FilterOptions } from "../pages/result";
import type { CardProps } from "../types/card";

export const groupedByType = (data: CardProps[]) => {
  return data.reduce((acc, card) => {
    if (!acc[card.type]) {
      acc[card.type] = [];
    }
    acc[card.type].push(card);
    return acc;
  }, {} as Record<string, CardProps[]>);
};

const getAvailableFilterTagOptions = (card: CardProps[]) => {
  // Clean up duplicate tags in group
  const tagSet = new Set<string>();
  card.forEach((item) => {
    if (item.tags) {
      item.tags.forEach((tag: string) => tagSet.add(tag));
    }
  });
  return Array.from(tagSet);
};

const getAvailableFilterOptions = (
  groupedData: Record<string, CardProps[]>
) => {
  // Extract unique tags and types from data
  const typeSet = new Set<string>();
  const tagSet = new Set<string>();

  Object.entries(groupedData).forEach(([type, cards]) => {
    typeSet.add(type); // Add the type to the set
    const tags = getAvailableFilterTagOptions(cards);
    tags.forEach((tag) => tagSet.add(tag));
  });

  return {
    types: Array.from(typeSet),
    tags: Array.from(tagSet),
  };
};

export const filtration = (
  data: CardProps[],
  selectedFilters: FilterOptions
) => {
  const groupedData = groupedByType(data);
  let filteredData: CardProps[] = [];
  const availableFiltrationOptions = getAvailableFilterOptions(groupedData);

  // If no filters selected, return all data
  if (selectedFilters.types.length === 0 && selectedFilters.tags.length === 0) {
    filteredData = [...data];
  } else {
    // Start with all data if no type filter, or filtered by type
    let typeFilteredData = data;

    // Filter by type if selected and update available tags accordingly
    if (selectedFilters.types.length > 0) {
      typeFilteredData = groupedData[selectedFilters.types] || [];
      availableFiltrationOptions.tags =
        getAvailableFilterTagOptions(typeFilteredData);
    }

    if (selectedFilters.tags.length > 0) {
      selectedFilters.tags.forEach((tag) => {
        typeFilteredData = typeFilteredData.filter((card) => {
          return card?.tags?.includes(tag);
        });
      });
    }

    filteredData = typeFilteredData;
  }

  return { filteredData, availableFiltrationOptions };
};
