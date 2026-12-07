  import axios from "axios";

  const API_URL = "http://localhost:8080/api/foods/";

  export const addFood = async (foodData, image) => {
    const formData = new FormData();
    formData.append("food", JSON.stringify(foodData));
    formData.append("file", image);

    try {
      await axios.post("http://localhost:8080/api/foods/addfoods", formData);
    } catch (error) {
      console.error(error);
      throw error;
    }
    return foodData;
  };

  export const getFoodList = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/foods/readfoods`,
      ); // /api/foods/readfoods
      return response.data;
    } catch (error) {
      console.error(error, "Error fetching foodList");
      throw error;
    }
  };

  export const deleteFood = async (foodId) => {
    try {
      await axios.delete("http://localhost:8080/api/foods/deletefood/"+foodId); // /api/foods/delete/{id}
      // console.log(response.data);
      // return response.status == 201;
      return true;
    } catch (error) {
      console.log("Error while deleting the food", error);
      throw error;
    }
  };
