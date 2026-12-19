import mongoose from 'mongoose'
import CartItem from '../model/orderSchema.js'
import Product from '../model/productSchema.js'

const getUserId = (req) => req.user?.userId

export async function addToCart(req, res, next) {
  const { productId } = req.body ?? {}

  if (!mongoose.isObjectIdOrHexString(productId)) {
    return res.status(400).json({ message: 'Invalid product ID.' })
  }

  try {
    const product = await Product.findById(productId)
      .select('quantity isActive')

    if (!product) {
      return res.status(404).json({ message: 'Product not found.' })
    }

    if (product.isActive !== true || product.quantity < 1) {
      return res.status(409).json({ message: 'Product is unavailable.' })
    }

    const item = { user: getUserId(req), product: productId }
    const filter = { ...item, cartQuantity: { $lt: product.quantity } }
    const increment = { $inc: { cartQuantity: 1 } }

    const updated = await CartItem.updateOne(filter, increment)

    if (updated.modifiedCount === 1) {
      return res.json({ message: 'Cart updated.' })
    }

    try {
      await CartItem.create({ ...item, cartQuantity: 1 })
      return res.status(201).json({ message: 'Added to your cart.' })
    } catch (error) {
      if (error.code !== 11000) throw error

      // The row may have been created by another request.
      const retried = await CartItem.updateOne(filter, increment)

      if (retried.modifiedCount === 1) {
        return res.json({ message: 'Cart updated.' })
      }

      return res.status(409).json({ message: 'Quantity limit reached.' })
    }
  } catch (error) {
    return next(error)
  }
}

export async function getMyCart(req, res, next) {
  try {
    const items = await CartItem.find({ user: getUserId(req) })
      .populate('product', 'name price image quantity isActive')
      .sort({ createdAt: -1 })

    return res.json({ items })
  } catch (error) {
    return next(error)
  }
}

export async function updateCartQuantity(req, res, next) {
  const { itemId } = req.params
  const { cartQuantity } = req.body ?? {}

  if (!mongoose.isObjectIdOrHexString(itemId)) {
    return res.status(400).json({ message: 'Invalid cart item ID.' })
  }

  if (!Number.isSafeInteger(cartQuantity) || cartQuantity < 1) {
    return res.status(400).json({ message: 'Enter a positive whole number.' })
  }

  try {
    const filter = { _id: itemId, user: getUserId(req) }
    const item = await CartItem.findOne(filter)
      .populate('product', 'quantity isActive')

    if (!item) {
      return res.status(404).json({ message: 'Cart item not found.' })
    }

    if (item.product?.isActive !== true || cartQuantity > item.product.quantity) {
      return res.status(409).json({ message: 'Requested quantity is unavailable.' })
    }

    const result = await CartItem.updateOne(filter, { $set: { cartQuantity } })

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Cart item not found.' })
    }

    return res.json({ message: 'Quantity updated.' })
  } catch (error) {
    return next(error)
  }
}

export async function removeCartItem(req, res, next) {
  const { itemId } = req.params

  if (!mongoose.isObjectIdOrHexString(itemId)) {
    return res.status(400).json({ message: 'Invalid cart item ID.' })
  }

  try {
    const result = await CartItem.deleteOne({
      _id: itemId,
      user: getUserId(req),
    })

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Cart item not found.' })
    }

    return res.json({ message: 'Item removed.' })
  } catch (error) {
    return next(error)
  }
}