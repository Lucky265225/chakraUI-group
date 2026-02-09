import {
  Card,
  Image,
  Heading,
  Text,
  Button,
  VStack,
} from '@chakra-ui/react'

function MemberCard({ name, role, image }) {
  return (
    <Card.Root
      bg="gray.800"
      borderWidth="1px"
      borderRadius="lg"
      boxShadow="md"
    >
      <Card.Body>
        <VStack spacing={4} textAlign="center">
          <Image
            src={image}
            alt={name}
            boxSize="120px"
            borderRadius="full"
          />

          <Heading size="md" color="white">
            {name}
          </Heading>

          <Text color="gray.300">{role}</Text>

          <Button size="sm">
            ดูโปรไฟล์
          </Button>
        </VStack>
      </Card.Body>
    </Card.Root>
  )
}

export default MemberCard
