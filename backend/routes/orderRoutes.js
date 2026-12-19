import express from "express";
import { authentication } from "../middlewares/authMiddleware.js";
import {
  addToCart,
  getMyCart,
  updateCartQuantity,
  removeCartItem,
} from '../controllers/orderController.js'

const router=express.Router()
router.post('/items', authentication, addToCart)
router.get('/', authentication, getMyCart)
router.patch('/items/:itemId', authentication, updateCartQuantity)
router.delete('/items/:itemId', authentication, removeCartItem)

export default router