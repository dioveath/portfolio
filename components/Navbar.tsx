import { Box, type BoxProps, Container, Flex, Heading, IconButton, Menu, Portal, Stack, Text } from '@chakra-ui/react';
import NextLink from 'next/link';
import type { ReactNode } from 'react';
import { LuMenu } from 'react-icons/lu';
import Logo from './Logo';
import { ColorModeButton, useColorModeValue } from './ui/color-mode';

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
  const isHideout = path === '/hideout';
  const background = useColorModeValue('rgba(255, 255, 255, 0.5)', 'rgba(0, 0, 0, 0.5)');
  const borderColor = useColorModeValue('gray.200', 'gray.800');
  const togglePalette = useColorModeValue('red', 'green');

  if (isHideout) {
    return (
      <Box position="fixed" top={0} left={0} as="nav" width="100%" zIndex={1} {...boxProps}>
        <NextLink href="/">
          <Text fontFamily="NesFont, Consolas, monospace" fontSize="md" color="white" textAlign="left" m="2rem">
            {'<'} Back to Business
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
      <Container display="flex" p={2} maxW="3xl" flexWrap="wrap" alignItems="center" justifyContent="space-between">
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
          <ColorModeButton colorPalette={togglePalette} />

          <Box ml={2} display={{ base: 'inline-block', md: 'none' }}>
            <Menu.Root lazyMount>
              <Menu.Trigger asChild>
                <IconButton variant="outline" aria-label="Open navigation menu">
                  <LuMenu />
                </IconButton>
              </Menu.Trigger>
              <Portal>
                <Menu.Positioner>
                  <Menu.Content>
                    <Menu.Item asChild value="about">
                      <NextLink href="/">About</NextLink>
                    </Menu.Item>
                    <Menu.Item asChild value="works">
                      <NextLink href="/works">Works</NextLink>
                    </Menu.Item>
                    <Menu.Item asChild value="games">
                      <NextLink href="/games">Games</NextLink>
                    </Menu.Item>
                    <Menu.Item asChild value="posts">
                      <NextLink href="https://bluecharicha.wordpress.com" target="_blank" rel="noreferrer">
                        Posts
                      </NextLink>
                    </Menu.Item>
                    <Menu.Item asChild value="room">
                      <NextLink href="/room">Hide Out</NextLink>
                    </Menu.Item>
                  </Menu.Content>
                </Menu.Positioner>
              </Portal>
            </Menu.Root>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
