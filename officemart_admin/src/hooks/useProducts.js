import {useState} from "react";
import {EMPTY_FORM} from "../constants.js";

// Quản lý danh sách sản phẩm và form thêm/sửa/xóa
export function useProducts(initialProducts) {
  const [products, setProducts] = useState(initialProducts);
  const [form, setForm] = useState(null);

  const openAdd = () => {
    setForm({ ...EMPTY_FORM });
  };

  const openEdit = (product) => {
    setForm({ ...product });
  };

  const close = () => {
    setForm(null);
  };

  const setField = (key, value) => {
    setForm((f) => ({
      ...f,
      [key]: value,
    }));
  };

  const remove = (product) => {
    if (window.confirm(`Xóa sản phẩm "${product.name}"?`)) {
      setProducts((list) =>
          list.filter((item) => item.id !== product.id)
      );
    }
  };

  const save = (e) => {
    e.preventDefault();

    const item = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    if (item.id) {
      setProducts((list) =>
          list.map((product) =>
              product.id === item.id ? item : product
          )
      );
    } else {
      const nextId =
          Math.max(0, ...products.map((product) => product.id)) + 1;

      setProducts((list) => [
        { ...item, id: nextId },
        ...list,
      ]);
    }

    close();
  };

  return {
    products,
    form,
    openAdd,
    openEdit,
    close,
    setField,
    remove,
    save,
  };
}
