import React from 'react'
import { Link } from 'react-router-dom';
import './home.css';

function Home() {
    return (
        <>
            <header className='navbar'>

                {/* Left Section — Search */}
                <div className='left-section'>
                    <div className='search-container'>
                        <i class="fa-solid fa-magnifying-glass"></i>
                        <input type="text" placeholder='Search...' className='search-bar' />
                    </div>

                </div>

                {/* Center Section — Logo + Name */}
                <div className='centre-section'>
                    <pre>   <i class="fa-solid fa-bread-slice"></i></pre>

                    <h1 className="site-name">Maca's <br /><pre>   Cafe</pre> </h1>
                </div>

                {/* Right Section — Navbar */}
                <nav className='right-section'>
                    <Link to="/">Home</Link>
                    <Link to="/menu">Menu</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contacts">Contacts</Link>
                </nav>

            </header>

            <div className='hero-container'>
                
                <div className='img'>
                    <img src="/images/honey.png" alt="Image Error" />
                </div>


                <div className='recipe-container'>
                    <h1>Raspberry/Coconut</h1>
                    <div className='recipe'>
                        <b><p>Ingredients:-</p></b>
                        
                        <ul>
                            <li>Lorem, ipsum dolor sit amet <br />consectetur adipisicing.</li>
                            <li>Lorem ipsum dolor sit, amet consectetur.</li>
                            <li>Lorem ipsum, dolor sit amet consectetur laudantium!</li>
                            <li>Lorem ipsum dolor sit amet, <br />consectetur adipisicing.</li>
                        </ul>
                        <button type="submit">BUY</button>
                    </div>
                </div>
            </div>


        </>
    );
}

export default Home