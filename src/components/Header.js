import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Button, Avatar, Stack } from "@mui/material";
import Box from "@mui/material/Box";
import React from "react";
import { useHistory } from "react-router-dom";
import "./Header.css";

const Header = ({ hasHiddenAuthButtons, search }) => {
  const history = useHistory();

  const username = localStorage.getItem("username");
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("balance");
    history.push("/");
  };

  return (
    <Box className="header">
      {/* Logo */}
      <Box className="header-title">
        <img src="logo_light.svg" alt="QKart-icon" />
      </Box>

      {/* Search Bar (Important for Products tests) */}
      {search && <Box className="search-desktop">{search}</Box>}

      {/* Back to explore */}
      <Button
        className="explore-button"
        startIcon={<ArrowBackIcon />}
        variant="text"
        onClick={() => history.push("/")}
      >
        Back to explore
      </Button>

      {/* Right side actions */}
      {!hasHiddenAuthButtons && (
        <>
          {!isLoggedIn ? (
            <Stack direction="row" spacing={2}>
              <Button onClick={() => history.push("/login")}>Login</Button>
              <Button onClick={() => history.push("/register")}>
                Register
              </Button>
            </Stack>
          ) : (
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar
                src={`https://ui-avatars.com/api/?name=${username}`}
                alt={username}
              />
              <span>{username}</span>
              <Button onClick={handleLogout}>Logout</Button>
            </Stack>
          )}
        </>
      )}
    </Box>
  );
};

export default Header;
