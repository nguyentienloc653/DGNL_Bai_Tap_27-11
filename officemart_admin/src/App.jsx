import sampleProducts from "./data/sample.js";
import {useProducts} from "./hooks/useProducts.js";
import {useProductFilters} from "./hooks/useProductFilters.js";
import ProductToolbar from "./components/ProductToolbar.jsx";
import ProductTable from "./components/ProductTable.jsx";
import ProductFormModal from "./components/ProductFormModal.jsx";
import Pagination from "./components/Pagination.jsx";

export default function App() {
  const {
    products,
    form,
    openAdd,
    openEdit,
    close,
    setField,
    remove,
    save,
  } = useProducts(sampleProducts);

  const {
    search,
    filterCategory,
    filterStatus,
    page,
    totalPages,
    paged,
    setPage,
    onSearchChange,
    onCategoryChange,
    onStatusChange,
  } = useProductFilters(products);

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
                onClick={openAdd}
            >
              Thêm sản phẩm
            </button>
          </div>

          <ProductToolbar
              search={search}
              filterCategory={filterCategory}
              filterStatus={filterStatus}
              onSearchChange={onSearchChange}
              onCategoryChange={onCategoryChange}
              onStatusChange={onStatusChange}
          />

          <ProductTable
              products={paged}
              onEdit={openEdit}
              onDelete={remove}
          />

          <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
          />
        </main>

        <ProductFormModal
            form={form}
            onClose={close}
            onChange={setField}
            onSubmit={save}
        />
      </div>
  );
}
