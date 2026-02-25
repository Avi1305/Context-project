import React, { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { RecipeContext } from "../context/RecipeContext";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const SingleRecipe = () => {
  const params = useParams();
  const { data, setData } = useContext(RecipeContext);

  const recipe = data.find((recipe) => recipe.id == params.id);
  console.log(recipe);

  const { register, handleSubmit, reset } = useForm({ defaultValues: recipe });
  const navigate = useNavigate();

  const submitHandler = (recipe) => {
    const index = data.findIndex((recipe) => recipe.id == params.id);
    console.log(index);
    const copydata = [...data];
    copydata[index] = { ...copydata[index], ...recipe };
    setData(copydata);
    toast.success("Recipe updated Succesfully!");
  };

  const deleteHandler = () => {
    const filterdata = data.filter((recipe) => recipe.id != params.id);
    setData(filterdata);
    toast.success("Recipe deleted.");
    navigate("/recipes");
  };

  return recipe ? (
    <div className="flex w-full">
      <div className="left w-1/2 p-2">
        <h1 className="text-5xl font-black">{recipe.title}</h1>
        <img className="h-[50vh] mt-5" src={recipe.image} alt="" />
      </div>
      <form onSubmit={handleSubmit(submitHandler)}>
        <input
          className="block border-b min-w-[20vw] outline-none "
          {...register("image")}
          type="url"
          placeholder="Enter image url"
        />
        <small className="text-red-400">This is how error is shown.</small>

        <input
          className=" block mt-4 min-w-[20vw] border-b outline-none "
          {...register("title")}
          type="text"
          placeholder="Recipe Title"
        />

        <input
          className=" block mt-4 min-w-[20vw] border-b outline-none "
          {...register("chefname")}
          type="text"
          placeholder="Chef Name"
        />

        <textarea
          className=" block mt-4 min-w-[20vw] border-b outline-none overflow-y-hidden "
          {...register("description")}
          placeholder="Start from here"
        />

        <textarea
          className=" block mt-4 min-w-[20vw] border-b outline-none overflow-y-hidden"
          {...register("ingredients")}
          placeholder="Write Ingredients separated by commas"
        />

        <textarea
          className=" block mt-4 min-w-[20vw] border-b outline-none overflow-y-hidden "
          {...register("instructions")}
          placeholder="Write Instructions"
        />

        <select
          className=" block mt-4 min-w-[20vw] border-b outline-none "
          {...register("category")}
        >
          <option
            className="bg-gray-900 text-zinc-300"
            value="breakfast"
            selected
          >
            Starter
          </option>
          <option className="bg-gray-900 text-zinc-300" value="lunch">
            Main Course
          </option>
          <option className="bg-gray-900 text-zinc-300" value="dinner">
            Desert
          </option>
        </select>

        <button
          type="submit"
          className="rounded bg-blue-900 block py-1 mt-5 cursor-pointer px-4"
        >
          Update Recipe
        </button>
        <button
          onClick={deleteHandler}
          className="rounded bg-red-900 block py-1 mt-5 cursor-pointer px-4"
          type="button"
        >
          Delete Recipe
        </button>
      </form>
    </div>
  ) : (
    "Loading..."
  );
};

export default SingleRecipe;
