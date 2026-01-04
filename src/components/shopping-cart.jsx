
function ShoppingCart({ yourChoice }) {
    return (
        <div className="shopping-cart">
            <h3>Warenkorb</h3>

            {yourChoice.length === 0 ? (
                <div>Warenkorb ist leer</div>
            ) :
                (
                    yourChoice.map((item) => (
                        <div key={item.id}>
                            {item.amount} x {item.title} {item.price.toFixed(2)}€
                        </div>
                    ))
                )}
        </div>
    )
}

export default ShoppingCart