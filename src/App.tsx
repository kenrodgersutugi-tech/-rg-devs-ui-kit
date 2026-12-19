import { useState } from 'react'
import { Activity, ArrowUpRight, Box, LayoutDashboard, Moon, Palette, Package, Sun } from 'lucide-react'
import { Button, Panel, StatCard, Status, TextField } from './components'
export default function App(){
 const [dark,setDark]=useState(true)
 return <div className={dark?'app dark':'app light'}>
  <aside className="sidebar"><div className="brand">RG<span>.</span> <b>DEVS</b><small>UI SYSTEM · 1.0</small></div><p className="side-label">WORKSPACE</p><nav><a className="active"><LayoutDashboard size={17}/> Overview</a><a><Box size={17}/> Components</a><a><Package size={17}/> Patterns</a><a><Palette size={17}/> Foundations</a></nav><div className="side-foot">CRAFTED BY <b>RG DEVS</b></div></aside>
  <main><header><span>Design system / <b>Overview</b></span><Button variant="secondary" size="sm" onClick={()=>setDark(!dark)}>{dark?<Sun size={15}/>:<Moon size={15}/>} Theme</Button></header>
  <div className="content"><section className="hero"><div><span className="eyebrow">THE RG DEVS DESIGN LANGUAGE</span><h1>Build better.<br/><em>Build consistently.</em></h1><p>A growing collection of polished, reusable interface components for every RG DEVS product.</p><Button onClick={()=>document.getElementById('components')?.scrollIntoView({behavior:'smooth'})}>Explore components <ArrowUpRight size={16}/></Button></div><div className="hero-mark">RG<span>.</span></div></section>
  <div className="section-title"><div><small className="eyebrow">AT A GLANCE</small><h2>Your design toolkit</h2></div><Status>Starter release</Status></div>
  <div className="stats"><StatCard label="Core components" value="12+" detail="Reusable building blocks"/><StatCard label="Design tokens" value="30+" detail="Colour, spacing and type"/><StatCard label="Themes" value="2" detail="Dark and light modes"/><StatCard label="Framework" value="React" detail="TypeScript + CSS"/></div>
  <div id="components" className="panels"><Panel eyebrow="01 / ACTIONS" title="Buttons"><p>Clear actions with consistent hierarchy.</p><div className="demo"><Button>Primary action</Button><Button variant="secondary">Secondary</Button><Button variant="ghost">Ghost</Button><Button variant="danger">Delete</Button></div></Panel>
  <Panel eyebrow="02 / FORMS" title="Text fields"><p>Readable labels, hints and focus states.</p><TextField label="Product name" placeholder="Enter a product name" hint="Use a clear, recognisable name."/><TextField label="Price" placeholder="0.00" /></Panel>
  <Panel eyebrow="03 / FEEDBACK" title="Status indicators"><p>Consistent state communication.</p><div className="demo"><Status>In stock</Status><Status tone="blue">Processing</Status><Status tone="amber">Low stock</Status><Status tone="red">Unavailable</Status></div></Panel>
  <Panel eyebrow="04 / DATA" title="Dashboard preview"><div className="preview"><div><Activity size={17}/><small>Today's sales</small><strong>KSh 24,850</strong><Status>+12.8%</Status></div><div><small>Recent activity</small><b>Sale completed</b><span>Inventory updated</span></div></div></Panel></div>
  <footer>RG<span>.</span> DEVS <small>Reusable design foundations · 2026</small></footer></div></main></div>
}