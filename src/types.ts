export type Recipe = {
  id: string
  title: string
  image: string
  readyInMin?: number
  vegetarian: boolean
  ingredients?: string[]
  instructions?: string
}
