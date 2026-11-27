import {categoryNames} from "../data/sample.js";
import {formatVND} from "../utils/format.js";

export default function ProductTable({products, onEdit, onDelete}) {
  return (
      <div className="om-card">
        <table>
          <thead>
          <tr>
            <th>Tên</th>
            <th>SKU</th>
            <th>Danh mục</th>
            <th>Giá</th>
            <th className="om-stock">Tồn kho</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
          </tr>
          </thead>

          <tbody>
          {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>

                <td>{p.sku}</td>

                <td>
                  {categoryNames[p.category] || p.category}
                </td>

                <td>{formatVND(p.price)}</td>

                <td className="om-stock">
                  {p.stock === 0 ? (
                      <span className="om-out">
                        Hết hàng
                      </span>
                      ) : (
                          p.stock
                      )}
                </td>

                <td>
                <span
                    className={`om-badge ${
                        p.status === "active"
                            ? "om-on"
                            : "om-off"
                    }`}
                >
                  {p.status === "active"
                      ? "Đang bán"
                      : "Ngừng bán"}
                </span>
                </td>

                <td>
                  <div className="om-act">
                    <button
                        className="om-edit"
                        onClick={() => onEdit(p)}
                    >
                      Sửa
                    </button>

                    <button
                        className="om-del"
                        onClick={() => onDelete(p)}
                    >
                      Xóa
                    </button>
                  </div>
                </td>
              </tr>
          ))}

          {products.length === 0 && (
              <tr>
                <td colSpan={7} className="om-empty">
                  Không tìm thấy sản phẩm nào.
                </td>
              </tr>
          )}
          </tbody>
        </table>
      </div>
  );
}
