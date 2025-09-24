import { Card , CardBody, Image, Heading, Stack, Text, CardFooter, Button, SimpleGrid} from '@chakra-ui/react';
import type { Meal } from '../types';

type Props = {
  meal: Meal
  openRecipe: () => void
}

function MealCard({meal, openRecipe}: Props) {
  return (
    <Card boxShadow="lg">
          <Image
            src={meal.strMealThumb}
            alt={meal.strMeal}
            borderRadius="lg"
          />

          <CardBody>
              <Heading size="md" color="blue.400">
                <Text mt={"0.4rem"}>{meal.strMeal}</Text>
              </Heading>
          </CardBody>
          <CardFooter pt={"0.4rem"}>
            <Button onClick={openRecipe} variant="solid" color="white" bgColor="blue.400" >
              Ver Receta
            </Button>
          </CardFooter>
      </Card>
  )
}

export default MealCard