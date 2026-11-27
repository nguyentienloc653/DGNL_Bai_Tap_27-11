export default function Pagination({page, totalPages, onPageChange}) {
  return (
      <div className="om-pager">
        <button
            className="om-page-btn"
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
        >
          Trước
        </button>

        <span className="om-page-info">
          Trang {page} / {totalPages}
        </span>

        <button
            className="om-page-btn"
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
        >
          Sau
        </button>
      </div>
  );
}
