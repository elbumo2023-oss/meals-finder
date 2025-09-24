import { Grid, GridItem, useDisclosure } from "@chakra-ui/react";
import Header from "./components/Header";
import SideNav from "./components/SideNav";
import MainContent from "./components/MainContent";
import { useEffect, useState } from "react";
import axios from "axios";
import type { Category, Meal, MealDetails, SearchForm } from "./types";
import useHttpData from "./hooks/useHttpData";
import RecipeModal from "./components/RecipeModal";
import useFetch from "./hooks/useFetch";


const baseUrl = "https://www.themealdb.com/api/json/v1/1/"
const url = `${baseUrl}list.php?c=list`
const makeMealUrl = (category:Category) => 
 `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category.strCategory}`

const defaultCategory = {
    strCategory: "Beef"
  }

function App(){

  const{isOpen, onOpen, onClose} = useDisclosure()

  const [selectedCategory, setSelectedCategory] = useState<Category>(defaultCategory)
  
  const {loading, data} = useHttpData<Category>(url)
  const {loading: loadingMeal, data:dataMeal , setData:setMeals,
    setLoading: setLoadingMeal
  } = useHttpData<Meal>(makeMealUrl(selectedCategory))

  const searchApi  = (searchForm: SearchForm)=>{
    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchForm.search}`
    axios.get<{meals: Meal[]}>(url)
    .then(({data}) => setMeals(data.meals ?? [] ))
    .finally(()=> setLoadingMeal(false))
  }

  const {fetch, loading:loadingMealDetail, data:mealData} = useFetch<MealDetails>();

  const SearchMealDetails = (meal:Meal)=>{
    onOpen()
    fetch(`${baseUrl}lookup.php?i=${meal.idMeal}`)
  }

  return (
    <Grid
    templateRows="3rem auto"      
    templateColumns="16rem 1fr"  
    templateAreas={`
      "header header"
      "sidenav main"
    `}
    fontSize={"1rem"}
  >
    <GridItem area="header" bg="white" position="sticky" top="0" zIndex="10" boxShadow="md">
     <Header onSubmit={searchApi}/>
    </GridItem>

    <GridItem  area="sidenav" p="0.5rem" position="sticky" top="3.2rem" h="calc(100vh - 4.5rem)" overflowY="auto">
      <SideNav categories={data} loading={loading}
      selectedCategory={selectedCategory}
      setSelectedCategory={setSelectedCategory}/>
    </GridItem>

    <GridItem area="main" bg="#fffaf0" pt={"0.5rem"} >
      <MainContent openRecipe={SearchMealDetails} meals={dataMeal} loading={loadingMeal}/>
    </GridItem>
    <RecipeModal data={mealData} loading={loadingMealDetail} isOpen={isOpen} onClose={onClose}/>
  </Grid>
  );
}
export default App;