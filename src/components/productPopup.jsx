import { Popup } from "react-leaflet";

function ProductPopup({ title, products = [] }) {
  const getStockClass = (saldo) => {
    if (Number(saldo) === 0) return "outOfStock";
    if (saldo < 10) return "lowStock";
    return "inStock";
  };

  return (
    <Popup minWidth={280} maxWidth={340}>
      <div className="productPopup">
        <h3>{title}</h3>

        {products.length > 0 && (
          <>
            <div className="popupHeader">
              <span>Tuotteen mitat</span>
              <span>Varastossa</span>
            </div>

            {products.map((product) => (
              <div className="popupProduct" key={product.id}>
                <span>{product.puun_koko.replace(/x/gi, " × ")} mm</span>

                <span className={`popupStock ${getStockClass(product.saldo)}`}>
                  {product.saldo} kpl
                </span>
              </div>
            ))}
          </>
        )}
      </div>
    </Popup>
  );
}

export default ProductPopup;
