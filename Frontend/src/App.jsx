import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner';
import AppRoutes from './Routes/AppRoutes'
import ScrollToTop from './Components/common/ScrollToTop';

const App = () => {
  return (
    <div className=' bg-black w-full '>
<Toaster  position="top-center"
        closeButton/>
    <BrowserRouter>
    <ScrollToTop/>
<AppRoutes/>
    </BrowserRouter>
    </div>
  )
}

export default App