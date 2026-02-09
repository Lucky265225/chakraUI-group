import { SimpleGrid, Box, Heading } from '@chakra-ui/react'
import MemberCard from './components/MemberCard'
import { members } from './data/members'

function App() {
  return (
    <Box p={10}>
      <Heading mb={6}>สมาชิกในกลุ่ม</Heading>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
        {members.map((member) => (
          <MemberCard key={member.id} {...member} />
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default App
