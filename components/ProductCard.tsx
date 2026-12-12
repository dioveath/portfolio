import { Box, Button, Dialog, Flex, Heading, IconButton, Image, Link, Portal, Text } from '@chakra-ui/react';
import { LuArrowRight, LuArrowUpRight, LuX } from 'react-icons/lu';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  isFeatured?: boolean;
}

export const DestinationLinkStyle = {
  position: 'relative',
  zIndex: '1',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '1',
  minHeight: '10',
  fontSize: 'sm',
  fontWeight: 'bold',
  color: 'fg',
  _hover: { color: 'red.fg', textDecoration: 'none' },
} as const;

export default function ProductCard({ product, isFeatured = false }: ProductCardProps) {
  const assetPath = `/assets/products/${product.assetName}`;
  const cover = `${assetPath}_cover.webp`;
  const logo = `${assetPath}_logo.png`;
  const destinations = product.links.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${label} for ${product.name}`}
      {...DestinationLinkStyle}
    >
      {label} <LuArrowUpRight aria-hidden />
    </Link>
  ));
  const statistics = product.statistics.length > 0 && (
    <Flex as="dl" wrap="wrap" columnGap={isFeatured ? '10' : '8'} rowGap="4" mt="6">
      {product.statistics.map(({ label, value }) => (
        <Flex key={label} direction="column-reverse">
          <Text as="dt" mt="1" fontSize="sm" color="fg.muted">
            {label}
          </Text>
          <Text
            as="dd"
            fontSize={isFeatured ? { base: '3xl', md: '4xl' } : '2xl'}
            fontWeight="extrabold"
            lineHeight="1"
            letterSpacing="tighter"
            fontVariantNumeric="tabular-nums"
          >
            {value.replace(/\+$/, '')}
            {value.endsWith('+') && (
              <Text as="span" color="red.500">
                +
              </Text>
            )}
          </Text>
        </Flex>
      ))}
    </Flex>
  );

  return (
    <Dialog.Root placement="center" size="lg" scrollBehavior="inside" lazyMount unmountOnExit>
      <Flex
        as="article"
        className="group"
        position="relative"
        direction={isFeatured ? { base: 'column', lg: 'row-reverse' } : 'column'}
        gridColumn={isFeatured ? '1 / -1' : undefined}
        bg="bg.panel"
        borderWidth="1px"
        boxShadow="sm"
        _motionSafe={{
          transitionProperty: 'transform, box-shadow',
          transitionDuration: 'moderate',
          _hover: { transform: 'translateY(-4px)', boxShadow: 'md' },
        }}
      >
        <Box
          position="relative"
          overflow="hidden"
          bg="bg.muted"
          aspectRatio={isFeatured ? { base: 'wide', lg: 'auto' } : 'wide'}
          flex={isFeatured ? { lg: '0 0 53%' } : undefined}
          minHeight={isFeatured ? { lg: '88' } : undefined}
        >
          <Image
            src={cover}
            alt=""
            loading={isFeatured ? 'eager' : 'lazy'}
            position="absolute"
            inset="0"
            boxSize="full"
            objectFit="cover"
            objectPosition="72% center"
            _motionSafe={{
              transitionProperty: 'transform',
              transitionDuration: 'moderate',
              _groupHover: { transform: 'scale(1.025)' },
            }}
          />
        </Box>

        <Flex
          direction="column"
          align="flex-start"
          justify={isFeatured ? { lg: 'center' } : undefined}
          flex="1"
          p={isFeatured ? { base: '5', md: '8', lg: '10' } : { base: '5', md: '6', lg: '8' }}
        >
          <Heading
            as="h2"
            display="flex"
            alignItems="center"
            gap="3"
            fontSize={isFeatured ? { base: '2xl', md: '3xl', lg: '4xl' } : { base: 'xl', lg: '2xl' }}
            fontWeight="extrabold"
            lineHeight="shorter"
            letterSpacing="tight"
          >
            <Image src={logo} alt="" boxSize={isFeatured ? '10' : '8'} loading="lazy" />
            {product.name}
          </Heading>
          <Text
            mt="3"
            color="fg.muted"
            fontSize={isFeatured ? { base: 'md', md: 'lg' } : 'md'}
            lineHeight="tall"
            textWrap="pretty"
          >
            {product.summary}
          </Text>
          {statistics}
          <Flex
            wrap="wrap"
            align="center"
            columnGap="6"
            rowGap="2"
            width="full"
            mt={isFeatured ? { base: 'auto', lg: '0' } : 'auto'}
            pt="8"
          >
            <Dialog.Trigger asChild>
              <Button
                colorPalette="red"
                position="static"
                aria-label={`View details for ${product.name}`}
                _after={{ content: '""', position: 'absolute', inset: '0' }}
              >
                View details <LuArrowRight aria-hidden />
              </Button>
            </Dialog.Trigger>
            {destinations[0]}
          </Flex>
        </Flex>
      </Flex>

      <Portal>
        <Dialog.Backdrop backdropFilter="blur(4px)" />
        <Dialog.Positioner p={{ base: '3', md: '6' }}>
          <Dialog.Content maxHeight="full">
            <Dialog.Header alignItems="center" justifyContent="space-between" gap="3">
              <Dialog.Title
                display="flex"
                alignItems="center"
                gap="3"
                fontSize={{ base: 'xl', md: '2xl' }}
                fontWeight="extrabold"
                letterSpacing="tight"
              >
                <Image src={logo} alt="" boxSize="8" />
                {product.name}
              </Dialog.Title>
              <Dialog.CloseTrigger asChild position="static">
                <IconButton aria-label="Close product details" variant="ghost">
                  <LuX />
                </IconButton>
              </Dialog.CloseTrigger>
            </Dialog.Header>
            <Dialog.Body>
              <Image src={cover} alt="" width="full" aspectRatio="wide" objectFit="cover" objectPosition="72% center" />
              {statistics}
              <Dialog.Description mt="6" fontSize="md" lineHeight="tall" textWrap="pretty">
                {product.story}
              </Dialog.Description>
            </Dialog.Body>
            <Dialog.Footer borderTopWidth="1px" justifyContent="flex-start" flexWrap="wrap" columnGap="6" rowGap="2">
              {destinations}
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
