import React from "react";
import {
  Navbar as HeroNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Button,
} from "@heroui/react";
import {Link,  useNavigate } from "react-router-dom";
import AuthContext from "../Context/AuthContext.js";
import { useContext } from "react";


export const AcmeLogo = () => {
  return (
    <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
      <path
        clipRule="evenodd"
        d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};
const Navbar = () => {
  const { isloggedin, setisloggedin } = useContext(AuthContext);
  const navigate = useNavigate();
  function logout() {
    localStorage.removeItem("userToken");
        setisloggedin(false);

    navigate("/login");
  }

  return (
    <>
      <HeroNavbar className="  sticky top-0 z-50  bg-gray-200 ">
        <NavbarBrand>
          <AcmeLogo />
          <p className="font-bold text-inherit">
            <Link to="/">Arcin</Link>
          </p>
        </NavbarBrand>

        <NavbarContent justify="end">
          {isloggedin ? (
            <NavbarItem>
              <Button
                onPress={logout}
                color="danger"
                href="/register"
                variant="flat"
              >
                Sign Out
              </Button>
            </NavbarItem>
          ) : (
            <>
              <NavbarItem className=" flex">
                <Button color="default" href="/login" variant="flat">
                  Login
                </Button>{" "}
              </NavbarItem>
              <NavbarItem>
                <Button color="primary" href="/register" variant="flat">
                  Sign Up
                </Button>
              </NavbarItem>
            </>
          )}
        </NavbarContent>
      </HeroNavbar>
    </>
  );
};

export default Navbar;
