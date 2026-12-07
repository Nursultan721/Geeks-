import {Profile, Subscriptions, ProductCatalog} from '../pages'
import AuthPage from '../pages/auth/ui/AuthPage'
import {Routes, Route} from 'react-router-dom'
import {Header} from '../widgets/header/Header'
import { HomePage} from '../pages/home/HomePage'

function App() {

  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/subscriptions' element={<Subscriptions/>}/>
        <Route path='/auth' element={<AuthPage/>}/>
        <Route path='/product-catalog' element={<ProductCatalog/>}/>
      </Routes>
    </div>
  )
}

export default App
