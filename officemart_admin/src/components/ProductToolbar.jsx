import {categoryNames} from "../data/sample.js";

export default function ProductToolbar({
  search,
  filterCategory,
  filterStatus,
  onSearchChange,
  onCategoryChange,
  onStatusChange,
}) {
  return (
      <div className="om-toolbar">
        <input
            className="om-search"
            type="text"
            placeholder="Tìm theo tên hoặc SKU..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
        />

        <select
            className="om-select"
            value={filterCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="">Tất cả danh mục</option>
          {Object.entries(categoryNames).map(([key, name]) => (
              <option key={key} value={key}>
                {name}
              </option>
          ))}
        </select>

        <select
            className="om-select"
            value={filterStatus}
            onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="">Tất cả trạng thái</option>
          <option value="active">Đang bán</option>
          <option value="inactive">Ngừng bán</option>
        </select>
      </div>
  );
}
