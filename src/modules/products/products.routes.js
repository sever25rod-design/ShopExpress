import { Router } from 'express'
import ProductsController from './products.controller.js'

const ProductsController = new ProductsController()
const router = Router()

router.get('/products', ProductsController.getAllProducts)
router.post('/createProducts', ProductsController.addNewProducts)
router.delete('/products/delete/:id', ProductsController.deleteProducts)
export default router