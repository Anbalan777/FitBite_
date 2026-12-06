import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import 'ListFood.css'

const ListFood = () => {
  const [foodList, setFoodList] = useState([]);

  const fetchList = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/foods/readfoods",
      );
      console.log(response.data);
      if (response.status === 200) {
        setFoodList(response.data);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error while reading the foods.");
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="py-5 row justify-content-center">
      <div className="col-11 card">
        <table className="table">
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
            {foodList.map((item, index) => {
              return (
                <tr key={index}>
                  <td>
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      height={48}
                      width={48}
                    />
                  </td>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>{item.price}</td>
                  <td>{item.description}</td>
                  <td>{item.nutrition?.calories}</td>
                  <td>{item.nutrition?.protein}</td>
                  <td>{item.nutrition?.fat}</td>
                  <td>{item.nutrition?.fiber}</td>
                  <td>{item.nutrition?.carbs}</td>
                  <td className="text-danger">
                    <i className="bi bi-x-circle-fill"></i>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListFood;
