import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../api'

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
})

const controlClass =
  'rounded-lg border border-slate-300 px-3 py-1.5 hover:bg-slate-100 disabled:opacity-40'

export default function Cart() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [loginRequired, setLoginRequired] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadCart() {
      try {
        const { data } = await API.get('/cart', { signal: controller.signal })
        if (!controller.signal.aborted) setItems(data.items)
      } catch (error) {
        if (controller.signal.aborted) return
        if (error.response?.status === 401) {
          setLoginRequired(true)
        } else {
          setError(error.response?.data?.message || 'Could not load your cart.')
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadCart()
    return () => controller.abort()
  }, [])

  async function changeItem(itemId, cartQuantity) {
    setUpdating(true)
    setError('')
    const path = '/cart/items/' + itemId

    try {
      if (cartQuantity === 0) {
        await API.delete(path)
      } else {
        await API.patch(path, { cartQuantity })
      }

      const { data } = await API.get('/cart')
      setItems(data.items)
    } catch (error) {
      if (error.response?.status === 401) {
        setLoginRequired(true)
      } else {
        setError(error.response?.data?.message || 'Could not complete the cart update.')
      }
    } finally {
      setUpdating(false)
    }
  }

  const subtotal = items.reduce((sum, { product, cartQuantity }) => {
    if (!product?.isActive || cartQuantity > product.quantity) return sum
    return sum + product.price * cartQuantity
  }, 0)

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900">
      <section className="mx-auto max-w-3xl space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold">Your cart</h1>
          <Link to="/" className="font-medium text-blue-700 hover:underline">
            Continue shopping
          </Link>
        </header>

        {loading && <p role="status">Loading cart…</p>}
        {error && <p role="alert" className="text-red-700">{error}</p>}

        {loginRequired ? (
          <p>
            <Link to="/login" className="text-blue-700 underline">Log in</Link>
            {' to view your cart.'}
          </p>
        ) : !loading && (
          <>
            {!error && items.length === 0 && <p>Your cart is empty.</p>}

            {items.map(({ _id, product, cartQuantity }) => {
              const name = product?.name ?? 'Product unavailable'
              const image = product?.image?.[0]
              const available = product?.isActive && cartQuantity <= product.quantity

              return (
                <article key={_id} className="flex flex-wrap gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  {image?.url && (
                    <img src={image.url} alt={image.alt || name} className="h-24 w-24 rounded-lg bg-slate-50 object-contain" />
                  )}
                  <div className="min-w-48 flex-1">
                    <h2 className="text-lg font-semibold">{name}</h2>
                    {product && <p className="text-slate-600">{currency.format(product.price)} each</p>}
                    {!available && (
                      <p className="text-sm text-red-700">Unavailable at this quantity.</p>
                    )}
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        className={controlClass}
                        aria-label={'Decrease quantity for ' + name}
                        disabled={updating || !product?.isActive || cartQuantity <= 1 || cartQuantity - 1 > product.quantity}
                        onClick={() => changeItem(_id, cartQuantity - 1)}
                      >
                        −
                      </button>
                      <span>Quantity: {cartQuantity}</span>
                      <button
                        type="button"
                        className={controlClass}
                        aria-label={'Increase quantity for ' + name}
                        disabled={updating || !available || cartQuantity >= product.quantity}
                        onClick={() => changeItem(_id, cartQuantity + 1)}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        disabled={updating}
                        onClick={() => changeItem(_id, 0)}
                        className="text-sm font-medium text-red-700 hover:underline disabled:opacity-40"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  {available && <p className="font-semibold">{currency.format(product.price * cartQuantity)}</p>}
                </article>
              )
            })}

            {items.length > 0 && (
              <p className="rounded-xl bg-slate-900 p-4 text-right text-lg font-semibold text-white">
                Subtotal: {currency.format(subtotal)}
              </p>
            )}
          </>
        )}
      </section>
    </main>
  )
}
