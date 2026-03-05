import React, { useState, useEffect } from "react";
import { useCookies } from "react-cookie";
import { Link } from "react-router-dom";
import CssBaseline from "@mui/material/CssBaseline";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import moneyIcon from "../assets/cash-icon.svg";
import descriptionIcon from "../assets/description-icon.svg";
import foodLidIcon from "../assets/food-lid.svg";
import timeIcon from "../assets/time-icon.svg";
import TopBarAuth from "./TopBarAuth";
import LoginAgain from "./LoginAgain";

export default function MenuManage() {
  const [cookies] = useCookies(["access_token"]);
  const [menuData, setMenuData] = useState([]);
  const userId = localStorage.userID; // Assuming you have stored the userID in localStorage

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/api/menu/getMenu/${userId}`
        );
        if (response.ok) {
          const data = await response.json();
          setMenuData(data);
        } else {
          console.error("Error fetching menu data:", response.statusText);
        }
      } catch (error) {
        console.error("Error fetching menu data:", error);
      }
    };

    if (userId) {
      fetchMenuData();
    }
  }, [userId]);

  if (!cookies.access_token) {
    // Render a Link to the login page if access_token is not present
    return (
      <div>
        <LoginAgain />
      </div>
    );
  }

  return (
    <div>
      <React.Fragment>
        <CssBaseline />
        <TopBarAuth />
        <Typography
          variant="h5"
          style={{
            fontFamily: "Inter, sans-serif",
            textAlign: "center",
            fontWeight: "bold",
            marginTop: "1.5rem",
          }}
        >
          Manage Your Menu Here
          <br />
          <Link to="/createItem">Add items</Link>
        </Typography>

        {/* Render your menu data with Material-UI cards */}
        {menuData.map((menuItem) => (
          <Card key={menuItem._id} style={{ margin: "1rem" }}>
            <CardContent>
              {/* Display menu item details */}
              <span style={{ display: "flex" }}>
                <img src={foodLidIcon} height={30} alt="Money Icon" />
                <Typography marginTop={"5px"} fontSize={22} fontWeight={"bold"}>
                  {menuItem.name}
                </Typography>
              </span>
              <span style={{ display: "flex" }}>
                <img src={moneyIcon} height={40} alt="Money Icon" />
                <Typography marginTop={"5px"} fontSize={22} fontWeight={"bold"}>
                  Rs.{menuItem.price}
                </Typography>
              </span>
              <span style={{ display: "flex" }}>
                <img src={descriptionIcon} height={30} alt="Money Icon" />
                <Typography marginTop={"5px"} fontSize={18}>
                  {menuItem.description}
                </Typography>
              </span>{" "}
              <br />
              <span style={{ display: "flex" }}>
                <img src={timeIcon} height={30} alt="Money Icon" />
                <Typography marginTop={"5px"} fontSize={18}>
                  {menuItem.cookingTime} mins
                </Typography>
              </span>
              {/* Add more details as needed */}
            </CardContent>
          </Card>
        ))}
      </React.Fragment>
    </div>
  );
}
