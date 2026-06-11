import React from 'react'
import Home from './Home'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Task1 from './pages/Task1'
import Task2 from './pages/Task2'
import Task3 from './pages/Task3'
import Task4 from './pages/Task4'
import RootLayout from './layout/RootLayout'
import Finished from './pages/Finished'
import Modal from './pages/Modal'

const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path='task1' element={<Task1 />} />
        <Route path='task2' element={<Task2 />} />
        <Route path='task3' element={<Task3 />} />
        <Route path='task4' element={<Task4 />} />
        <Route path='finish' element={<Finished />} />
        <Route path='modal' element={<Modal />} />
      </Route>
    )
  )
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App