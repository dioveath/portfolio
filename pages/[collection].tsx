import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import WorkCard from '../components/WorkCard';
import { PAGE_HORIZONTAL_PADDING, PAGE_MAX_WIDTH } from '../config/layout';
import { COLLECTIONS, type CollectionName } from '../data/works';

interface CollectionProps {
  name: CollectionName;
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: Object.keys(COLLECTIONS).map((collection) => ({ params: { collection } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<CollectionProps, { collection: CollectionName }> = ({ params }) => ({
  props: { name: params?.collection ?? 'works' },
});

export default function Collection({ name }: CollectionProps) {
  const { title, heading, description, items } = COLLECTIONS[name];

  return (
    <>
      <Head>
        <title>{`Saroj Rai | ${title}`}</title>
        <meta name="description" content={description} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar path={`/${name}`} />

      <Box minHeight="100vh" maxWidth={PAGE_MAX_WIDTH} mx="auto" px={PAGE_HORIZONTAL_PADDING} py="8rem">
        <Text fontSize="2xl" fontWeight="500">
          {heading}
        </Text>

        <Flex flexDirection="column" justifyContent="center" alignItems="center" padding="2rem 0" minHeight="100vh">
          <Grid templateColumns={{ sm: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }} gap="2rem 5rem">
            {items.map((item) => (
              <WorkCard key={item.name} work={item} />
            ))}
          </Grid>
        </Flex>
      </Box>
      <Footer />
    </>
  );
}
