import React from "react";
import { NavLink, useNavigate, useLocation } from "react-router";
import "./NavigationMenu.css";

const NavigationMenu: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isHelpActive = location.pathname.startsWith("/help");

    return(
        <nav className="navigation-menu">
            <NavLink to="/items" end>
                Productos
            </NavLink>

            <button type="button" className={isHelpActive ? "active" : ""}
            onClick={() => navigate("/help/faq")}>
                Ayuda
            </button>
        </nav>
    );
};

export default NavigationMenu;