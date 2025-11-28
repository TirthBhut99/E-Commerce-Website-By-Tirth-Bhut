import React, { Fragment, useEffect } from "react";
import { CgMouse } from "react-icons/all";
import "./Home.css";
import ProductCard from "./ProductCard.js";
import MetaData from "../layout/MetaData";
import { clearErrors, getProduct } from "../../actions/productAction";
import { useSelector, useDispatch } from "react-redux";
import Loader from "../layout/Loader/Loader";
import { useAlert } from "react-alert";
import { Rating } from "@material-ui/lab";


const productsList = [
  {
    name: "T-Shirt",
    images: [{ url: "https://i.ibb.co/g8S7cxM/17.jpg" }],
    price: "500",
    ratings:"3.5",
    _id: "product1",
  },
  {
    name: "Watch",
    images: [{ url: "https://i.ibb.co/XrY0hsTY/10.jpg" }],
    price: "3500",
    ratings:"3",
    _id: "product2",
  },
  {
    name: "Samsung",
    images: [{ url: "https://i.ibb.co/tMTBFX31/22.jpg" }],
    price: "60000",
    ratings:"4",
    _id: "product3",
  },
  {
    name: "Shoes",
    images: [{ url: "https://i.ibb.co/q36mNCVm/21.jpg" }],
    price: "4000",
    ratings:"4.5",
    _id: "product4",
  },
  {
    name: "T-Shirt",
    images: [{ url: "https://i.ibb.co/99KrDtQ6/14.jpg" }],
    price: "700",
    ratings:"5",
    _id: "product5",
  },
  {
    name: "Iphone",
    images: [{ url: "https://i.ibb.co/Q7pxRByM/18.jpg" }],
    price: "85000",
    ratings:"5",
    _id: "product6",
  },
  {
    name: "T-Shirt",
    images: [{ url: "https://i.ibb.co/jkHC9zNs/16.jpg" }],
    price: "550",
    ratings:"4.5",
    _id: "product7",
  },
  {
    name: "Watch",
    images: [{ url: "https://i.ibb.co/xqq5L3yV/11.jpg" }],
    price: "4800",
    ratings:"4.5",
    _id: "product8",
  },
];

const Home = () => {
  const alert = useAlert();
  const dispatch = useDispatch();
  const { loading, error, products } = useSelector((state) => state.products);

  useEffect(() => {
    if (error) {
      alert.error(error);
      dispatch(clearErrors());
    }
    dispatch(getProduct());
  }, [dispatch, error, alert]);

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <Fragment>
          <MetaData title="ECOMMERCE" />

          <div className="banner">
            <p>Welcome to Ecommerce</p>
            <h1>FIND AMAZING PRODUCTS BELOW</h1>

            <a href="#container">
              <button>
                Scroll <CgMouse />
              </button>
            </a>
          </div>

          <h2 className="homeHeading">Featured Products</h2>

          <div className="container" id="container">
          {productsList.map((product) => (
  <ProductCard key={product._id} product={product} />
))}
          </div>
        </Fragment>
      )}
    </Fragment>
  );
};

export default Home;
