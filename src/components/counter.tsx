'use client'

import { useState } from 'react'
import { Box } from '~/ui'

export const Counter = () => {
  const [count, setCount] = useState(0)

  const handleIncrement = () => setCount(c => c + 1)

  return (
    <Box border="1px dashed blue.400" borderRadius="sm" mx={-4} mt={4} p={4}>
      <Box>Count: {count}</Box>
      <Box
        as="button"
        type="button"
        onClick={handleIncrement}
        borderRadius="xs"
        bg="black"
        px={2}
        py={0.5}
        fontSize="sm"
        color="white"
      >
        Increment
      </Box>
    </Box>
  )
}
