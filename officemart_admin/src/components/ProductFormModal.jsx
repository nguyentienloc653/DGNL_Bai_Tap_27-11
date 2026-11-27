import {categoryNames} from "../data/sample.js";

export default function ProductFormModal({form, onClose, onChange, onSubmit}) {
  if (!form) {
    return null;
  }

  return (
      <div
          className="om-overlay"
          onClick={onClose}
      >
        <form
            className="om-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={onSubmit}
        >
          <h2>
            {form.id ? "Sửa sản phẩm" : "Thêm sản phẩm"}
          </h2>

          <label className="om-field">
            Tên
            <input
                required
                value={form.name}
                onChange={(e) => onChange("name", e.target.value)}
            />
          </label>

          <div className="om-row">
            <label className="om-field">
              SKU
              <input
                  required
                  value={form.sku}
                  onChange={(e) => onChange("sku", e.target.value)}
              />
            </label>

            <label className="om-field">
              Danh mục
              <select
                  required
                  value={form.category}
                  onChange={(e) => onChange("category", e.target.value)}
              >
                {Object.entries(categoryNames).map(
                    ([key, name]) => (
                        <option key={key} value={key}>
                          {name}
                        </option>
                    )
                )}
              </select>
            </label>
          </div>

          <div className="om-row">
            <label className="om-field">
              Giá (₫)
              <input
                  required
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={(e) => onChange("price", e.target.value)}
              />
            </label>

            <label className="om-field">
              Tồn kho
              <input
                  required
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={(e) => onChange("stock", e.target.value)}
              />
            </label>
          </div>

          <label className="om-field">
            Trạng thái
            <select
                value={form.status}
                onChange={(e) => onChange("status", e.target.value)}
            >
              <option value="active">Đang bán</option>
              <option value="inactive">Ngừng bán</option>
            </select>
          </label>

          <div className="om-foot">
            <button
                type="button"
                className="om-edit"
                onClick={onClose}
            >
              Hủy
            </button>

            <button
                type="submit"
                className="om-btn-primary"
            >
              Lưu
            </button>
          </div>
        </form>
      </div>
  );
}
