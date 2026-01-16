import React, { useState, useEffect } from "react";
/*
  INSTRUCTION:
  - import fetchShows, fetchGenres, fetchTypes, fetchYears functions from the utils/api.js file
*/
import { fetchShows, fetchGenres, fetchTypes, fetchYears } from "./utils/api";

function App() {
  /*
  INSTRUCTIONS:
  - use useState to store the data for the shows, genre, types, and years
  - use useState to store the data for the category, difficulty, price, search, and sort
  */

  const [shows, setShows] = useState([])
  const [genres, setGenres] = useState([])
  const [types, setTypes] = useState([])
  const [years, setYears] = useState([])

  const [search, setSearch] = useState("")
  const [genre, setGenre] = useState("allGenre")
  const [type, setType] = useState("allType")
  const [year, setYear] = useState("allYear")
  const [sort, setSort] = useState("sortBy")

  /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the shows using the fetchShows function
  - use useEffect to fetch the data for the genre using the fetchGenres function
  - use useEffect to fetch the data for the types using the fetchTypes function
  - use useEffect to fetch the data for the years using the fetchYears function
  */

  useEffect(()=>{
    const loadResources = () => {
      fetchGenres().then(response => setGenres(response.data))
      fetchTypes().then(response => setTypes(response.data))
      fetchYears().then(response => setYears(response.data))
    }
    loadResources()
  },[])

  useEffect(()=>{
    const loadSources = async () => {
      fetchShows(search, genre, type, year, sort)
        .then(response => setShows(response.data))
    }
    loadSources()
  }, [search, genre, type, year, sort])

  return (
    <div className="app">
      <h1>Netflix shows</h1>
      {/*
      INSTRUCTIONS:
      - Add a search input for searching by title
      - Add a selector for filtering by category
      - Add a selector for filtering by difficulty
      - Add a selector for filtering by price
      - Add a selector for sorting
      */}
      <div className="filters">
        <input value={search} type='search' placeholder='Search by title...' onChange={(e)=>setSearch(e.target.value)}/>

        <select onChange={(e)=>setGenre(e.target.value)}>
          <option value="allGenre" >All Genres</option>
          {
            genres.map((g, index) => <option key={index} value={g}>{g}</option>)
          }
        </select>

        <select onChange={(e)=>setType(e.target.value)}>
          <option value="allType" >All Types</option>
          {
            types.map((t, index) => <option key={index} value={t}>{t}</option>)
          }
        </select>

        <select onChange={(e)=>setYear(e.target.value)}>
          <option value="allYear" >All Years</option>
          {
            years.map((y, index) => <option key={index} value={y}>{y}</option>)
          }
        </select>

        <select onChange={(e)=>setSort(e.target.value)}>
          <option value="sortBy" >Sort By</option>
          <option value="title" >Sort By Title</option>
          <option value="year" >Sort By Year</option>
        </select>
      </div>
      {/*
      INSTRUCTIONS:
      - Display the shows in the following card format:
        - 3 columns in a row for desktop
        - 2 columns in a row for tablet
        - 1 column in a row for mobile
      - For each course, display the following information in the card:
        - Show category
        - Show title
        - Show difficulty
        - Show price
      - If no shows are found, display a message saying "No shows found"
      */}
      <div className="card-container">
        {
          shows.map((s, index) => 
            <div className="card" key={index}>
              <p>{s.genre}</p>
              <h3 className="card-title">
                {s.title}
              </h3>
              <p>{s.type}</p>
              <p>{s.year}</p>
            </div>
          )
        }
      </div>
    </div>
  );
}

export default App;
