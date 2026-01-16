import axios from "axios";

/*
  INSTRUCTIONS:
  - create a constant API_URL that contains the base URL for the API
  - create a function fetchShows that fetches the courses from the API
  - create a function fetchGenres that fetches the categories from the API
  - create a function fetchTypes that fetches the difficulties from the API
  - create a function fetchYears that fetches the prices from the API
*/

const api = axios.create({
  baseURL: "http://localhost:5123"
})

const fetchShows = async (search, genre, type, year, sort) => {
  try {
    return api 
            .get("/shows", {
              params:{
                search,
                genre: genre !== "allGenre" ? genre : "",
                type: type !== "allType" ? type : "",
                year: year !== "allYear" ? year : "",
                sort: sort !== "sortBy" ? sort : ""
              }
            })
  } catch (error) {
    console.log(error)
  }
}

const fetchGenres = async () => {
  try {
    return api
            .get("/genres")
            .then(data => data)
  } catch (error) {
    console.log(error)
  }
}

const fetchTypes = async () => {
  try {
    return api
            .get("/types")
            .then(data => data)
  } catch (error) {
    console.log(error)
  }
}

const fetchYears = async () => {
  try {
    return api
            .get("/years")
            .then(data => data)
  } catch (error) {
    console.log(error)
  }
}

export {fetchShows, fetchGenres, fetchTypes, fetchYears}