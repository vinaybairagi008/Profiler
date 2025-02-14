// Header.js
import React from 'react';
import "../components/header.css";

export default function Header({ name }) {
    return (
        <header className='header'>
            <nav className="navbar navbar-light navbarClr">
                <div className="flex container-fluid">
                    <a className="navbar-brand" href="/"><h4>Profiler</h4></a>
                    {/* {name && <h4>{name}</h4>} */}
                </div>
            </nav>
        </header>
    );
}
