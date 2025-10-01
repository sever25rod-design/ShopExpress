import ProductsService from "./roducts.service.js";

class ProductsController{
    constructor(){
        this.products = new ProductsService()
    }

    deleteProducts = (req, res) => {
        if (!req.params.id){
            return res.status(404).json({message: 'invalid id'})
        } 
        this.products.deleteProducts(req.params.id)

        return res.status(200).json(this.products.findall())
    }

    addNewProducts = (req, res) => {
        if (!req.body.title || !req.body.body){
            res.status(400).json({message: 'Продукт не может быть пустым'})
        } else{const newProducts= this.products.addNewProducts(req.body.title, req.body.body)
        res.status(201).json(newProducts)
        }
    }

    getAllProducts = (req, res) => {
        res.json(this.products.findall())
    }
}
export default  ProductsController