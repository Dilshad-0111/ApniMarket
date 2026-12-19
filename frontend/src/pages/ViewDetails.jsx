import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import API from '../api'

const formatPrice = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
})

export default function ViewDetails() {
  const [adding, setAdding] = useState(false)
  const [cartMessage, setCartMessage] = useState('')
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [failedImageUrl, setFailedImageUrl] = useState(null)

  //add to cart
  async function handleAddToCart() {
    if (adding || !product?.isActive || product.quantity < 1) return

    setAdding(true)
    setCartMessage('')

    try {
      await API.post('/cart/items', {
        productId: product._id,
      })

      setCartMessage('Added to your cart.')
    } catch (error) {
      setCartMessage(
        error.response?.status === 401
          ? 'Please log in to add products to your cart.'
          : error.response?.data?.message || 'Could not add this product.'
      )
    } finally {
      setAdding(false)
    }
  }

  useEffect(() => {
    let ignore = false

    async function fetchProduct() {
      setLoading(true)
      setError('')
      setProduct(null)
      setFailedImageUrl(null)

      try {
        const { data } = await API.get(`/product/${id}`)

        if (!ignore) {
          setProduct(data.product ?? null)
        }
      } catch (error) {
        if (!ignore) {
          setError(
            error.response?.data?.message || 'Could not load this product.'
          )
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    fetchProduct()

    return () => {
      ignore = true
    }
  }, [id])

  if (loading) {
    return <p role="status" className="p-8 text-center">Loading product…</p>
  }

  if (error) {
    return <p role="alert" className="p-8 text-center text-red-700">{error}</p>
  }

  if (!product) {
    return <p className="p-8 text-center">Product not found.</p>
  }

  const image = product.image?.[0]
  const showImage = image?.url && image.url !== failedImageUrl
  const inStock = product.quantity > 0
  const available = product.isActive === true && inStock

  let buttonLabel = 'Add to cart'

  if (!product.isActive) {
    buttonLabel = 'Product unavailable'
  } else if (!inStock) {
    buttonLabel = 'Out of stock'
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 sm:py-14">
      <article className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-2">
        <div className="flex min-h-72 items-center justify-center bg-slate-50 p-6 sm:p-10">
          {showImage ? (
            <img
              src={image.url}
              alt={image.alt || product.name}
              onError={() => setFailedImageUrl(image.url)}
              className="max-h-96 w-full object-contain"
            />
          ) : (
            <p className="text-sm text-slate-500">Image unavailable</p>
          )}
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-700">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {product.name}
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {product.numReview} {product.numReview === 1 ? 'review' : 'reviews'}
          </p>

          <p className="mt-5 leading-relaxed text-slate-600">
            {product.description}
          </p>

          <div className="mt-6 border-t border-slate-200 pt-6">
            <p className="text-3xl font-bold text-slate-900">
              {formatPrice.format(product.price)}
            </p>

            <p
              className={`mt-2 text-sm font-medium ${inStock ? 'text-emerald-700' : 'text-rose-700'
                }`}
            >
              {inStock ? `${product.quantity} in stock` : 'Out of stock'}
            </p>

            <button
              type="button"
              disabled={!available || adding}
              onClick={handleAddToCart}
              className="mt-5 w-full rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-600"
            >
              {adding ? 'Adding…' : buttonLabel}
            </button>

            {cartMessage && (
              <p role="status" className="mt-2 text-sm text-slate-700">
                {cartMessage}
              </p>
            )}
          </div>
        </div>
      </article>
    </main>
  )
}