import { Suspense } from 'react'
import './App.css'
import Countries from './Countries/CountriesALl/Countries'

const CountriesData = fetch("https://openapi.programming-hero.com/api/all")
.then(res => res.json())

function App() {
  return (
    <>
      <h1>World-on-the-Gooo</h1>
      <Suspense fallback={<p>Country is loading...</p>}>
        <Countries CountriesData={CountriesData}></Countries>
      </Suspense>
    </>
  )
}

export default App
