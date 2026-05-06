import { useEffect, useState } from "react";

function useSearchAndSort({
  title,
  items,
  setFiltered,
  searchableFields,
  baseData,
  userId
}) {
  const [searchValue, setSearchValue] = useState("");
  const [searchField, setSearchField] = useState("all");

  useEffect(() => {
    if (!searchValue) {
      setFiltered(items);
      return;
    }
    const fieldsToSearch =
      searchField === "all"
        ? searchableFields.filter((f) => f !== "all")
        : [searchField];

    setFiltered(
      items.filter(item =>
        fieldsToSearch.some(field =>
          item[field] != null &&
          item[field].toString().toLowerCase().includes(searchValue.toLowerCase())
        )
      )
    );
  }, [searchValue, searchField, items]);

  const sortBy = (field) => {
    setFiltered(prev =>
      [...prev].sort((a, b) =>
        String(a[field]).localeCompare(String(b[field]))
      )
    );
  };

  const extraFilter = (completed) => {
    if (completed === "all") {
      setFiltered(items);
      return;
    }
    const isDone = completed === "done";
    setFiltered(
      items.filter(item => Boolean(item.completed) === isDone)
    );
  };

  return {
    searchValue,
    setSearchValue,
    searchField,
    setSearchField,
    sortBy,
    extraFilter,
    setFiltered
  };
}

export default useSearchAndSort;
