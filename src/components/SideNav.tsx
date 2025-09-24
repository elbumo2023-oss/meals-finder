import { Fragment } from 'react/jsx-runtime'
import type { Category } from '../types'
import { Heading, Link, SkeletonText, VStack } from '@chakra-ui/react'

type Props = {
  categories: Category[]
  loading:boolean
  selectedCategory: Category
  setSelectedCategory: (category: Category) => void
}

const selectedProps = {
  bgColor: "blue.400",
  color: "white",
  fontWeight: "bold"
}

function SideNav({loading, categories, selectedCategory, setSelectedCategory}: Props) {
  
  
  return loading? <SkeletonText mt={1} noOfLines={20} spacing="6" skeletonHeight="4" />:(
    <Fragment>
      <Heading  fontSize="1.2rem"
      fontWeight="bold"
      color="gray.700"
      bg="gray.100"
      px="0.75rem"
      py="0.4rem"
      borderRadius="md"
      mb={3}>Categories</Heading>
      <VStack align="stretch">
        {categories.map((c)=>(
          <Link 
          onClick={()=> setSelectedCategory(c)}
          _hover={{textDecoration: "none"}} 
          key={c.strCategory}
          {...(selectedCategory.strCategory == c.strCategory && selectedProps)}
          px={"0.5rem"}
          py={"0.25rem"}
          borderRadius={"0.5rem"}>
            {c.strCategory}
          </Link>
        ))}
      </VStack>
    </Fragment>
  )
}

export default SideNav