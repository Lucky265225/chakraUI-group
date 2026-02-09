import { createSystem, defaultConfig } from '@chakra-ui/react'

export const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: {
        brand: {
          500: { value: '#bd1ce1' },
        },
      },
    },

    components: {
      Button: {
        baseStyle: {
          bg: 'brand.500',
          color: 'white',
          _hover: {
            bg: 'brand.500',
            opacity: 0.9,
          },
        },
      },
    },
  },
})
