import { useEffect, useState } from 'react'
import api from '../api/api'

const Product = () => {
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("")
  const [size, setSize] = useState("")

  const [productData, setProductData] = useState([])
  const [categories, setCategories] = useState([])
  const [updata, setUpdata] = useState(null)

  const getProductApi = async () => {
    const { data } = await api.get("/products",{withCredentials:true})
    setProductData(data)
  }

  const getCategoriesFromBackend = async () => {
    const { data } = await api.get("/categories",{withCredentials:true})
    setCategories(data)
  }




  const productsApi = async () => { 
    try {
      if (updata) {
        await api.post("/updateProducts", {name,price,category,size, _id: updata._id})
      } else {
        await api.post("/onlyproducts", {name,price,category,size})
      }

      alert("Product saved successfully!")

      setCategory("")
      setName("")
      setPrice("")
      setSize("")
      setUpdata(null)
      setShowForm(false)

      getProductApi()

    } catch (error) {
      console.log(error.response?.data)
      alert(error.response?.data?.error || error.message)
    }
  }





  const handleEdit = (item) => {
    setUpdata(item) 
    setName(item.name)
    setPrice(item.price)
    setSize(item.size)
    setCategory(item.categoryId?._id || "")
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    await api.post("/deleteProduct", { id })
    getProductApi()
  }

  useEffect(() => {
    getCategoriesFromBackend()
    getProductApi()
  }, [])

return (
  <div className="space-y-6">

    {/* Header */}
    <div className="flex items-center justify-between bg-white p-6 rounded-2xl shadow-sm border border-gray-100">

      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Products
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage your shop products
        </p>
      </div>

      <button
        onClick={() => setShowForm(!showForm)}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium shadow-md hover:shadow-lg transition duration-300"
      >
        + Add Product
      </button>

    </div>

    {/* Add Product Form */}
    {showForm && (
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6">

        <h2 className="text-lg font-semibold text-gray-800 mb-5">
          {updata ? "Update Product" : "Create New Product"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Product Name
            </label>

            <input
              type="text"
              placeholder="Enter product name"
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              value={name}
            />
          </div>

          {/* Size */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Product Size
            </label>

            <input
              type="text"
              placeholder="Enter product size"
              onChange={(e) => setSize(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              value={size}
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Product Price
            </label>

            <input
              type="number"
              placeholder="Enter product price"
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              value={price}
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Product Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            >
              <option value="">Select Category</option>

              {categories.map((it) => (
                <option key={it._id} value={it._id}>
                  {it.name}
                </option>
              ))}
            </select>
          </div>

          {/* Save Button */}
          <div className="md:col-span-2 flex justify-end">

            <button
              onClick={productsApi}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition duration-300"
            >
              {updata ? "Update Product" : "Save Product"}
            </button>

          </div>

        </div>
      </div>
    )}

    {/* Products Table */}
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

      <div className="p-6 border-b border-gray-100">
        <h2 className="text-lg font-bold text-gray-800">
          All Products
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          View and manage your shop inventory
        </p>
      </div>

      <div className="overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">#</th>
              <th className="px-6 py-4">Product Name</th>
              <th className="px-6 py-4">Size</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">

            {productData.map((product, index) => (
              <tr
                key={product._id}
                className="hover:bg-blue-50/50 transition duration-200"
              >

                <td className="px-6 py-4 text-gray-500 font-medium">
                  {index + 1}
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-lg">
                      📦
                    </div>

                    <span className="font-semibold text-gray-800">
                      {product.name}
                    </span>

                  </div>
                </td>

                <td className="px-6 py-4 text-gray-600">
                  <span className="bg-gray-100 px-3 py-1 rounded-lg text-sm">
                    {product.size}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span className="font-semibold text-green-600">
                    Rs. {product.price}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-sm font-medium">
                    {product.categoryId?.name}
                  </span>
                </td>

                <td className="px-6 py-4 text-right whitespace-nowrap">

                  <button
                    onClick={() => handleEdit(product)}
                    className="bg-amber-100 text-amber-700 hover:bg-amber-500 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition duration-300 mr-3"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(product._id)}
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
export default Product;



// import { useEffect, useState } from 'react'
// import api from '../api/clientApi'

// const Product = () => {
//     const [showForm, setShowForm] = useState(false)
//     const [name, setName] = useState("")
//     const [price, setPrice] = useState("")
//     const [category, setCategory] = useState("")

//     const [productData, setProductData] = useState([])
//     const [categories, setCategories] = useState([])
//     const [updata, setUpdata] = useState(null)


//     const getProductApi = async () => {
//         const { data } = await api.get("/getProduct")
//         setProductData(data)
//     }

//     const getCategoriesFeomBackend = async () => {
//         const { data } = await api.get("/getcategories")
//         setCategories(data)
//     }

//     const ProductsApi = async () => {
//         try {
//             if (updata) {
//                 await api.post("/updataProducts", { name, price, category, _id: updata._id })

//             } else {
//                 await api.post("/onlyproducts", { name, price, category })

//             }
//             alert("Product is Successfully!")
//             setShowForm(false)
//             setName("")
//             setPrice("")
//             setCategory("")
//             setUpdata(null)


//         } catch (error) {
//             console.log(error.response?.data)
//             alert(error.response?.data?.error || error.message)
//         }
//     }


//     const handelEdit = async (item) => {
//         setUpdata(item)
//         setName(item.name)
//         setPrice(item.price)
//         setCategory(item)
//         setShowForm(true)
//     }


//     const handelDelete = async (id) => {
//         await api.post("/deleteProduct", { id })
//         getProductApi()
//     }


//     useEffect(() => {
//         getProductApi()
//         getCategoriesFeomBackend()
//     })

//     return (
//         <div>
//             <div className="">
//                 <h1>Products</h1>
//                 <button onClick={() => setShowForm(!showForm)}>+Add</button>
//             </div>
//             {showForm && (
//                 <div className="">
//                     <input type="text"
//                         placeholder='Name'
//                         value={name}
//                         onChange={(event) => setName(event.target.value)}
//                     />
//                     <input type="text"
//                         placeholder='Price'
//                         value={price}
//                         onChange={(event) => setPrice(event.target.value)}
//                     />
//                     <select
//                         value={category}
//                         onChange={(event) => setCategory(event.target.value)}>
//                         <option value="">Select Category</option>
//                         {categories.map((it) => (
//                             <option key={it._id} value={it._id}>{it.name}</option>
//                         ))}
//                     </select>
//                     <button
//                         onClick={ProductsApi}
//                     >
//                         {updata ? "updata" : "save"}
//                     </button>
//                 </div>
//             )}

//             <table border="1" cellpadding="10" cellspacing="0">
//                 <thead>
//                     <tr>
//                         <th>#</th>
//                         <th>Name</th>
//                         <th>Price</th>
//                         <th>Category</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>

//                 <tbody>
//                     {productData.map((product, index) => (

//                         <tr>
//                             <td>{index + 1}</td>
//                             <td>{product.name}</td>
//                             <td>{product.price}</td>
//                             <td>{product.categoryId?.name}</td>
//                             <td>
//                                 <span className='cursor-pointer' onClick={(() => handelEdit(product))}>Edit</span>
//                                 <span className='cursor-pointer' onClick={(() => handelDelete(product._id))}>Delete</span>
//                             </td>
//                         </tr>
//                     ))}

//                 </tbody>

//             </table>


//         </div>
//     )
// }

// export default Product
