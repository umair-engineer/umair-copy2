import { useEffect, useState } from "react";
import api from "../api/api";

function Categories() {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [categories, setCategories] = useState([]);
  const [update, setUpdate] = useState('')

  const getCategories = async () => {
    const { data } = await api.get('/getCategories')
    setCategories(data)
  }

const handleSubmit = async () => {
  if (update) {
    await api.post('/updateCategory', { name, _id: update._id })
  } else {
    await api.post('/createCategories', { name })
  }
  setName("")
  setUpdate("")
  getCategories()
  setShowForm(false)
}


  const handleEdit = (data) => {
    setUpdate(data)
    setName(data.name)
    setShowForm(true)
  }


  const handleDelete = async (id) => {
    const { data } = await api.post('/deleteCategory', { id })
    getCategories()
  }

  useEffect(() => {
    getCategories()
  }, [])

  return (
  <div className="space-y-6">

  {/* Header */}
  <div className="flex items-center justify-between bg-white p-6 rounded-2xl shadow-sm border border-gray-100">

    <div>
      <h1 className="text-2xl font-bold text-gray-800">
        Categories
      </h1>
      <p className="text-sm text-gray-500 mt-1">
        Manage your product categories
      </p>
    </div>

    <button
      onClick={() => setShowForm(!showForm)}
      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium shadow-md hover:shadow-lg transition duration-300"
    >
      + Add Category
    </button>

  </div>

  {/* Add Category Form */}
  {showForm && (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6">

      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        Create New Category
      </h2>

      <div className="flex gap-4">

        <input
          type="text"
          placeholder="Enter category name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="flex-1 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
        />

        <button
          type="submit"
          onClick={handleSubmit}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition duration-300"
        >
          Save Category
        </button>

      </div>
    </div>
  )}

  {/* Categories Table */}
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

    <div className="p-6 border-b border-gray-100">
      <h2 className="text-lg font-bold text-gray-800">
        All Categories
      </h2>
      <p className="text-sm text-gray-500 mt-1">
        View and manage your categories
      </p>
    </div>

    <div className="overflow-x-auto">

      <table className="w-full text-left">

        <thead className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
          <tr>
            <th className="px-6 py-4">#</th>
            <th className="px-6 py-4">Category Name</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">

          {categories.map((category, index) => (
            <tr
              key={category._id}
              className="hover:bg-blue-50/50 transition duration-200"
            >

              <td className="px-6 py-4 text-gray-500 font-medium">
                {index + 1}
              </td>

              <td className="px-6 py-4">
                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-lg">
                    📂
                  </div>

                  <span className="font-semibold text-gray-800">
                    {category.name}
                  </span>

                </div>
              </td>

              <td className="px-6 py-4 text-right">

                <button
                  onClick={() => handleEdit(category)}
                  className="bg-amber-100 text-amber-700 hover:bg-amber-500 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition duration-300 mr-3"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(category._id)}
                  className="bg-red-100 text-red-600 hover:bg-red-600 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition duration-300"
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>

  </div>

</div>
)
}
export default Categories;
