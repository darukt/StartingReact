import './App.css'

import { products } from './data/product'

function UserCard(){
 
  return (
    <>
    <div className='Cards'>
        {products.map((product) => (
        <div className='card'>
            <img src={product.avatar} alt={product.title} width={80} />
            <h3>{product.title}</h3>
            <p>${product.price}</p>
            <p>{product.inStock ? "In Stock" : "Out of Stock"}</p>
            <button>More</button>
        </div>
        ))}
    </div>
    </>
  )
}

export default UserCard