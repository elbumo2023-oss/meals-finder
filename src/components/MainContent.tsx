import React, { Fragment } from 'react'
import type { Meal } from '../types'
import { Card , CardBody, Image, Heading, Stack, Text, CardFooter, Button, SimpleGrid} from '@chakra-ui/react';
import MealCard from './MealCard';
import SkeletonCard from './SkeletonCard';

type Props = {
  meals: Meal[];
  loading: boolean;
  openRecipe: (meal:Meal) => void
}

function MainContent({meals, loading, openRecipe}: Props) {
  
  const skeletons = [1,2,3,4,5,6,7,8]


  return (
    <Fragment >
      <SimpleGrid columns={[2, null, 3] } spacing={"2rem"} pl="0.5rem" pr="0.4rem">
        {loading && skeletons.map((skeleton)=> <SkeletonCard key={skeleton}/>)}
        {!loading && meals.map((m)=>(
          <MealCard openRecipe={()=>openRecipe(m)} key={m.idMeal} meal={m}/>
        ))}
      </SimpleGrid>
    </Fragment>
  )
}

export default MainContent