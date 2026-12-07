import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./ListFood.css";

import { getFoodList, deleteFood } from "../../services/foodservice";
const ListFood = () => {
  const [foodList, setFoodList] = useState([]);
  const [preview, setPreview] = useState(null);

  const fetchList = async () => {
    try {
     const data= await getFoodList();
     setFoodList(data); 
    } catch (error) {
      console.error(error);
      toast.error("Error while reading the foods.");
    }
  };

  const removeFood =async(foodId)=>{
   console.log("deleting id:", foodId);
   toast.success("deleting id "+foodId+"...");
  try {
    await deleteFood(foodId);
    console.log("delete OK");
    toast.success("Food deleted successfully");
  } catch (error) {
    console.error("delete failed:", error.response?.status, error);
    toast.error("Error while deleting the food.");
  } finally {
    await fetchList(); // always reload, even if the request reported an error
  }

    
  }
  useEffect(() => {
    fetchList();
  }, []);

  const showPreview = (e, url) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = 320; // must match width/height of .img-preview in the CSS
    const gap = 12;

    let left = rect.right + gap;
    if (left + size > window.innerWidth) {
      left = rect.left - size - gap; // not enough space on the right
    }

    let top = rect.top + rect.height / 2 - size / 2;
    top = Math.max(8, Math.min(top, window.innerHeight - size - 8));

    setPreview({ url, top, left });
  };

  return (
    <div className="listfood-page" data-bs-theme="dark">
      <div className="listfood-card card">
        <h3 className="listfood-title">Food List</h3>

        <div className="table-responsive">
          <table className="table table-hover align-middle listfood-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Description</th>
                <th>Calories</th>
                <th>Protein</th>
                <th>Fat</th>
                <th>Fiber</th>
                <th>Carbs</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {foodList.map((item, index) => (
                <tr key={item.id ?? index}>
                  <td>
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="food-img"
                      onMouseEnter={(e) => showPreview(e, item.imageUrl)}
                      onMouseLeave={() => setPreview(null)}
                    />
                  </td>
                  <td className="fw-semibold">{item.name}</td>
                  <td>
                    <span className="badge category-badge">{item.category}</span>
                  </td>
                  <td>₹{item.price}</td>
                  <td className="desc-cell">{item.description}</td>
                  <td>{item.nutrition?.calories}</td>
                  <td>{item.nutrition?.protein}</td>
                  <td>{item.nutrition?.fat}</td>
                  <td>{item.nutrition?.fiber}</td>
                  <td>{item.nutrition?.carbs}</td>
                  <td>
                    <i className="bi bi-x-circle-fill delete-icon" onClick={()=> removeFood(item.id)}></i>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {preview && (
        <div
          className="img-preview"
          style={{ top: preview.top, left: preview.left }}
        >
          <img src={preview.url} alt="preview" />
        </div>
      )}
    </div>
  );
};

export default ListFood;