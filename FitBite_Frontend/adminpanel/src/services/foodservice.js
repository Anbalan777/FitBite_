import axios from "axios";

const API_URL = "http://localhost:8080/api/foods/addfoods";

export const addFood = async (foodData, image) => {
   const formData = new FormData();
  formData.append("food", JSON.stringify(foodData));
  formData.append("file", image);

  try {
    await axios.post(API_URL, formData);
  } catch (error) {
    console.error(error);
    throw error;
  }
  return foodData;

};
