
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';

function Header({ user, setUser }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate ('/');
    setUser(null);
  }
    return (
  <header className="header">
    <div className="nav-container">
      <div className="logo"> SMART <span>HIRE</span></div>
      <nav className="nav-buttons">
        <Link to="/" className="nav-button">Home</Link>
        <Link to="/upload" className="nav-button">Upload Resume</Link>

        {user ? (
        <>
        
        <button className="logout-button" onClick={handleLogout}>Log out</button>
        </>
        ) : (
        <Link to="/login" className="nav-button">Log in</Link>
        )}
      </nav>
    </div>
  </header>
    );
}
export default Header;