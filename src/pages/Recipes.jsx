import React, { useContext } from 'react'
import {RecipeContext} from '../context/RecipeContext'

const Recipes = () => {

  const { data } = useContext(RecipeContext)


  const renderRecipe = data.map(recipe => (
    <div key={recipe.id}>
      <h1>{ recipe.title }</h1>
    </div>
  ))
  return (
    <div>{ renderRecipe }</div>
  )
}

export default Recipes