import { useState } from "react"

export default function App(){
  const [products,setProducts] = useState([
    {id:101,title:"Economics",price:28, picture:"https://m.media-amazon.com/images/I/816eZlyfFPL._UF894,1000_QL80_.jpg"},
    {id:102,title:"Psychology",price:42.8, picture:"https://m.media-amazon.com/images/I/81-1oTYr4sL.jpg"},
    {id:103,title:"Biology",price:15, picture:"https://m.media-amazon.com/images/I/816eZlyfFPL._UF894,1000_QL80_.jpg"},
    {id:104,title:"Math",price:128, picture:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6hzOK-jHpYOW1-H_UQoADSjNL4sqOYce4Hg&s"},
    {id:105,title:"Bible",price:128, picture:"https://i.thriftbooks.com/api/imagehandler/m/795E0C645CB8487E27BBB210FDB9658397DBA827.jpeg"},
    {id:106,title:"MaMedicineth",price:128, picture:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv4p-ak8uQsZSCS9jEzf5-h4M_7j4XgyOW9Q&s"}
  ])

  const [basket,setBasket] = useState([])

  const moveToCard = product => {
    const found = basket.find(item => item.id === product.id)
    if(!found){
      setBasket([...basket,{...product,quantity: 1}])
    }
    else{
      found.quantity++
      setBasket([...basket])

    }
  }

  const sorting = () => {
    let flagerForSwapinSorting = false
    for(let i = 0; i < basket.length; ++i){
      for(let j = i; j < basket.length - 1 - i; ++j){
        if(basket[j].price > basket[j + 1].price){
          flagerForSwapinSorting = true
        }
      }
    }
    if(flagerForSwapinSorting) basket.sort((a,b) => a.price - b.price)
    else basket.sort((a,b) => b.price - a.price)
    setBasket([...basket])
    flagerForSwapinSorting = false
  }

  const deleted = (item) => {
    const newBasket = basket.filter((product) => product.id !== item.id)
    setBasket([...newBasket])
  }

  const quantityMinus = (item) =>{
    for(let i = 0; i < basket.length; ++i){
      if(item.id === basket[i].id){
        basket[i].quantity--
        break
      }
    }
    setBasket([...basket])
  } 
  const quantityPlus = (item) => {
    for(let i = 0; i < basket.length; ++i){
      if(item.id === basket[i].id){
        basket[i].quantity++
        break
      }
    }
    setBasket([...basket])
  }

  return <div className="container">
    <h1 className="display-3">Shoping Card</h1>
    <div className="row">
      <div className="col-md-8">
        <h2>Products</h2>
        <div className="row">
          {
            products.map(product => <div key={product.id} className="col-md-4 my-2">
              <img 
                  src={product.picture}
                style={{width:150,height:200}}
              />
              <p>{product.title}</p>
              <strong className="text-danger">{product.price}USD</strong>
              <button onClick={() => moveToCard(product)} className="btn btn-outline-danger m-2">+</button>
            </div>)
          }
        </div>
      </div>
      <div className="col-md-4">
        <h2>Basket</h2>
        <table className="table table-dark table-bordered">
          <thead>
            <tr>
              <th>products</th>
              <th onClick={sorting}>price</th>
              <th>quantity</th>
              <th>subtotal</th>
              <th>actions</th>
            </tr>
          </thead>
          <tbody>
            {
              basket.map(item => {
                const filled = item.price * item.quantity > 500 ? "bg-success" : ""
                return <tr className={filled} key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.price}USD</td>
                  <td>x {item.quantity}</td>
                  <td>{item.price * item.quantity} USD</td>
                  <td>
                    <button onClick={() => quantityPlus(item)} className="btn btn-outline-success btn-sm">+</button>
                    <button onClick={() => quantityMinus(item)} disabled={item.quantity < 2} className="btn btn-outline-warning btn-sm">-</button>
                    <button onClick={() => deleted(item)} className="btn btn-outline-danger btn-sm">x</button>
                  </td>
                </tr>
              })
            }
          </tbody>
        </table>
      </div>
    </div>
  </div>
}