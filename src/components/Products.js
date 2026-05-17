import { Search, SentimentDissatisfied } from "@mui/icons-material";
import {
  CircularProgress,
  Grid,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import axios from "axios";
import { useSnackbar } from "notistack";
import React, { useEffect, useState } from "react";
import { config } from "../App";
import Footer from "./Footer";
import Header from "./Header";

import ProductCard from "./ProductCard";
import "./Products.css";
import Cart from "./Cart";


/**
 * @typedef {Object} Product
 * @property {string} name
 * @property {string} category
 * @property {number} cost
 * @property {number} rating
 * @property {string} image
 * @property {string} _id
 */
 
 
const Products = () => {
  const { enqueueSnackbar } = useSnackbar();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [cartData, setCartData] = useState([]);
  const token = localStorage.getItem("token");

  // -------- Fetch All Products --------
  const performAPICall = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${config.endpoint}/products`);
      setProducts(response.data);
    } catch (error) {
      enqueueSnackbar(
        "Something went wrong. Check that the backend is running.",
        { variant: "error" }
      );
    } finally {
      setLoading(false);
    }
  };
  const addToCart = async (productId, qty) => {
    if (!token) {
      enqueueSnackbar("Login to add an item to the Cart", {
        variant: "warning",
      });
      return;
    }
  
    try {
      const response = await axios.post(
        `${config.endpoint}/cart`,
        { productId, qty },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
  
      // MUST use response.data directly
      setCartData(response.data);
  
    } catch (error) {
      enqueueSnackbar("Could not update cart", {
        variant: "error",
      });
    }
  };
    
  // -------- Search Products --------
  const performSearch = async (text) => {
    if (!text) {
      performAPICall();
      return;
    }
  
    try {
      const response = await axios.get(
        `${config.endpoint}/products/search?value=${text}`
      );
      setProducts(response.data);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        setProducts([]);
      } else {
        enqueueSnackbar("Search failed", { variant: "error" });
      }
    }
  };
  useEffect(() => {
    const init = async () => {
      setLoading(true);
  
      try {
        // Fetch products
        const productsResponse = await axios.get(
          `${config.endpoint}/products`
        );
        setProducts(productsResponse.data);
  
        // Fetch cart if logged in
        if (token) {
          const cartResponse = await axios.get(
            `${config.endpoint}/cart`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          setCartData(cartResponse.data);
        }
  
      } catch (error) {
        enqueueSnackbar(
          "Something went wrong. Check backend.",
          { variant: "error" }
        );
      } finally {
        setLoading(false);
      }
    };
  
    init();
  }, [token, enqueueSnackbar]);
  
  
  
  


  // -------- Debounce Search --------
  useEffect(() => {
    const timer = setTimeout(() => {
      performSearch(searchText);
    }, 500);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  return (
    <div>
      <Header 
  search={
    <TextField
      size="small"
      fullWidth
      value={searchText}
      onChange={(e) => {
        setSearchText(e.target.value);
      }}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <Search color="primary" />
          </InputAdornment>
        ),
      }}
      placeholder="Search for items/categories"
    />
  }
/>


<Grid container spacing={2} padding={2}>
  <Grid item xs={12} md={9}>
    <Grid container spacing={2}>
    {loading ? (
  <Box
    display="flex"
    flexDirection="column"
    alignItems="center"
    width="100%"
    marginTop="2rem"
  >
    <CircularProgress />
    <Typography>Loading Products...</Typography>
  </Box>
) : products.length === 0 ? (
  <Box
    display="flex"
    flexDirection="column"
    alignItems="center"
    width="100%"
    marginTop="2rem"
  >
    <SentimentDissatisfied fontSize="large" />
    <Typography>No products found</Typography>
  </Box>
) : (
  products.map((product) => (
    <Grid item xs={6} md={4} key={product._id}>
      <ProductCard
  product={product}
  addToCart={addToCart}
  cartData={cartData}
/>

    </Grid>
  ))
)}

    </Grid>
  </Grid>

  {token && (
    <Grid item xs={12} md={3}>
      <Cart
  products={products}
  cartData={cartData}
  handleQuantity={addToCart}
/>

    </Grid>
  )}
</Grid>


<Footer />
</div>
);
  };



  

export default Products;
