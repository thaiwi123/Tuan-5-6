import React from "react";
import { NavbarDemo } from "./components/NavbarDemo";
import { ButtonDemo } from "./components/ButtonDemo";
import { CardDemo } from "./components/CardDemo";
import "./styles/main.scss";

export const App = () => (
  <>
    <NavbarDemo />
    <div className="container">
      <h1>React + Sass + Classnames + Reactstrap</h1>
      <ButtonDemo />
      <CardDemo />
    </div>
  </>
);
