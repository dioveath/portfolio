import { Box, Flex, Grid, Image, Text } from '@chakra-ui/react';
import Head from 'next/head';
import { useState } from 'react';
import { LuArrowUpRight, LuImage, LuPanelsTopLeft } from 'react-icons/lu';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import ProductCard from '@/components/ProductCard';
import { PAGE_HORIZONTAL_PADDING, PAGE_MAX_WIDTH } from '@/config/layout';
import { Products } from '@/data/products';
import styles from '@/styles/Products.module.css';

const PageTitle = 'Products by Saroj Rai';
const PageDescription =
  'Explore the apps, games and platforms I’ve built since 2018, from Futsal House to Charicha Institute.';

export default function ProductsPage() {
  const [showScreenshots, setShowScreenshots] = useState(false);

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
        <Box as="main" pt={{ base: '6.5rem', md: '8rem' }}>
          <Flex as="header" align="end" justify="space-between" wrap="wrap" gap="5" mb={{ base: '6', md: '8' }}>
            <Box>
              <h1 className={styles.pageTitle}>Products</h1>
              <Text mt="3" color="fg.muted" fontSize={{ base: 'md', md: 'lg' }}>
                Apps, games and platforms I’ve built since 2018.
              </Text>
            </Box>
            <fieldset aria-label="Product previews" className={styles.previewOptions}>
              <button type="button" aria-pressed={!showScreenshots} onClick={() => setShowScreenshots(false)}>
                <LuImage aria-hidden /> Covers
              </button>
              <button type="button" aria-pressed={showScreenshots} onClick={() => setShowScreenshots(true)}>
                <LuPanelsTopLeft aria-hidden /> Screenshots
              </button>
            </fieldset>
          </Flex>
          <Grid
            templateColumns={{ base: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' }}
            gap={{ base: '6', md: '7' }}
          >
            {Products.map((product, index) => (
              <ProductCard
                key={product.assetName}
                product={product}
                isFeatured={index === 0}
                showScreenshot={showScreenshots}
              />
            ))}
          </Grid>

          <Flex as="aside" wrap="wrap" align="center" gap="4" borderBlockWidth="1px" mt="12" py="7">
            <Image src="/assets/products/charicha_studios_logo.png" alt="" boxSize="48px" />
            <Box flex="1" minWidth="12rem">
              <Text as="h2" fontSize="lg" fontWeight="700">
                Charicha Studios
              </Text>
              <Text color="fg.muted" fontSize="sm">
                We make apps, games and films in Nepal.
              </Text>
            </Box>
            <a className={styles.destination} href="https://charicha.com" target="_blank" rel="noreferrer">
              Visit studio <LuArrowUpRight aria-hidden />
            </a>
          </Flex>
        </Box>
        <Box textAlign="center" fontSize="sm" color="fg.muted" py="4">
          <Footer />
        </Box>
      </Box>
    </>
  );
}
