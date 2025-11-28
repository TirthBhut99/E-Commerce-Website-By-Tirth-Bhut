import React, { Fragment, useEffect, useState } from "react";
import "./Products.css";
import { useSelector, useDispatch } from "react-redux";
import { clearErrors, getProduct } from "../../actions/productAction";
import Loader from "../layout/Loader/Loader";
import ProductCard from "../Home/ProductCard";
import Pagination from "react-js-pagination";
import Slider from "@material-ui/core/Slider";
import { useAlert } from "react-alert";
import Typography from "@material-ui/core/Typography";
import MetaData from "../layout/MetaData";
import { Rating } from "@material-ui/lab";

const categories = [
  "Laptop",
  "Footwear",
  "Bottom",
  "Tops",
  "Attire",
  "Camera",
  "SmartPhones",
];

const Products = ({ match }) => {
  const dispatch = useDispatch();

  const alert = useAlert();

  const [currentPage, setCurrentPage] = useState(1);
  const [price, setPrice] = useState([0, 25000]);
  const [category, setCategory] = useState("");

  const [ratings, setRatings] = useState(0);

  const {
    products,
    loading,
    error,
    productsCount,
    resultPerPage,
    filteredProductsCount,
  } = useSelector((state) => state.products);

  const keyword = match.params.keyword;

  const setCurrentPageNo = (e) => {
    setCurrentPage(e);
  };

  const priceHandler = (event, newPrice) => {
    setPrice(newPrice);
  };
  let count = filteredProductsCount;

  useEffect(() => {
    if (error) {
      alert.error(error);
      dispatch(clearErrors());
    }

    dispatch(getProduct(keyword, currentPage, price, category, ratings));
  }, [dispatch, keyword, currentPage, price, category, ratings, alert, error]);

  const staticProducts = [
    {
      name: "Laptop",
      image: "https://i.ibb.co/VpWfhKGr/1.jpg",
      price: 67000,
      rating: 4,
      numOfReviews:8
    },
    {
      name: "Iphone 16",
      image: "https://i.ibb.co/nqgdQ7tS/2.jpg",
      price: 110000,
      rating: 4.5,
      numOfReviews:10
    },
    {
      name: "Laptop2",
      image: "https://i.ibb.co/2Bt6RTC/3.jpg",
      price: 55000,
      rating: 4,
      numOfReviews:23
    },
    {
      name: "T-Shirt",
      image: "https://i.ibb.co/LXZ944LL/4.jpg",
      price: 800,
      rating: 1.5,
      numOfReviews:18
    },
    {
      name: "T-Shirt",
      image: "https://i.ibb.co/MkJC23XC/5.jpg",
      price: 550,
      rating: 2.5,
      numOfReviews:22
    },
    {
      name: "Shoes",
      image: "https://i.ibb.co/7xC0DWPH/6.jpg",
      price: 2900,
      rating: 4.5,
      numOfReviews:30
    },
    {
      name: "Shirt",
      image: "https://i.ibb.co/zHh1k0Tt/7.jpg",
      price: 1200,
      rating: 3,
      numOfReviews:43
    },
    {
      name: "Samsung Z-Flip",
      image: "https://i.ibb.co/R493ZpML/8.jpg",
      price: 99000,
      rating: 5,
      numOfReviews:38
    },
    {
      name: "Shoes",
      image: "https://i.ibb.co/S4XJDjWR/9.jpg",
      price: 2900,
      rating: 3.8,
      numOfReviews:49
    },
    {
      name: "Samsung S21",
      image: "https://i.ibb.co/Gf1Wg4g2/20.jpg",
      price: 38000,
      rating: 4.8,
      numOfReviews:27
    },
    {
      name: "Samsung Fold",
      image: "https://i.ibb.co/KjnnLYB6/23.jpg",
      price: 78000,
      rating: 5,
      numOfReviews:35
    },
    {
      name: "Shoes",
      image: "https://i.ibb.co/QFs7JRPz/24.jpg",
      price: 3000,
      rating: 2,
      numOfReviews:40
    },
  ];

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <Fragment>
          <MetaData title="PRODUCTS -- ECOMMERCE" />
          <h2 className="productsHeading">Products</h2>

          <div className="imageGrid">
            {staticProducts.map((item) => (
              <div className="productCardStatic" key={item.name}>
                <img src={item.image} alt={item.name} />
                <p className="productName">{item.name}</p>

                <Rating
                  name="read-only-rating"
                  value={item.rating}
                  readOnly
                  precision={0.5}
                />
                <span className="reviews">({item.numOfReviews || 0} Reviews)</span>
                <span className="price">₹{item.price}</span>
              </div>
            ))}
          </div>

          <div className="products">
            {products &&
              products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
          </div>

          <div className="filterBox">
            <Typography>Price</Typography>
            <Slider
              value={price}
              onChange={priceHandler}
              valueLabelDisplay="auto"
              aria-labelledby="range-slider"
              min={0}
              max={25000}
            />

            <Typography>Categories</Typography>
            <ul className="categoryBox">
              {categories.map((category) => (
                <li
                  className="category-link"
                  key={category}
                  onClick={() => setCategory(category)}
                >
                  {category}
                </li>
              ))}
            </ul>

            <fieldset>
              <Typography component="legend">Ratings Above</Typography>
              <Slider
                value={ratings}
                onChange={(e, newRating) => {
                  setRatings(newRating);
                }}
                aria-labelledby="continuous-slider"
                valueLabelDisplay="auto"
                min={0}
                max={5}
              />
            </fieldset>
          </div>
          {resultPerPage < count && (
            <div className="paginationBox">
              <Pagination
                activePage={currentPage}
                itemsCountPerPage={resultPerPage}
                totalItemsCount={productsCount}
                onChange={setCurrentPageNo}
                nextPageText="Next"
                prevPageText="Prev"
                firstPageText="1st"
                lastPageText="Last"
                itemClass="page-item"
                linkClass="page-link"
                activeClass="pageItemActive"
                activeLinkClass="pageLinkActive"
              />
            </div>
          )}
        </Fragment>
      )};
    </Fragment>
  );
};

export default Products;
