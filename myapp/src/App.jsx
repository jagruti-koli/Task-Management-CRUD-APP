import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import TaskForm from './components/TaskForm'
import Navbar from './components/Navbar'
import TaskTable from './components/TaskTable'
import Edit from './components/Edit'

const App = () => {
  return (
    <>

      <Router>
        <Navbar />
        <Routes>
          <Route path='/tasktable' element={<TaskTable />}></Route>
          <Route path='/taskform' element={<TaskForm />}></Route>

          <Route path='/edit/:id' element={<Edit/>}></Route>
        </Routes>
      </Router>

    </>
  )
}

export default App