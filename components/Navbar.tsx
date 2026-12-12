import { Box, type BoxProps, Drawer, Flex, IconButton, Portal, Stack, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { LuArrowUpRight, LuMenu, LuX } from 'react-icons/lu';
import { PAGE_HORIZONTAL_PADDING, PAGE_MAX_WIDTH } from '../config/layout';
import { AchievementMenu } from './Achievements';
import Logo from './Logo';
import { ColorModeButton } from './ui/color-mode';

const NavigationLinks = [
  { href: '/products', label: 'Products' },
  { href: 'https://bluecharicha.wordpress.com', label: 'Posts', external: true },
  { href: '/room', label: 'Hide Out' },
];

export default function Navbar(props: BoxProps) {
  const { pathname } = useRouter();

  const links = NavigationLinks.map(({ href, label, external }) => (
    <Flex
      key={href}
      asChild
      align="center"
      gap="1"
      minHeight="11"
      fontSize={{ base: 'lg', md: 'sm' }}
      fontWeight="600"
      color="fg.muted"
      _hover={{ color: 'fg' }}
      _currentPage={{
        color: 'fg',
        boxShadow: { base: 'none', md: 'inset 0 -3px var(--chakra-colors-red-500)' },
        fontWeight: '800',
      }}
    >
      <Link
        href={href}
        aria-current={pathname === href ? 'page' : undefined}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
      >
        {label}
        {external && <LuArrowUpRight aria-hidden />}
      </Link>
    </Flex>
  ));

  return (
    <Box
      as="nav"
      aria-label="Main"
      position="fixed"
      insetInline="0"
      top="0"
      zIndex="sticky"
      bg="gray.50/95"
      _dark={{ bg: 'rgba(17, 17, 17, 0.95)' }}
      backdropFilter="blur(12px)"
      borderBottomWidth="1px"
      {...props}
    >
      <Flex maxWidth={PAGE_MAX_WIDTH} mx="auto" px={PAGE_HORIZONTAL_PADDING} py="2" align="center" gap={{ md: '7' }}>
        <Box mr="auto">
          <Logo />
        </Box>
        <Flex hideBelow="md" gap="7">
          {links}
        </Flex>
        <Flex align="center" gap={{ base: '0', md: '2' }} borderLeftWidth={{ md: '1px' }} pl={{ md: '4' }}>
          <AchievementMenu />
          <ColorModeButton size="md" />
          <Drawer.Root placement="end" size="xs">
            <Drawer.Trigger asChild>
              <IconButton hideFrom="md" variant="ghost" aria-label="Open navigation menu">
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
                    <Stack>
                      <Drawer.ActionTrigger asChild>
                        <Text asChild fontSize="lg" fontWeight="600" py="2">
                          <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>
                            About
                          </Link>
                        </Text>
                      </Drawer.ActionTrigger>
                      {links.map((link) => (
                        <Drawer.ActionTrigger key={link.key} asChild>
                          {link}
                        </Drawer.ActionTrigger>
                      ))}
                    </Stack>
                  </Drawer.Body>
                  <Drawer.CloseTrigger asChild>
                    <IconButton variant="ghost" aria-label="Close navigation menu">
                      <LuX />
                    </IconButton>
                  </Drawer.CloseTrigger>
                </Drawer.Content>
              </Drawer.Positioner>
            </Portal>
          </Drawer.Root>
        </Flex>
      </Flex>
    </Box>
  );
}
