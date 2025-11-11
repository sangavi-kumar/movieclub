import Button from "./Button"

function Navbar({total}){
    return(
         <nav className="navbar navbar-dark bg-warning">
        <div className="container-fluid">
          <a href="#" className="navbar-brand">MoviesClub</a>
         <div>
           <Button>Total Movies:{total}</Button>
         </div>
        </div>
      </nav>
    )
}

export default Navbar