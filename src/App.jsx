import './App.css'
import Header from './components/Header'
import SignUpForm from './components/SignUpForm'
import { Route, Routes } from 'react-router-dom'
import  Navbar  from './components/Navbar'
import RegisterSection from './layouts/RegisterSection'
import LoginForm from './components/LoginForm'
import HeroSection from './layouts/HeroSection'
import Product from './components/product'
import ProductSection from './layouts/ProductSection'
import ProductDetails from './components/ProductDetails'
import Blogs from './components/Blogs'
import BlogsSection from './layouts/BlogsSections'
import BlogDetails from './components/BlogDetails'
import TechBlog from './components/TechBlog'
import DecorationBlog from './components/DecorationBlog'




  function App() {
    return (
      <>
        <div className="nav">
          <Navbar />
        </div>
        <div className="HeroSection mt-25">
            <Routes>
                <Route path='/' />
                <Route path='/registration' element={<RegisterSection />} >
                  <Route index element={<LoginForm />} />
                  <Route path='login' element={<LoginForm />}/>
                  <Route path='signup' element={<SignUpForm />}/>
                </Route>
                <Route path='/'  element={<HeroSection />}>
                  <Route index element={<Header />}/>
                  <Route path='/home' element={<Header />}/>
                </Route>
                <Route path='products' element={<ProductSection/>} >
                  <Route index element={<Product />}/>
                  <Route path=':id' element={<ProductDetails />}/>
                </Route>
                <Route path='blogs' element={<BlogsSection />}>
                  <Route index element= {<Blogs />}/>
                  <Route path='tech' element={<TechBlog/>}/>
                  <Route path='decoration' element={<DecorationBlog/>}/>
                  <Route path=':slug' element={<BlogDetails/>}/> 
                </Route>
                <Route path='*'  element={ <h1>404 Not found</h1> }/>
            </Routes>
        </div>
      </>
    )
  }

  export default App
