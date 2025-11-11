import React, { useState } from 'react'
import Navbar from './Navbar'
import Button from './Button'


function DashBoard({children}) {
  console.log(children)
  return (
    <>
   
      {children}
    </>
  )
}

export default DashBoard

function Home({children}) {
  return (
    <>
    <section className="container-fluid mt-3">
      <div className="row">
       {children}
      </div>
    </section>
    </>
  )
}
export {Home}
function Movies({children}) {
  return (
    <>
     {children}   
    </>
  )
}

export { Movies }

function MovieList({movie}){
  return(
    <>
    <div className="col-md-4 mb-3">
      <div className="card">
        <div className="card-header">
          <h1>Title:{movie.title}</h1>
        </div>
        <div className="card-body">
          <h4>Actor:{movie.actor} </h4>
          <p>Desc:{movie.desc} </p>
          <Button>Add to Watch Later</Button>
          <Button>Move to WishList</Button>
        </div>
      </div>
    </div>
    </>
  )
}

export {MovieList}