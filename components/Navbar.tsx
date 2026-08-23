import { HamburgerIcon } from '@chakra-ui/icons';
import {
  Box,
  BoxProps,
  Container,
  Flex,
  Heading,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Stack,
  Text,
  useColorModeValue,
} from '@chakra-ui/react';
import NextLink from 'next/link';
import { ReactNode } from 'react';
import Logo from './Logo';
import ThemeToggleButton from './ThemeToggleButton';

interface LinkItemProps {
  href: string;
  path?: string;
  target?: '_blank';
  children: ReactNode;
}

interface NavbarProps extends BoxProps {
  path?: string;
}

function LinkItem({ href, path, target, children }: LinkItemProps) {
  const active = path === href;
  const inactiveColor = useColorModeValue('gray.800', 'whiteAlpha.900');

  return (
    <NextLink href={href} scroll={false} target={target} rel={target === '_blank' ? 'noreferrer' : undefined}>
      <Box p={2} bg={active ? 'red.500' : undefined} color={active ? 'white' : inactiveColor}>
        {children}
      </Box>
    </NextLink>
  );
}

export default function Navbar({ path, ...boxProps }: NavbarProps) {
  const isHideout = path === '/enterBase';
  const background = useColorModeValue('whiteAlpha.500', 'blackAlpha');
  const borderColor = useColorModeValue('gray.200', 'gray.800');

  if (isHideout) {
    return (
      <Box position="fixed" top={0} left={0} as="nav" width="100%" zIndex={1} {...boxProps}>
        <NextLink href="/">
          <Text fontFamily="NesFont, Consolas" fontSize="md" color="white" textAlign="left" m="2rem">
            {'<'} Back to Business{' '}
          </Text>
        </NextLink>
      </Box>
    );
  }

  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      as="nav"
      width="100%"
      background={background}
      css={{ backdropFilter: 'blur(10px)' }}
      shadow="sm"
      zIndex={1}
      borderBottom="1px solid"
      borderColor={borderColor}
      {...boxProps}
    >
      <Container
        display="flex"
        p={2}
        maxW="container.md"
        flexWrap="wrap"
        alignItems="center"
        justifyContent="space-between"
      >
        <Flex align="center" mr={5}>
          <Heading as="h1" size="lg" letterSpacing="tighter">
            <Logo />
          </Heading>
        </Flex>

        <Stack
          direction={{ base: 'column', md: 'row' }}
          display={{ base: 'none', md: 'flex' }}
          width={{ base: 'full', md: 'auto' }}
          alignItems="center"
          flexGrow={1}
          mt={{ base: 4, md: 0 }}
        >
          <LinkItem href="/works" path={path}>
            Works
          </LinkItem>
          <LinkItem href="/games" path={path}>
            Games
          </LinkItem>
          <LinkItem target="_blank" href="https://bluecharicha.wordpress.com" path={path}>
            Posts
          </LinkItem>
          <LinkItem href="/room" path={path}>
            Hide Out
          </LinkItem>
        </Stack>

        <Box>
          <ThemeToggleButton />

          <Box ml={2} display={{ base: 'inline-block', md: 'none' }}>
            <Menu isLazy id="navbar-menu">
              <MenuButton as={IconButton} icon={<HamburgerIcon />} variant="outline" aria-label="Options" />
              <MenuList>
                <NextLink href="/">
                  <MenuItem>About</MenuItem>
                </NextLink>
                <NextLink href="/works">
                  <MenuItem>Works</MenuItem>
                </NextLink>
                <NextLink href="/games">
                  <MenuItem>Games</MenuItem>
                </NextLink>
                <NextLink href="https://bluecharicha.wordpress.com" target="_blank" rel="noreferrer">
                  <MenuItem>Posts</MenuItem>
                </NextLink>
                <NextLink href="/room">
                  <MenuItem>Hide Out</MenuItem>
                </NextLink>
              </MenuList>
            </Menu>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
