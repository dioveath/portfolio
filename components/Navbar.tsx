import {
  Box,
  type BoxProps,
  Container,
  Drawer,
  Flex,
  Heading,
  IconButton,
  Portal,
  Stack,
  Text,
} from '@chakra-ui/react';
import NextLink from 'next/link';
import type { ReactNode } from 'react';
import { LuMenu, LuX } from 'react-icons/lu';
import { PAGE_HORIZONTAL_PADDING, PAGE_MAX_WIDTH } from '../config/layout';
import Logo from './Logo';
import { ColorModeButton } from './ui/color-mode';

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

  return (
    <NextLink href={href} scroll={false} target={target} rel={target === '_blank' ? 'noreferrer' : undefined}>
      <Box p={2} bg={active ? 'red.500' : undefined} color={active ? 'white' : 'fg'}>
        {children}
      </Box>
    </NextLink>
  );
}

function MobileLinkItem({ href, path, target, children }: LinkItemProps) {
  const active = path === href || (href === '/' && !path);

  return (
    <Drawer.ActionTrigger
      asChild
      width="full"
      minHeight="3rem"
      px={4}
      py={3}
      justifyContent="flex-start"
      borderRadius="md"
      fontSize="lg"
      fontWeight="medium"
      background={active ? 'red.500' : 'transparent'}
      color={active ? 'white' : 'fg'}
      _hover={{ background: active ? 'red.600' : 'bg.muted' }}
    >
      <NextLink href={href} scroll={false} target={target} rel={target === '_blank' ? 'noreferrer' : undefined}>
        {children}
      </NextLink>
    </Drawer.ActionTrigger>
  );
}

export default function Navbar({ path, ...boxProps }: NavbarProps) {
  const isHideout = path === '/hideout';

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
      background="rgba(255, 255, 255, 0.5)"
      css={{ backdropFilter: 'blur(10px)' }}
      shadow="sm"
      zIndex={1}
      borderBottomWidth="1px"
      borderBottomStyle="solid"
      borderColor="gray.200"
      _dark={{
        background: 'rgba(0, 0, 0, 0.5)',
        borderBottomWidth: '0',
        borderColor: 'transparent',
        boxShadow: 'none',
      }}
      {...boxProps}
    >
      <Container
        display="flex"
        maxW={PAGE_MAX_WIDTH}
        mx="auto"
        px={PAGE_HORIZONTAL_PADDING}
        py={2}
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
          <ColorModeButton colorPalette="red" _dark={{ colorPalette: 'green' }} />

          <Box ml={2} display={{ base: 'inline-block', md: 'none' }}>
            <Drawer.Root placement="end" size="xs">
              <Drawer.Trigger asChild>
                <IconButton variant="ghost" aria-label="Open navigation menu">
                  <LuMenu />
                </IconButton>
              </Drawer.Trigger>
              <Portal>
                <Drawer.Backdrop />
                <Drawer.Positioner>
                  <Drawer.Content>
                    <Drawer.Header>
                      <Drawer.Title>Navigation</Drawer.Title>
                    </Drawer.Header>
                    <Drawer.Body>
                      <Stack gap={2}>
                        <MobileLinkItem href="/" path={path}>
                          About
                        </MobileLinkItem>
                        <MobileLinkItem href="/works" path={path}>
                          Works
                        </MobileLinkItem>
                        <MobileLinkItem href="/games" path={path}>
                          Games
                        </MobileLinkItem>
                        <MobileLinkItem target="_blank" href="https://bluecharicha.wordpress.com" path={path}>
                          Posts
                        </MobileLinkItem>
                        <MobileLinkItem href="/room" path={path}>
                          Hide Out
                        </MobileLinkItem>
                      </Stack>
                    </Drawer.Body>
                    <Drawer.CloseTrigger asChild>
                      <IconButton variant="ghost" size="sm" aria-label="Close navigation menu">
                        <LuX />
                      </IconButton>
                    </Drawer.CloseTrigger>
                  </Drawer.Content>
                </Drawer.Positioner>
              </Portal>
            </Drawer.Root>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
