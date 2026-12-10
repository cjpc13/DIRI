import React from "react";
import { BrowserRouter, Navigate, NavLink, Outlet, Route, Routes, Link } from "react-router";
import "./App.css";
import ItemsPage from "./views/pages/ItemPage";
import NavigationMenu from "./views/components/NavigationMenu";

const HelpLayout: React.FC = () => {
    return (
        <div>
            <h1>Ayuda</h1>

            <nav className="help-navigation">
                <NavLink to="faq">
                    Preguntas frecuentes
                </NavLink>

                <NavLink to="reference">
                    Referencia
                </NavLink>
            </nav>

            <Outlet />
        </div>
    );
};

const FAQPage: React.FC = () => {
    return (
        <div>
            <h2>Preguntas frecuentes</h2>

            <h3>¿Cómo puedo consultar un producto?</h3>
            <p>Accede a la página de productos y selecciona el producto que quieras consultar.</p>

            <h3>¿Cómo puedo buscar un producto?</h3>
            <p>Introduce su identificador o nombre en el buscador y pulsa Buscar.</p>
        </div>
    );
};

const ReferencePage: React.FC = () => {
    return (
        <div>
            <h2>Referencia</h2>
            <p>Aquí encontrarás información sobre los productos disponibles.</p>
        </div>
    );
};

const NoMatch: React.FC = () => {
    return (
        <div>
            <h1>Página no encontrada</h1>
            <p>La página que buscas no existe.</p>

            <Link to="/items">
                Volver a productos
            </Link>
        </div>
    );
};

function App() {
    return (
        <BrowserRouter>
            <div className="app">

                <NavigationMenu />

                <main>
                    <Routes>
                        <Route path="/" element={<Navigate to="/items" replace />}/>
                        <Route path="/items/:id?" element={<ItemsPage />}/>
                        <Route path="/help" element={<HelpLayout />}>
                            <Route index element={<Navigate to="faq" replace />}/>
                            <Route path="faq" element={<FAQPage />}/>
                            <Route path="reference" element={<ReferencePage />}/>
                        </Route>
                        <Route path="*" element={<NoMatch />}/>
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
