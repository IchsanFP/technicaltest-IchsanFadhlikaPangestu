import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  // const [sproducts, setSproducts] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newImage, setNewImage] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  //Get Product
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const dataProducts = await res.json();
        // console.log(dataProducts);
        setProducts(dataProducts);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      }
    };
    fetchData();
  }, []);

  // Delete Product
  const deleteProduct = async (id) => {
    try {
      await fetch(`https://fakestoreapi.com/products/${id}`, {
        method: "DELETE",
      });

      setProducts((prev) => prev.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error("Gagal menghapus data:", error);
    }
  };

  // Add Product
  const addProduct = async (e) => {
    e.preventDefault();
    if (newTitle.trim() === "") return alert("Tittle tidak boleh kosong!");
    if (newPrice.trim() === "") return alert("Price tidak boleh kosong!");
    if (newDescription.trim() === "")
      return alert("Description tidak boleh kosong!");
    if (newCategory.trim() === "") return alert("Category tidak boleh kosong!");
    if (newImage.trim() === "") return alert("Image tidak boleh kosong!");

    const newProduct = {
      title: newTitle,
      price: newPrice,
      description: newDescription,
      category: newCategory,
      image: newImage,
    };

    try {
      const res = await fetch("https://fakestoreapi.com/products/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      const data = await res.json();

      setProducts((prev) => [...prev, data]);
      setNewTitle("");
      setNewPrice("");
      setNewDescription("");
      setNewCategory("");
      setNewImage("");
    } catch (error) {
      console.error("Gagal menambahkan data:", error);
    }
  };

  // Open Product
  const openProduct = async (e, id) => {
    e.preventDefault();
    setIsOpen(true);
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
        method: "GET",
      });

      const dataProduct = await res.json();
      console.log(dataProduct);
      setProducts(dataProduct);
      // console.log(sproducts);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-10">
      <div className="font-bold text-2xl text-center p-4">Data Product</div>

      {/* Create Product */}
      <div className="p-4">
        <form
          onSubmit={addProduct}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div>
            <label class="text-sm text-gray-700 font-medium">Title</label>
            <input
              name="title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Input title"
              class="w-full border border-blue-500 focus:border-blue-500 focus:ring-blue-500 rounded-lg px-3 py-2 mt-1 text-sm focus:outline-none transition duration-200"
            />
          </div>

          <div>
            <label class="text-sm text-gray-700 font-medium">Price</label>
            <input
              name="title"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              placeholder="Input price"
              class="w-full border border-blue-500 focus:border-blue-500 focus:ring-blue-500 rounded-lg px-3 py-2 mt-1 text-sm focus:outline-none transition duration-200"
            />
          </div>

          <div>
            <label class="text-sm text-gray-700 font-medium">Description</label>
            <input
              name="title"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="Input description"
              class="w-full border border-blue-500 focus:border-blue-500 focus:ring-blue-500 rounded-lg px-3 py-2 mt-1 text-sm focus:outline-none transition duration-200"
            />
          </div>

          <div>
            <label class="text-sm text-gray-700 font-medium">Category</label>
            <input
              name="title"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="Input category"
              class="w-full border border-blue-500 focus:border-blue-500 focus:ring-blue-500 rounded-lg px-3 py-2 mt-1 text-sm focus:outline-none transition duration-200"
            />
          </div>

          <div>
            <label class="text-sm text-gray-700 font-medium">Image</label>
            <input
              name="title"
              value={newImage}
              onChange={(e) => setNewImage(e.target.value)}
              placeholder="Input image"
              class="w-full border border-blue-500 focus:border-blue-500 focus:ring-blue-500 rounded-lg px-3 py-2 mt-1 text-sm focus:outline-none transition duration-200"
            />
          </div>

          <div className="sm:col-span-2 flex justify-end">
            <button
              type="submit"
              class="bg-blue-500 hover:bg-blue-600 transition duration-300 text-white font-semibold py-2.5 px-6 rounded-lg text-sm cursor-pointer shadow-sm hover:shadow-md w-full"
            >
              Tambah Product
            </button>
          </div>
        </form>
      </div>

      {/* Preview */}
      {isOpen && (
        <div className="">
          <div className="grid grid-cols-2 gap-2 text-sm">
            {products.map((product) => {
              return (
                <div key={product.id}>
                  <p className="px-4 py-3">{product.title}</p>
                  <p className="px-4 py-3">{product.price}</p>
                  <p className="px-4 py-3">{product.description}</p>
                  <p className="px-4 py-3">{product.category}</p>
                  <p className="px-4 py-3">
                    <img
                      src={product.image}
                      alt={product.title}
                      width={20}
                      height={20}
                    />
                  </p>
                </div>
              );
            })}
          </div>
          <div className="">
            <button onClick={() => setIsOpen(false)}>Tutup</button>
          </div>
        </div>
      )}

      {/* Table */}
      <table className="w-full text-sm text-left text-gray-700">
        <thead className="text-xs bg-blue-200 text-primary-default">
          <tr>
            <td scope="col" className="px-4 py-3">
              ID
            </td>
            <td className="px-4 py-3">Title</td>
            <td className="px-4 py-3">Price</td>
            <td className="px-4 py-3">Description</td>
            <td className="px-4 py-3">Category</td>
            <td className="px-4 py-3">Image</td>
            <td className="px-4 py-3">Action</td>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            return (
              <tr key={product.id} className="hover:bg-blue-200 transition">
                <th className="px-4 py-3">{product.id}</th>
                <td className="px-4 py-3">{product.title}</td>
                <td className="px-4 py-3">{product.price}</td>
                <td className="px-4 py-3">{product.description}</td>
                <td className="px-4 py-3">{product.category}</td>
                <td className="px-4 py-3">
                  <img
                    src={product.image}
                    alt={product.title}
                    width={20}
                    height={20}
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      className="bg-red-500 hover:bg-red-600 transition duration-300 text-white font-semibold py-2.5 px-6 rounded-lg text-sm cursor-pointer shadow-sm hover:shadow-md w-full"
                      onClick={() => deleteProduct(product.id)}
                    >
                      Hapus
                    </button>
                    <button
                      className="bg-blue-500 hover:bg-blue-600 transition duration-300 text-white font-semibold py-2.5 px-6 rounded-lg text-sm cursor-pointer shadow-sm hover:shadow-md w-full"
                      onClick={(e) => openProduct(e, product.id)}
                    >
                      Preview
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default App;
