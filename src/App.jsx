import React from 'react'
import Header from './components/Header';
import './App.css'
import Product from './components/Myproduct';
import TechnicalReport from './components/TechnicalReport';
import Cardinfo from './components/Cardinfo'
import Faq  from './components/Faq';
import Industryinfo from './components/Industryinfo';
import Mangalamfooter from './components/footer';

function App() {

  return (
    <>
    < Header />
    <Product/>
    <TechnicalReport />
    <Cardinfo />
    <Faq/>
    <Industryinfo/>

    <Mangalamfooter/>
    </>
  )
}

export default App
