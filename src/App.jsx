import { useState } from 'react';
import './App.css';
import Navbar from './components/navbar';
import Product from './components/product';
import ShoppingCart from './components/shopping-cart';

function App() {

  const [itemsInCart, setItemsInCart] = useState([]) // leerer Warenkorb als Startwert und leeres Array

  const products = [ // Produkten Array definieren
    { id: 1, amount: 1, title: 'Äpfel', description: 'von Bodensee, 1kg', img: 'src/assets/img/apples.jpg', price: 2.49 },
    { id: 2, amount: 1, title: 'Tomaten', description: 'aus Deutschland, 1kg', img: 'src/assets/img/tomatoes.jpg', price: 2.99 },
    { id: 3, amount: 1, title: 'Orangen', description: 'aus Spanien, 1kg', img: 'src/assets/img/oranges.jpg', price: 2.99 },
    { id: 4, amount: 1, title: 'Granatapfel', description: 'aus Spanien, 1 St.', img: 'src/assets/img/pomegranate.jpg', price: 0.99 },
  ]

  const addToCart = (chosenProduct) => {

    setItemsInCart(prevCart => { //  gehe durch den aktuellen Warenkorb
      const existingProduct = prevCart.find(item => item.id === chosenProduct.id);
      // Produkt im Warenkorb = dem Produkt mit derselben ID wie das geklickte Produkt.“

      if (existingProduct) { //wenn gefunden,dann baue daraus einen neuen Warenkorb.

        return prevCart.map(item => item.id === chosenProduct.id ? {
          // erhöhe die Menge und den Preis
          ...item, amount: item.amount + 1, price: item.price + chosenProduct.price

        } : item //sonst alles bleibt gleich
        );
      }

      return [ // füge Produkt neu hinzu, return neuen Warenkorb
        ...prevCart, { ...chosenProduct, amount: 1 }
      ];
    });
  };

  return (
    <>
      <Navbar />

      <div className='main-container'>
        <div className='products-container'>

          {products.map((chosenProduct) => ( // mit map durch array gehen
            <Product
              key={chosenProduct.id}
              img={chosenProduct.img}
              amount={chosenProduct.amount}
              title={chosenProduct.title}
              price={chosenProduct.price}
              description={chosenProduct.description}

              onAdd={() => addToCart(chosenProduct)}
            />
          ))}

        </div>

        <ShoppingCart yourChoice={itemsInCart} />

      </div>
    </>

  )
}
export default App
