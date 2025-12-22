import { useEffect, useState } from "react";
import api from "../api/api";
import Sidebar from "../components/Sidebar";
import { FaPlus, FaTrash, FaMinus } from "react-icons/fa";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    title: "",
    category: "",
    price: "",
    stock: "",
    image: "",
    description: "",
  });

  /* ======================
     FETCH BOOKS
  ====================== */
  const fetchBooks = async () => {
    const res = await api.get("/books");
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  /* ======================
     FORM HANDLERS
  ====================== */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addBook = async (e) => {
    e.preventDefault();

    await api.post("/books", {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    });

    setForm({
      title: "",
      category: "",
      price: "",
      stock: "",
      image: "",
      description: "",
    });

    setShowForm(false);
    fetchBooks();
  };
/* ======================
   STOCK UPDATE ✅ FINAL
====================== */
const updateStock = async (id, action) => {
  try {
    if (action === "increase") {
      await api.put(`/inventory/increase/${id}`);
    }

    if (action === "decrease") {
      await api.put(`/inventory/decrease/${id}`);
    }

    fetchBooks(); // refresh list
  } catch (error) {
    console.error("Stock update failed", error);
  }
};

  /* ======================
     DELETE BOOK  ✅ FIXED
  ====================== */
  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    await api.delete(`/books/${id}`);
    fetchBooks();
  };

  return (
    <div className="d-flex admin-wrapper">
      <Sidebar />

      <div className="flex-grow-1 p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="fw-semibold">Books</h4>
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            <FaPlus /> Add Book
          </button>
        </div>

        {/* ADD BOOK FORM */}
        {showForm && (
          <form className="chart-card mb-4" onSubmit={addBook}>
            <div className="row g-3">
              <div className="col-md-4">
                <input
                  className="form-control"
                  placeholder="Title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3">
                <input
                  className="form-control"
                  placeholder="Category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2">
                <input
                  className="form-control"
                  placeholder="Price"
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-2">
                <input
                  className="form-control"
                  placeholder="Stock"
                  name="stock"
                  type="number"
                  value={form.stock}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <input
                  className="form-control"
                  placeholder="Image URL"
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <input
                  className="form-control"
                  placeholder="Description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button className="btn btn-success mt-3">Save Book</button>
          </form>
        )}

        {/* BOOKS TABLE */}
        <div className="chart-card">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th style={{ width: "40%" }}>Title</th>
                <th style={{ width: "15%" }}>Price</th>
                <th style={{ width: "15%" }}>Stock</th>
                <th style={{ width: "30%" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {books.map((b) => (
                <tr key={b._id}>
                  <td>{b.title}</td>
                  <td>₹{b.price}</td>
                  <td>{b.stock}</td>
                  <td className="d-flex gap-2">
                    <button
                      className="btn btn-sm btn-success"
                      onClick={() => updateStock(b._id, "increase")}
                    >
                      <FaPlus />
                    </button>

                    <button
                      className="btn btn-sm btn-warning"
                      onClick={() => updateStock(b._id, "decrease")}
                    >
                      <FaMinus />
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => deleteBook(b._id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
