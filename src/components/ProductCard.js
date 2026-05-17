import React from "react";
import { Card, CardContent, CardMedia, Typography, Button, Rating, Box } from "@mui/material";
import { useSnackbar } from "notistack";


const ProductCard = ({ product, addToCart, cartData }) => {

  const { name, cost, rating, image, _id } = product;
  const { enqueueSnackbar } = useSnackbar();


  const isItemInCart = (productId) => {
    return cartData.some(
      (item) => item.productId === productId
    );
  };
  
  

  return (
    <Card>
      <CardMedia
        component="img"
        height="200"
        image={image}
        alt={name}
      />

      <CardContent>
        <Typography variant="subtitle1">
          {name}
        </Typography>

        <Typography variant="subtitle2">
          ${cost}
        </Typography>

        <Rating value={rating} readOnly />

        <Box mt={2}>
        <Button
  variant="contained"
  fullWidth
  onClick={() => {
    if (isItemInCart(_id)) {
      enqueueSnackbar(
        "Item already in cart. Use the cart sidebar to update quantity or remove item.",
        { variant: "warning" }
      );
      
      return;
    }

    addToCart(_id, 1);
  }}
>
  ADD TO CART
</Button>

        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
