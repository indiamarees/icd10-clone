import React from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import ResultsPanel from './components/ResultsPanel'
import Footer from './components/Footer'

export default function App(){
  const [fy, setFy] = React.useState('FY2026')
  const [query, setQuery] = React.useState('')
  const [results, setResults] = React.useState(null)
  const [predictions, setPredictions] = React.useState([])

  return (
    <div className="app-root">
      <Header fy={fy} setFy={setFy} />
      <main className="container">
        <h1>ICD-10-CM Lookup (Clone)</h1>
        <SearchBar fy={fy} query={query} onQueryChange={setQuery} onSearch={setResults}
          predictions={predictions} setPredictions={setPredictions} />
        <ResultsPanel results={results} />
      </main>
      <Footer />
    </div>
  )
}
