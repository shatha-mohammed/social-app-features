import React, { useContext } from "react";
import {
  Navbar as HeroUiNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Button,
} from "@heroui/react";
import { Link, useNavigate } from "react-router-dom";
import { counterContext } from "../context/counterContext.jsx";
import { authContext } from "../context/authContext.jsx";

export default function Navbar() {
  const navigate = useNavigate();
  const { counter } = useContext(counterContext);
  const { isLoggedIn, setIsLoggedIn} = useContext(authContext);

  function logOut() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  }

  return (
    <HeroUiNavbar>
      <NavbarBrand>
        <Link to={"/"} className="font-bold text-inherit">Daily Posts</Link>
      </NavbarBrand>

      <NavbarContent justify="end">
        {isLoggedIn ? (
          <>
            <NavbarItem>
              <Button color="danger" onPress={logOut}>
                Sign Out
              </Button>
            </NavbarItem>
          </>
        ) : (
          <>
            <NavbarItem>
              <Button as={Link} to="/login" variant="flat">
                Login
              </Button>
            </NavbarItem>
            <NavbarItem>
              <Button as={Link} to="/register" color="primary">
                Sign Up
              </Button>
            </NavbarItem>
          </>
        )}
      </NavbarContent>
    </HeroUiNavbar>
  );
}
