import { Link } from 'react-router'

function Navbar({ user, setUser }) {


  function logOut(){
    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <header className='navbar-shell'>
      <nav className='navbar'>
        <Link className='nav-brand' to='/'>
          <span>Food</span>
          <strong>Cal</strong>
        </Link>

        <div className='nav-links'>
          <Link className='nav-item' to='/'>Homepage</Link>

          {user ? (
            <>
              <Link className='nav-item' to='/dashboard'>Dashboard</Link>
              <Link className='nav-item' to='/packages'>Packages</Link>
              <Link className='nav-item' to='/meals'>Meals</Link>
            </>
          ) : (
            <>
              <Link className='nav-item' to='/sign-up'>Sign up</Link>
              <Link className='nav-item' to='/sign-in'>Sign in</Link>
            </>
          )}
        </div>

        {user ? (
          <div className='nav-profile'>
            <span className='nav-username'>{user.username}</span>
            <button className='nav-logout-btn' onClick={logOut}>Log Out</button>
          </div>
        ) : null}
      </nav>
    </header>
  )
}

export default Navbar