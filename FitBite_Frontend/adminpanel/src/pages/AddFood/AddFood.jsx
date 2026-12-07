import React, { useState } from "react";
import { assets } from "../../assets/assets";
import { addFood } from "../../services/foodservice";
import { toast } from "react-toastify";

const emptyData = {
  name: "",
  description: "",
  category: "",
  price: "",
  nutrition: { calories: "", protein: "", fat: "", fiber: "", carbs: "" },
};

const nutritionFields = [
  { name: "calories", label: "Calories (kcal)", placeholder: "e.g. 250" },
  { name: "protein", label: "Protein (g)", placeholder: "e.g. 45" },
  { name: "fat", label: "Fat (g)", placeholder: "e.g. 5" },
  { name: "fiber", label: "Fiber (g)", placeholder: "e.g. 3" },
  { name: "carbs", label: "Carbs (g)", placeholder: "e.g. 20" },
];

const AddFood = () => {
  const [image, setImage] = useState(null);
  const [data, setData] = useState(emptyData);
  const fileInputRef = React.useRef(null);

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNutritionChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      nutrition: { ...prev.nutrition, [name]: value },
    }));
  };

  const OnsubmitHandler = async (e) => {
    e.preventDefault();
    if (!image) {
      toast.error("Please upload an image");
      return;
    }
    try {
      toast.info("Food uploading...");
      await addFood(data, image);
      toast.success("Food added successfully");
      setData(emptyData);
      setImage(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      console.error(error);
      toast.error("Failed to add food");
    }
  };

  return (
    <div className="container mt-2">
      <div className="row">
        <div className="col-lg-10">
          <div className="card body">
            <h2 className="mb-2" style={{ textAlign: "center", padding: "10px" }}>
              Add Food
            </h2>

            <form onSubmit={OnsubmitHandler} className="p-3">
              <div className="row">
                {/* LEFT: image, name, description */}
                <div className="col-md-6">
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
                      onChange={(e) => setImage(e.target.files[0])}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Food Name</label>
                    <input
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
                    <label htmlFor="description" className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      id="description"
                      placeholder="E.g., A delicious high-protein meal made with fresh ingredients."
                      rows="5"
                      required
                      name="description"
                      value={data.description}
                      onChange={onChangeHandler}
                    ></textarea>
                  </div>
                </div>

                {/* RIGHT: category, price, nutrition, save button */}
                <div className="col-md-6 d-flex flex-column">
                  <div className="mb-3">
                    <label htmlFor="category" className="form-label">Category</label>
                    <select
                      className="form-select"
                      id="category"
                      required
                      name="category"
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
                    <label htmlFor="price" className="form-label">Price</label>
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
                      {nutritionFields.map((f) => (
                        <div className="col-md-6 mb-3" key={f.name}>
                          <label htmlFor={f.name} className="form-label">{f.label}</label>
                          <input
                            type="number"
                            className="form-control"
                            id={f.name}
                            name={f.name}
                            placeholder={f.placeholder}
                            min="0"
                            step="any"
                            required
                            value={data.nutrition[f.name]}
                            onChange={handleNutritionChange}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto text-end">
                    <button type="submit" className="btn btn-primary px-5">
                      Save Food
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddFood;