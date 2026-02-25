import { nanoid } from "nanoid";
import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { RecipeContext } from "../context/RecipeContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const CreateRecipe = () => {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const { data, setData } = useContext(RecipeContext);

  const submitHandler = (newRecipe) => {
    newRecipe.id = nanoid();
    console.log(newRecipe);

    setData([...data, newRecipe]);
    toast.success("New Recipe created!");
    navigate("/recipes");
    reset();
  };
  return (
    <form onSubmit={handleSubmit(submitHandler)}>
      <input
        className="block border-b outline-none "
        {...register("image")}
        type="url"
        placeholder="Enter image url"
      />
      <small className="text-red-400">This is how error is shown.</small>
      <input
        className="block border-b outline-none "
        {...register("title")}
        type="text"
        placeholder="Recipe Title"
      />
      <small className="text-red-400">This is how error is shown.</small>
      <input
        className="block border-b outline-none "
        {...register("chefname")}
        type="text"
        placeholder="Chef Name"
      />
      <small className="text-red-400">This is how error is shown.</small>
      <textarea
        className="block border-b outline-none "
        {...register("description")}
        placeholder="Start from here"
      />
      <small className="text-red-400">This is how error is shown.</small>
      <textarea
        className="block border-b outline-none"
        {...register("ingredients")}
        placeholder="Write Ingredients separated by commas"
      />
      <small className="text-red-400">This is how error is shown.</small>
      <textarea
        className="block border-b outline-none"
        {...register("instructions")}
        placeholder="Write Ingredients separated by commas"
      />
      <small className="text-red-400">This is how error is shown.</small>
      <select className="block border-b outline-none" {...register("category")}>
        <option value="breakfast" selected>
          Starter
        </option>
        <option value="lunch">Main Course</option>
        <option value="dinner">Desert</option>
      </select>
      <small className="text-red-400">This is how error is shown.</small>

      <button className="rounded bg-gray-900 block py-1 mt-5 cursor-pointer px-4">
        Save Recipe
      </button>
    </form>
  );
};

export default CreateRecipe;
