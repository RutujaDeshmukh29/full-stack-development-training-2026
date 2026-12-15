function Card({ image, title, price, colors = [], onAddToBag }) {
  return (
    <article className="product-card">
      <div className="product-img-box">
        <img src={image} alt={title} />
      </div>

      <h3 className="product-title">{title}</h3>
      <p className="product-price">${price.toFixed(2)}</p>

      <div className="card-bottom">
        <div className="card-dots">
          {colors.map((hex) => (
            <span
              key={hex}
              className="card-dot"
              style={{ backgroundColor: hex }}
              aria-hidden="true"
            />
          ))}
        </div>

        <button type="button" className="add-bag-btn" onClick={onAddToBag}>
          + Bag
        </button>
      </div>
    </article>
  );
}

export default Card;
