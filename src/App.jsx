import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { ScrollTrigger } from './animations/gsap'
import useLenis from './hooks/useLenis'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'
import './styles/global.css'
function ScrollReset(){const {pathname,hash}=useLocation();useEffect(()=>{if(hash){setTimeout(()=>document.querySelector(hash)?.scrollIntoView({behavior:'smooth'}),80)}else window.scrollTo(0,0);ScrollTrigger.refresh()},[pathname,hash]);return null}
function Shell(){useLenis();return <><ScrollReset/><Nav/><Routes><Route path="/" element={<Home/>}/><Route path="/work/:slug" element={<ProjectDetail/>}/><Route path="*" element={<NotFound/>}/></Routes><Footer/></>}
export default function App(){return <BrowserRouter><Shell/></BrowserRouter>}
