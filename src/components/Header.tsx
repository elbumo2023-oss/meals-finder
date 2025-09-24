import { Button, Container, Input, InputGroup, InputLeftElement } from '@chakra-ui/react'
import React from 'react'
import { useForm } from 'react-hook-form';
import { IoMdSearch } from "react-icons/io";
import type { SearchForm } from '../types';


type Props = {
  onSubmit: (data: SearchForm) => void
}

function Header({onSubmit}: Props) {
  const {register, formState, handleSubmit} = useForm<SearchForm>()
  return (
    <Container mt={1} maxW={"3xl"}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputGroup >
          <InputLeftElement pointerEvents="none">
          <IoMdSearch color='gray'/>
          </InputLeftElement>
          <Input mr="0.4rem" focusBorderColor={!!formState.errors.search ? "crimson": "blue.400"}
          isInvalid={!!formState.errors.search}
          {...register('search', {required: true})} placeholder="Try with 'chicken' or 'beans'... " />
          <Button type='submit' color= "white" bgColor="blue.400">Buscar</Button>
        </InputGroup>
      </form>
    </Container>
  )
}

export default Header