import React,{useState} from 'react'
import Navbar from './components/Navbar'
import DashBoard, { Home, MovieList, Movies } from './components/DashBoard'

let movieDetails = [
  {
   
    title: 'RRR',
    actor: 'Ram Charan',
    desc:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea dolorem aperiam quasi, mollitia cupiditate nisi'
  },
  {
  
    title: 'KGF',
    actor: 'Yash',
    desc:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea dolorem aperiam quasi, mollitia cupiditate nisi'
  },
  {
    
    title: 'Bahubali',
    actor: 'Prabhas',
    desc:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea dolorem aperiam quasi, mollitia cupiditate nisi'

  }, 
  {
    
    title: 'Leo',
    actor: 'Vijay',
    desc:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea dolorem aperiam quasi, mollitia cupiditate nisi'
  }
]
function App() {
   let[movie,setMovie]=useState(movieDetails)
  return ( 
    <>
    <Navbar total={movie.length}/>
    <DashBoard>
      <Home>
        <Movies>
          {movie.map((movie,i)=> <MovieList movie={movie} key={i}/>)}
        </Movies>
      </Home>
    </DashBoard>
    </>
  )
}

export default App
