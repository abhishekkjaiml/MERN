
import HomePage from './Pages/HomePage'
import Sidebar from './Components/Sidebar'
import { Route, Routes } from 'react-router-dom'
import MyTask from './Pages/MyTask'
import AddTask from './Pages/AddTask'

const App = () => {
  return (
    <div  className='flex '>
      <Sidebar />
    <main className='flex'>
      <Routes>
        <Route  path='/my_task'  element={<MyTask />} />
        <Route  path='/add_task'  element={<AddTask />} />
        
      </Routes>
    </main>
    </div>
  )
}

export default App