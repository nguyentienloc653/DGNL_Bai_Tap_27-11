// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).
// Xoá đoạn return bên dưới khi bắt đầu làm bài.
// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).
// Xoá đoạn return bên dưới khi bắt đầu làm bài.
import {useEffect, useState} from "react";
import api from "./api/axiosClient.js";
import {categoryNames} from "./data/sample.js";

const formatVND = (n) => {
  return `${Number(n).toLocaleString("vi-VN")} ₫`;
};

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      try {
        setLoading(true);
        setError("");
        const res = await api.get("/products");
        if (!cancelled) {
          setProducts(res.data || []);
        }
      } catch (err) {
        if (!cancelled) {
          setError("Không tải được danh sách sản phẩm.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProducts();
    return () => {
      cancelled = true;
    };
  }, []);


  return (
      <div className="om">
        <header className="om-bar">
          OfficeMart Admin
        </header>

        <main className="om-main">
          <div className="om-head">
            <h1>Sản phẩm</h1>

            <button
                className="om-btn-primary"
                type="button"
            >
              Thêm sản phẩm
            </button>
          </div>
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
                  </tr>
              ))}

              {!loading && !error && products.length === 0 && (
                  <tr>
                    <td colSpan={6} className="om-empty">
                      Chưa có sản phẩm nào.
                    </td>
                  </tr>
              )}

              {loading && (
                  <tr>
                    <td colSpan={6} className="om-empty">
                      Đang tải...
                    </td>
                  </tr>
              )}

              {error && (
                  <tr>
                    <td colSpan={6} className="om-empty">
                      {error}
                    </td>
                  </tr>
              )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
  );
}
