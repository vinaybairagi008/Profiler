import React from 'react';
import "../components/header.css";
import { Link } from 'react-router-dom';

export default function Header({ name }) {
    return (
        <header className='header'>
            <nav className="navbar navbar-light navbarClr">
                <div className="flex container-fluid">
                    <Link className="navbar-brand" href="/"><h4>Profiler</h4></Link>
                    {/* {name && <h4>{name}</h4>} */}
                </div>
            </nav>
        </header>
    );
}
