import { Box, Flex, Grid, Image, Link, Text } from '@chakra-ui/react';
import Head from 'next/head';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import ProductCard, { PRODUCT_LINK_STYLE } from '@/components/ProductCard';
import { PAGE_HORIZONTAL_PADDING, PAGE_MAX_WIDTH } from '@/config/layout';
import { PRODUCTS } from '@/data/products';

export default function Products() {
  return (
    <>
      <Head>
        <title>Saroj Rai | Products</title>
        <meta name="description" content="Products built and run by Saroj Rai." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar path="/products" />

      <Box minHeight="100vh" maxWidth={PAGE_MAX_WIDTH} mx="auto" px={PAGE_HORIZONTAL_PADDING} py="8rem">
        <Text as="h1" fontSize="2xl" fontWeight="500" mb="8">
          Products
        </Text>

        <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap="8">
          {PRODUCTS.map((product, productIndex) => (
            <ProductCard key={product.name} product={product} isFeatured={productIndex === 0} />
          ))}
        </Grid>

        <Box
          height="1px"
          my="12"
          bgGradient="to-r"
          gradientFrom="transparent"
          gradientVia="gray.500"
          gradientTo="transparent"
        />

        <Flex wrap="wrap" align="center" gap="4">
          <Image src="/assets/products/charicha_studios_logo.png" alt="" boxSize="48px" />
          <Box flex="1" minWidth="12rem">
            <Text fontSize="lg" fontWeight="600">
              Charicha Studios
            </Text>
            <Text color="fg.muted">We make apps, games &amp; films.</Text>
          </Box>
          <Link href="https://charicha.com" target="_blank" rel="noreferrer" {...PRODUCT_LINK_STYLE}>
            charicha.com →
          </Link>
        </Flex>
      </Box>

      <Footer />
    </>
  );
}
