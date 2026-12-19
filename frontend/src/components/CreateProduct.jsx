import { useState } from 'react'
import API from '../api.js'

const categories = [
  { value: 'laptop', label: 'Laptop' },
  { value: 'mouse', label: 'Mouse' },
  { value: 'ac', label: 'AC' },
  { value: 'mobile', label: 'Mobile' },
]

const inputClass =
  'w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200'

export default function CreateProduct() {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)
    const name = formData.get('name').trim()
    const description = formData.get('description').trim()
    const imageUrl = formData.get('imageUrl').trim()

    setError('')
    setSuccess('')

    if (!name || !description) {
      setError('Enter a product name and description.')
      return
    }

    const product = {
      name,
      price: Number(formData.get('price')),
      description,
      category: formData.get('category'),
      quantity: Number(formData.get('quantity')),
      image: [{ url: imageUrl, alt: name }],
      numReview: Number(formData.get('numReview')),
      isActive: formData.has('isActive'),
    }

    setSaving(true)

    try {
      await API.post('/product/', product)
      form.reset()
      setSuccess(`${name} was created successfully.`)
    } catch (error) {
      setError(error.response?.data?.message || 'Could not create the product.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-xl space-y-5 rounded-2xl bg-white p-6 shadow-sm sm:p-8"
      >
        <h1 className="text-2xl font-bold text-gray-900">Create product</h1>

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-700">
            {error}
          </p>
        )}

        {success && (
          <p role="status" className="rounded-lg bg-green-50 p-3 text-green-700">
            {success}
          </p>
        )}

        <label className="block space-y-1">
          <span className="text-sm font-medium">Product name</span>
          <input name="name" type="text" required className={inputClass} />
        </label>

        <label className="block space-y-1">
          <span className="text-sm font-medium">Description</span>
          <textarea name="description" rows={3} required className={inputClass} />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1">
            <span className="text-sm font-medium">Price (₹)</span>
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              required
              className={inputClass}
            />
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium">Quantity</span>
            <input
              name="quantity"
              type="number"
              min="0"
              step="1"
              defaultValue={0}
              required
              className={inputClass}
            />
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium">Category</span>
            <select name="category" defaultValue="" required className={inputClass}>
              <option value="" disabled>
                Select a category
              </option>
              {categories.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium">Number of reviews</span>
            <input
              name="numReview"
              type="number"
              min="0"
              step="1"
              defaultValue={0}
              required
              className={inputClass}
            />
          </label>
        </div>

        <label className="block space-y-1">
          <span className="text-sm font-medium">Image URL</span>
          <input
            name="imageUrl"
            type="url"
            placeholder="https://example.com/product.jpg"
            required
            className={inputClass}
          />
        </label>

        <label className="flex items-center gap-2">
          <input
            name="isActive"
            type="checkbox"
            defaultChecked
            className="h-4 w-4 accent-blue-600"
          />
          <span className="text-sm font-medium">Active product</span>
        </label>

        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {saving ? 'Creating product…' : 'Create product'}
        </button>
      </form>
    </main>
  )
}