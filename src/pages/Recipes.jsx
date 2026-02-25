import React, { useContext } from 'react'
import {RecipeContext} from '../context/RecipeContext'
import RecipeCard from '../components/RecipeCard'

const Recipes = () => {

  const { data } = useContext(RecipeContext)


  const renderRecipe = data.map(recipe => (
    
      <RecipeCard recipe={ recipe } key={recipe.id} />
    
  ))
  return (
    <div className='flex wrap' >{data.length>0? renderRecipe :"No Recipes Found..."}</div>
  )
}

export default Recipes