import './nav.css';

function Nav() {
    return (
        <nav className="nav"> 
            <ul className="nav-list">
                <li className="nav-item"><a href="#">Home</a></li>
                <li className="nav-item"><a href="#">About</a></li>
                <li className="nav-item"><a href="#">Contact</a></li>
            </ul>
        </nav>
    )
}

export default Nav;