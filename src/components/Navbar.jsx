import { useState } from "react";
import {Link, useNavigate} from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (search.trim()) {
            navigate(`search/${search}`)
            setSearch("");
        }
    }

    return(
        <nav>
            <h2><Link to="/">News App</Link></h2>
            <ul>
                <li><Link to="/category/business">Business</Link></li>
                <li><Link to="/category/technology">Technology</Link></li>
                <li><Link to="/category/sports">Sports</Link></li>
                <li><Link to="/category/health">Health</Link></li>
            </ul>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={search}
                    onChange = {(e) => setSearch(e.target.value)}
                    placeholder = "Search news..." 
                />
            </form>
        </nav>
    )
}

export default Navbar;
