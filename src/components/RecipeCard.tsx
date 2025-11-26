import React from 'react'
import type { Recipe } from '../types';

const RecipeCard: React.FC<{ recipe: Recipe; onOpen: () => void }> = ({
  recipe,
  onOpen,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer" onClick={onOpen}>
      <img src={recipe.image} alt={recipe.title} className="w-full h-40 object-cover" />
      <div className="p-3">
        <h4 className="text-sm font-semibold line-clamp-2">{recipe.title}</h4>
        <p className="text-xs text-gray-500 mt-1">
          {recipe.vegetarian ? 'Vegetarian' : 'Contains meat'} • {recipe.readyInMin ?? 0} min
        </p>
      </div>
    </div>
  )
}
export default RecipeCard
