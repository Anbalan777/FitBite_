  import React, { useState } from "react";
  import { useEffect } from "react";
  import { assets } from "../../assets/assets";

  import { addFood } from "../../services/foodservice";
  import { toast } from "react-toastify";
  const AddFood = () => {
    const [image, setImage] = useState(false);
    const [data, setData] = useState({
      name: "",
      description: "",
      category: "",
      price: "",
      nutrition: {
        calories: "",
        protein: "",
        fat: "",
        fiber: "",
        carbs: "",
      },
    });
    
    const fileInputRef = React.useRef(null);

    const onChangeHandler = (e) => {
      const name = e.target.name;
      const value = e.target.value;
      setData((data) => ({ ...data, [name]: value }));
    };

    const handleNutritionChange = (e) => {
  const { name, value } = e.target;
  setData((prev) => ({
    ...prev,
    nutrition: { ...prev.nutrition, [name]: value },
  }));
};
   
    // useEffect(() => {
    //   console.log(data);
    // }, [data]);
    const OnsubmitHandler = async (e) => {
      e.preventDefault();
      if (!image)   {  toast.error("Please upload an image");
      return;
      }
      try
      {

        await addFood(data, image);
        toast.success("Food added successfully");

         setData({
            name: "",
            description: "",
            category: "",
            price: "",
            nutrition: {
              calories: "",
              protein: "",
              fat: "",
              fiber: "",
              carbs: "",
            },
          });
          setImage(null);
          if (fileInputRef.current) fileInputRef.current.value = "";
      }
   catch (error) {
        console.error(error);
        toast.error("Failed to add food");
      }
  

    
    };  
    

    return (
      <div>
        <div className="container mt-2">
          <div className="row">
            <div className="col-md-6">
              <div className="card body ">
                <h2
                  className="mb-2"
                  style={{ textAlign: "center", padding: "10px" }}
                >
                  Add Food
                </h2>
                <form  onSubmit={OnsubmitHandler}>
                  <div className="mb-3">
                    <label htmlFor="image" className="form-label">
                      <img
                        src={image ? URL.createObjectURL(image) : assets.upload}
                        alt="Upload Image"
                        width={60}
                        height={55}
                      />
                    </label>
                    <input
             
  ref={fileInputRef}
                      type="file"
                      className="form-control"
                      id="image"
             
                      name="image"
                      // value={data.image}
                      onChange={(e) => setImage(e.target.files[0])}

             
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                      Food Name
                    </label>
                    <input
                    ref={fileInputRef}
                      type="text"
                      className="form-control"
                      id="name"
                      required
                      name="name"
                      value={data.name}
                      onChange={onChangeHandler}
                      placeholder="E.g., Grilled Chicken Salad"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="description" className="form-label">
                      {" "}
                      Description
                    </label>
                    <textarea
                      className="form-control"
                      id="description"
                      placeholder="E.g., A delicious high-protein meal made with fresh ingredients, perfect for muscle growth and recovery."
                      rows="5"
                      required
                      name="description"
                      value={data.description}
                      onChange={onChangeHandler}
                    ></textarea>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="category" className="form-label">
                      Category
                    </label>
                    <select
                      className="form-select"
                      id="category"
                      required
                      name="category"
                      placeholder="Select a category"
                      value={data.category}
                      onChange={onChangeHandler}
                    >
                      <option value="">Select a category</option>
                      <option value="appetizer">Appetizer</option>
                      <option value="main-course">Main Course</option>
                      <option value="dessert">Dessert</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="price" className="form-label">
                      Price
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="price"
                      required
                      placeholder="E.g., 12.99"
                      name="price"
                      value={data.price}
                      onChange={onChangeHandler}
                    />
                  </div>

                  <div className="nutrition-section">
                    <h4>Nutrition Details</h4>
                    <hr />

                    <div className="row">
                      {/* Calories */}
                      <div className="col-md-6 mb-3">
                        <label htmlFor="calories" className="form-label">
                          Calories (kcal)
                        </label>
                        <input
                          type="number"
                          className="form-control"
                          id="calories"
                          name="calories"
                          value={data.nutrition.calories}
                          placeholder="e.g. 250"
                          min="0"
                          step="any"
                          required
                          onChange={handleNutritionChange}
                        />
                      </div>

                      {/* Protein */}
                      <div className="col-md-6 mb-3">
                        <label htmlFor="protein" className="form-label">
                          Protein (g)
                        </label>
                        <input
                          type="number"
                          className="form-control"
                          id="protein"
                          name="protein"
                          value={data.nutrition.protein}
                          placeholder="e.g. 45"
                          min="0"
                          step="any"
                          required
                          onChange={handleNutritionChange}
                        />
                      </div>

                      {/* Fat */}
                      <div className="col-md-6 mb-3">
                        <label htmlFor="fat" className="form-label">
                          Fat (g)
                        </label>
                        <input
                          type="number"
                          className="form-control"
                          id="fat"
                          name="fat"
                          value={data.nutrition.fat}
                          placeholder="e.g. 5"
                          min="0"
                          step="any"
                          required
                          onChange={handleNutritionChange}
                        />
                      </div>

                      {/* Fiber */}
                      <div className="col-md-6 mb-3">
                        <label htmlFor="fiber" className="form-label">
                          Fiber (g)
                        </label>
                        <input
                          type="number"
                          className="form-control"
                          id="fiber"
                          name="fiber"
                          value={data.nutrition.fiber}
                          placeholder="e.g. 3"
                          min="0"
                          step="any"
                          required
                          onChange={handleNutritionChange}
                        />
                      </div>

                      {/* Carbs */}
                      <div className="col-md-6 mb-3">
                        <label htmlFor="carbs" className="form-label">
                          Carbs (g)
                        </label>
                        <input
                      
                          type="number"
                          className="form-control"
                          id="carbs"
                          name="carbs"
                          value={data.nutrition.carbs}
                          placeholder="e.g. 20"
                          min="0"
                          step="any"
                          required
                          onChange={handleNutritionChange}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="but">
                    <button type="submit" className="btn btn-primary">
                      Save Food
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  export default AddFood;
