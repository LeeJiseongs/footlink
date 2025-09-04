import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomePage from '../pages/Home'
import Team from '../pages/Team'

const router = createBrowserRouter([
  {path: '/', element: <HomePage />},
  {path: '/teamList', element: <Team />}
])

export default function Router(){
    return(
        <RouterProvider router={router} />
    );
}