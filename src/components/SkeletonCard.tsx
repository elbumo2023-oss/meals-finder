import { Card, CardBody, SkeletonText } from '@chakra-ui/react'
import React from 'react'

type Props = {}

function SkeletonCard({}: Props) {
  return (
    <Card boxShadow="lg">
          <CardBody>
              <SkeletonText mt={1} noOfLines={1} spacing="4" skeletonHeight="180" />
              <SkeletonText mt={4} noOfLines={2} spacing="4" skeletonHeight="4" />
          </CardBody>
      </Card>
  )
}

export default SkeletonCard