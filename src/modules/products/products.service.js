import { v4 as uuidv4 } from 'uuid';

class ProductsService {
    #products = [
        {id: uuidv4(), title: 'утки прыгают по лужам', body: 'прыгают по лужам утки'},
        {id: uuidv4(), title: 'лужи прыгают по уткам', body: 'прыги лужают по уткам'},
        {id: uuidv4(), title: 'прыжилужаютпожутком ', body: 'лужи утки попрыгают'},
    ];

    deleteProducts(id){
        this.#products = this.#products.filter(products => products.id !== id)
    }

    addNewProducts(title, body){
        const newProducts = {
            id: uuidv4(),
            title: title,
            body: body,
        }
        this.#products.push(newProducts)

        return newProducts
    }

    findall(){
        return this.#products
    }
}
export default ProductsService