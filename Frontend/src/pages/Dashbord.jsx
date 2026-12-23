
import React, { useEffect, useState } from 'react'
import axios from 'axios'
function Dashbord() {
    const [showPopup, setShowPopup] = useState(false)
const [productName, setProductName] = useState("")
  const [price, setPrice] = useState("")
  const [quantity,setQuantity]=useState("")
  const [product,setProduct]=useState([])



  const addProduct = async () => {

      const { data } = await axios.post("http://localhost:5000/dashbord",{productName,price,quantity});

      alert(data)
      setShowPopup(false)
      reciveProduct()
    }
 
 const reciveProduct = async () => {

      const { data } = await axios.get("http://localhost:5000/productSend");
setProduct(data)

 }



useEffect(()=>{
reciveProduct()
},[])
  return (
    <>

 <div className=" bg-gray-100 p-8">

      {/* Add Product Button */}
      <div className="flex justify-end mt-6">

        <button
          onClick={() => setShowPopup(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          + Add Product
        </button>

      </div>

      {/* Popup */}
      {showPopup && (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

          <div className="bg-white w-96 p-6 rounded-xl shadow-xl">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold">
                Add New Product
              </h2>

              <button
                onClick={() => setShowPopup(false)}
                className="text-2xl text-gray-500"
              >
                ×
              </button>

            </div>

            <div className="space-y-4">

              <div>
                <label className="block mb-2 font-medium">
                  Product Name
                </label>

                <input 
                  onChange={(event) => setProductName(event.target.value)}
                  type="text"
                  placeholder="Enter product name"
                  className="w-full border p-3 rounded-lg outline-none"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Price
                </label>

                <input
                  onChange={(event) => setPrice(event.target.value)}

                  type="number"
                  placeholder="Enter price"
                  className="w-full border p-3 rounded-lg outline-none"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Quantity
                </label>

                <input
                  onChange={(event) => setQuantity(event.target.value)}

                  type="number"
                  placeholder="Enter quantity"
                  className="w-full border p-3 rounded-lg outline-none"
                />
              </div>

              <button
              onClick={addProduct}
              className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">
                Add Product
              </button>

              <button
                onClick={() => setShowPopup(false)}
                className="w-full bg-gray-200 text-gray-700 p-3 rounded-lg"
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}

    </div>


{/* Users Table */}
<div className="bg-white p-6 rounded-xl shadow mt-8">

  <h2 className="text-xl font-bold mb-5">
    Recent Users
  </h2>

  <table className="w-full text-left">

    <thead>
      <tr className="bg-gray-100 text-gray-600">
        <th className="p-4">Name</th>
        <th className="p-4">Email</th>
        <th className="p-4">Role</th>
        <th className="p-4">Status</th>
        <th className="p-4">Action</th>
      </tr>
    </thead>

    <tbody>
      {product.map((name)=>(


      <tr key={name._id} className="border-b hover:bg-gray-50">
        <td className="p-4">{name.productName}</td>
        <td className="p-4">{name.price}</td>
        <td className="p-4">{name.quantity}</td>
        <td className="p-4">
          <div className="flex gap-3">
            <button className="text-blue-600 text-xl">
              ✏️
            </button>
            <button className="text-red-600 text-xl">
              🗑️
            </button>
          </div>
        </td>
      </tr>

      ))

      }




     

    </tbody>
  </table>

</div>

    </>
  )
}

export default Dashbord
