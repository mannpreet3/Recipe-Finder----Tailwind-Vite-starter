import React from 'react'
import type { Recipe } from '../types'

const RecipeModal: React.FC<{ recipe: Recipe; onClose: () => void }> = ({
  recipe,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white lg:w-[calc(100vw-500px)] xs:w-[calc(100vw-10px)] h-[calc(100vh-100px)] overflow-sroll">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold">{recipe.title}</h3>
          <button onClick={onClose} className="text-xl leading-none">&times;</button>
        </div>
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <img src={recipe.image} alt={recipe.title} className="w-full h-48 object-cover rounded" />
          <div>
            <p className="text-sm text-gray-700 mb-2">{recipe.instructions ?? 'No instructions provided.'}</p>
            <ul className="text-sm text-gray-800">
              {recipe.ingredients?.map((ing, idx) => (
                <li key={idx}>• {ing}</li>
              )) ?? <li>No ingredients listed.</li>}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
export default RecipeModal
