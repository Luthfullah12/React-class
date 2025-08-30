
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Register } from './component/Register'
import { Homepage } from './component/HomePage'
import { UserCard } from './component/UserCard'
import { userlist } from './component/UserListView'
import { Hook1 } from './component/hooks/Hook1'
import { Hook2 } from './component/hooks/Hook2'

function App() {


  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' Component={Homepage}/>
      <Route path='/register' Component={Register} />
      <Route path='/user' Component={UserCard} />
      <Route path='/userlist' Component={userlist}/>
      <Route path='/hook1' Component={Hook1}/>
      <Route path='/hook2' Component={Hook2}/>
    </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default App
