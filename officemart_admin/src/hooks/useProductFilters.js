import {useState} from "react";
import {PAGE_SIZE} from "../constants.js";

// Quản lý tìm kiếm, lọc danh mục/trạng thái và phân trang
export function useProductFilters(products) {
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [page, setPage] = useState(1);

  const keyword = search.trim().toLowerCase();
  const filtered = products.filter((p) => {
    const matchSearch =
        !keyword ||
        p.name.toLowerCase().includes(keyword) ||
        p.sku.toLowerCase().includes(keyword);
    const matchCategory =
        !filterCategory || p.category === filterCategory;
    const matchStatus =
        !filterStatus || p.status === filterStatus;
    return matchSearch && matchCategory && matchStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice(
      (safePage - 1) * PAGE_SIZE,
      safePage * PAGE_SIZE
  );

  const onSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  const onCategoryChange = (value) => {
    setFilterCategory(value);
    setPage(1);
  };

  const onStatusChange = (value) => {
    setFilterStatus(value);
    setPage(1);
  };

  return {
    search,
    filterCategory,
    filterStatus,
    page: safePage,
    totalPages,
    filteredCount: filtered.length,
    paged,
    setPage,
    onSearchChange,
    onCategoryChange,
    onStatusChange,
  };
}
