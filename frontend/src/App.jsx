
import { BrowserRouter , Routes , Route} from 'react-router-dom'
import './App.css'
import Layout from './Components/Layout/Layout'
import DashBoard from './Pages/Dashboard/DashBoard'
import Live_Orders from './Pages/Live_Orders/Live_Orders'


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path ="/" element={<Layout />}>
          <Route index element= {<DashBoard />}/>
          <Route path='/Live_Orders' element = {<Live_Orders/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
    
  )
}

export default App
