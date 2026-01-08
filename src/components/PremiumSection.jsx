import { Link } from "react-router-dom";
import { FaStar, FaPlus } from "react-icons/fa";
import productsData from "../data/productsData";

const PremiumSection = () => {
  console.log(productsData);
  const PremimumData = productsData.filter(
    (item) => item.category === "Premium Category"
  );
  console.log(PremimumData);

  return (
    <div className="PremiumSection sectionCss ">
      <div className="Sectionheader">
        <h1>Premium Collection</h1>
        <p>
          <Link to="/PremiumPage">Explore</Link>
        </p>
      </div>
      <div className="CardsSection ">
        {PremimumData.slice(0, 5).map((item, i) => (
          <div key={i} className="Card cardCss  ">
            <div className="addIcon">
              <FaPlus />
            </div>
            <div className="productImg ">
              <img src={item.image} alt="Producg Img" className="" />
            </div>
            <div className="productDetails">
              <div className="productTitle">
                <h1>{item.name}</h1>
                <h6>{item.category}</h6>
              </div>
              <div className="productRank">
                {Array.from({ length: 6 }, (_, index) => (
                  <FaStar
                    key={index}
                    className={
                      index < item.rating ? "text-yellow-400" : "text-gray-300"
                    }
                  />
                ))}
                <span className="ProductReviews ml-2 text-gray-500">
                  ({item.reviews})
                </span>
              </div>
              <div className="productPrice">
                <h1>Rs. {item.price}</h1>
                <p>Rs. {item.originalPrice}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PremiumSection;
