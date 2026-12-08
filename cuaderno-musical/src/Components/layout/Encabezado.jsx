import React from 'react'
import logo from '../../assets/logo/logo.png'
import '../../styles/encabezado.css';
import { useState } from 'react';
import Inicio from '../../Pages/Inicio';
import { Link, useLocation } from "react-router";

function Encabezado() {
    const location = useLocation();




    return (
        <nav className="navbar navbar-expand-md navbar-dark navbar-custom ">
            <div className="container-fluid">


                <Link className="navbar-brand d-flex align-items-center gap-2" to="/Inicio">
                    <div className="logo-icon">
                        <img className='imagen-logo' src={logo} alt="logo Cancionero ZOE" />
                    </div>

                    <div >
                        <h6 className="mb-0">Cancionero</h6>
                        <h5>ZOE</h5>
                    </div>
                </Link>


                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#menuNavbar"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>


                <div className="collapse navbar-collapse" id="menuNavbar">

                    <ul className="navbar-nav mx-auto gap-lg-3">

                        <li className='nav-item'>
                            <Link className='nav-link' to="/Inicio">Inicio</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/Cancionero">Canciones</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/Repertorios">Repertorios</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/Herramientas">Herramientas</Link>
                        </li>



                    </ul>


                    <div className="d-flex align-items-center gap-2">

                        <div className="ambiente">
                            <label htmlFor="btn"><i className="bi bi-moon"></i></label>
                            <input type="checkbox" className="boton" id="btn" />
                            <label htmlFor="btn"></label>
                            <label htmlFor="btn"><i className="bi bi-sun"></i></label>
                        </div>


                        <button className="btn btn-login">
                            <Link to="/Login" className='login-sesion' state={{ background: location }}>Iniciar sesión</Link>
                        </button>

                        <button className="btn btn-register">
                            Registrarse
                        </button>

                    </div>

                </div>

            </div>
        </nav>
    );
}

export default Encabezado;