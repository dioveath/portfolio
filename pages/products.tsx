import { Box, Flex, Grid, Heading, Image, Link, Text } from '@chakra-ui/react';
import Head from 'next/head';
import { LuArrowUpRight } from 'react-icons/lu';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import ProductCard, { DestinationLinkStyle } from '@/components/ProductCard';
import { PAGE_HORIZONTAL_PADDING, PAGE_MAX_WIDTH } from '@/config/layout';
import { Products } from '@/data/products';

const PageTitle = 'Products by Saroj Rai';
const PageDescription = 'Apps, games and platforms built by Saroj Rai, from Futsal House to Charicha Institute.';

export default function ProductsPage() {
  return (
    <>
      <Head>
        <title>{PageTitle}</title>
        <meta name="description" content={PageDescription} />
        <meta property="og:title" content={PageTitle} />
        <meta property="og:description" content={PageDescription} />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content={`https://raisaroj360.com.np/assets/products/${Products[0].assetName}_cover.webp`}
        />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://raisaroj360.com.np/products" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Navbar />
      <Box maxWidth={PAGE_MAX_WIDTH} mx="auto" px={PAGE_HORIZONTAL_PADDING}>
        <Box as="main" pt={{ base: '24', md: '28' }}>
          <Heading
            as="h1"
            mb={{ base: '6', md: '8' }}
            fontSize={{ base: '5xl', md: '6xl' }}
            fontWeight="extrabold"
            lineHeight="1"
            letterSpacing="tighter"
            _after={{ content: '""', display: 'inline-block', boxSize: '0.15em', ms: '0.08em', bg: 'red.500' }}
          >
            Products
          </Heading>
          <Grid
            templateColumns={{ base: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' }}
            gap={{ base: '6', md: '8' }}
          >
            {Products.map((product, index) => (
              <ProductCard key={product.assetName} product={product} isFeatured={index === 0} />
            ))}
          </Grid>

          <Flex as="aside" wrap="wrap" align="center" gap="4" borderBlockWidth="1px" mt="12" py="8">
            <Image src="/assets/products/charicha_studios_logo.png" alt="" boxSize="12" />
            <Box flex="1" minWidth="48">
              <Heading as="h2" fontSize="lg" fontWeight="bold">
                Charicha Studios
              </Heading>
              <Text color="fg.muted" fontSize="sm">
                We make apps, games and films.
              </Text>
            </Box>
            <Link href="https://charicha.com" target="_blank" rel="noreferrer" {...DestinationLinkStyle}>
              Visit studio <LuArrowUpRight aria-hidden />
            </Link>
          </Flex>
        </Box>
        <Footer />
      </Box>
    </>
  );
}
