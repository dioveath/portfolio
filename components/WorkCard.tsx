import { Box, Heading, Image, Link, Stack, Tag, Text } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import type { Work } from '../data/works';
import IconMap from '../utils/icons';
import { useColorModeValue } from './ui/color-mode';

const MotionBox = motion.create(Box);

interface WorkCardProps {
  work: Work;
}

export default function WorkCard({ work }: WorkCardProps) {
  const bgColor = useColorModeValue('white', 'gray.900');
  const borderColor = useColorModeValue('gray.200', 'gray.800');
  const color = useColorModeValue('gray.600', 'gray.100');
  const linkColor = useColorModeValue('red.500', 'red.400');

  return (
    <MotionBox
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      as="article"
      maxW="sm"
      borderWidth="1px"
      borderRadius="lg"
      overflow="hidden"
      bg={bgColor}
      borderColor={borderColor}
      boxShadow="sm"
      _hover={{ boxShadow: 'md' }}
    >
      <Image src={work.cover} alt={work.name} height="200px" width="100%" objectFit="cover" />

      <Box p={6}>
        <Stack gap={3}>
          <Box display="flex" alignItems="center" gap={3}>
            <Image src={work.avatar} alt={`${work.name} avatar`} boxSize="40px" borderRadius="full" objectFit="cover" />
            <Heading as="h3" size="md">
              {work.name}
            </Heading>
          </Box>

          <Text color={color}>{work.description}</Text>

          <Stack direction="row" flexWrap="wrap" gap={2}>
            {work.techStack.map((tech) => {
              const Icon = IconMap[tech.toLowerCase()];
              return (
                <Tag.Root key={tech} size="md" variant="subtle" colorPalette="green">
                  {Icon && (
                    <Tag.StartElement>
                      <Icon />
                    </Tag.StartElement>
                  )}
                  <Tag.Label>{tech}</Tag.Label>
                </Tag.Root>
              );
            })}
          </Stack>

          <Stack direction="row" gap={4} pt={2}>
            <Link
              href={work.liveLink}
              target="_blank"
              rel="noreferrer"
              color={linkColor}
              fontWeight="semibold"
              _hover={{ textDecoration: 'none', color: 'blue.600' }}
            >
              Live Demo →
            </Link>
            {work.gitLink && (
              <Link
                href={work.gitLink}
                target="_blank"
                rel="noreferrer"
                color={color}
                fontWeight="semibold"
                _hover={{ textDecoration: 'none', color: 'gray.700' }}
              >
                View Source →
              </Link>
            )}
          </Stack>
        </Stack>
      </Box>
    </MotionBox>
  );
}
