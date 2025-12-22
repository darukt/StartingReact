
import './App.css'
import Header from './Header'
import UserCard from './UserCard'
import Footer from './Footer'




function App() {
 


  return (
    <>

      <div className='container'>
          <div className='head'>
              <Header/>
          </div>
          <div className='main'>
                <UserCard
                />
          </div>
          <div className='footer'>
            <Footer/>
          </div>
      </div>
    
    </>
  )
}

export default App
