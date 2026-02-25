import React from "react";
import { Link } from "react-router-dom";

const RecipeCard = (props) => {
  const { id, title, ingredients, instruction, chefname, image, description } =
    props.recipe;
  return (
    <Link
      to={`/recipes/details/${id}`}
      className="hover:scale-102 duration-150 mr-3 mb-3 block w-[23vw] rounded overflow-hidden shadow"
    >
      <img
        className="w-full h-[20vh] rounded object-cover"
        src={image}
        alt=""
      />
      <h1 className="px-2 mt-2 font-black">{title}</h1>
      <small className="px-2 text-red-400 ">{chefname}</small>
      <p className="px-2 pb-2">
        {description.slice(0, 100)}...{" "}
        <small className="text-blue-400">more</small>
      </p>
    </Link>
  );
};

export default RecipeCard;
