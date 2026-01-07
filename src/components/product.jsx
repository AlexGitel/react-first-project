
function Product(props) { // props beinhaltet alles aus was Produkt besteht
    return (
        <div className="card" >
            <img src={props.img} className="card-img-top" alt="..." />
            <div className="card-body">
                <h5 className="card-title">{props.title}</h5>
                <p className="card-text">{props.description}</p>
                <button onClick={props.onAdd} className="btn btn-primary">Hinzufügen</button>
            </div>
        </div>
    )
}

export default Product
