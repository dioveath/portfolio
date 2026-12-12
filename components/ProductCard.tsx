import { Box, Flex, Heading, Image, Link, Text } from '@chakra-ui/react';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  isFeatured?: boolean;
}

export const PRODUCT_LINK_STYLE = {
  color: { base: 'red.500', _dark: 'red.400' },
  fontWeight: 'semibold',
  _hover: { textDecoration: 'none', color: 'blue.600' },
} as const;

const CARD_LAYOUT = {
  direction: 'column',
  gridColumn: 'auto',
  screenshotFlex: 'none',
  screenshotMinHeight: '200px',
  screenshotLoading: 'lazy',
  contentPadding: '6',
  logoSize: '40px',
  headingTag: 'h3',
  headingSize: 'md',
  headlineSize: 'md',
  statisticSize: '3xl',
} as const;

const FEATURED_LAYOUT = {
  direction: { base: 'column', md: 'row' },
  gridColumn: '1 / -1',
  screenshotFlex: { base: 'none', md: '0 0 55%' },
  screenshotMinHeight: { base: '260px', md: '420px' },
  screenshotLoading: 'eager',
  contentPadding: { base: '6', md: '10' },
  logoSize: '48px',
  headingTag: 'h2',
  headingSize: '3xl',
  headlineSize: 'xl',
  statisticSize: 'clamp(2.25rem, 3.6vw, 3.25rem)',
} as const;

export default function ProductCard({ product, isFeatured = false }: ProductCardProps) {
  const layout = isFeatured ? FEATURED_LAYOUT : CARD_LAYOUT;

  return (
    <Flex
      as="article"
      direction={layout.direction}
      gridColumn={layout.gridColumn}
      overflow="hidden"
      bg="bg.panel"
      borderWidth="1px"
      borderColor="border"
      boxShadow="sm"
      transform="translateY(0)"
      transition="transform 0.2s ease, box-shadow 0.2s ease"
      _hover={{ transform: 'translateY(-5px)', boxShadow: 'md' }}
    >
      <Box position="relative" flex={layout.screenshotFlex} minHeight={layout.screenshotMinHeight}>
        <Image
          src={product.screenshot}
          alt={`${product.name} screenshot`}
          loading={layout.screenshotLoading}
          position="absolute"
          inset="0"
          width="100%"
          height="100%"
          objectFit="cover"
          objectPosition="top"
        />
      </Box>

      <Flex direction="column" gap="4" flex="1" p={layout.contentPadding}>
        <Flex align="center" gap="3">
          <Image src={product.logo} alt="" boxSize={layout.logoSize} />
          <Box>
            <Heading as={layout.headingTag} size={layout.headingSize} letterSpacing="-0.02em">
              {product.name}
            </Heading>
            <Text fontSize="sm" color="fg.muted">
              {product.timeline}
            </Text>
          </Box>
        </Flex>

        <Text fontSize={layout.headlineSize} color="fg.muted">
          {product.headline}
        </Text>

        {product.statistics.length > 0 && (
          <Flex wrap="wrap" columnGap="8" rowGap="4">
            {product.statistics.map((statistic) => (
              <Box key={statistic.label}>
                <Text
                  fontSize={layout.statisticSize}
                  fontWeight="800"
                  lineHeight="1"
                  letterSpacing="-0.045em"
                  fontVariantNumeric="tabular-nums"
                >
                  {statistic.value.replace(/\+$/, '')}
                  {statistic.value.endsWith('+') && (
                    <Text as="span" color="red.500">
                      +
                    </Text>
                  )}
                </Text>
                <Text mt="2" fontSize="sm" color="fg.muted">
                  {statistic.label}
                </Text>
              </Box>
            ))}
          </Flex>
        )}

        {product.links.length > 0 && (
          <Flex wrap="wrap" columnGap="6" rowGap="2" mt="auto" pt="2">
            {product.links.map((link) => (
              <Link key={link.href} href={link.href} target="_blank" rel="noreferrer" {...PRODUCT_LINK_STYLE}>
                {link.label} →
              </Link>
            ))}
          </Flex>
        )}
      </Flex>
    </Flex>
  );
}
