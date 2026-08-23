import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import Head from 'next/head';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import WorkCard from '../components/WorkCard';
import { PAGE_HORIZONTAL_PADDING, PAGE_MAX_WIDTH } from '../config/layout';
import works from '../data/work_data';

export default function Works() {
  return (
    <>
      <Head>
        <title>Saroj Rai | Works</title>
        <meta name="description" content="Selected software projects by Saroj Rai." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar path="/works" />

      <Box minHeight="100vh" maxWidth={PAGE_MAX_WIDTH} mx="auto" px={PAGE_HORIZONTAL_PADDING} py="8rem">
        <Text fontSize="2xl" fontWeight="500">
          Full Stack Development
        </Text>

        <Flex flexDirection="column" justifyContent="center" alignItems="center" padding="2rem 0" minHeight="100vh">
          <Grid templateColumns={{ sm: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }} gap="2rem 5rem">
            {works.map((work) => (
              <WorkCard key={work.name} work={work} />
            ))}
          </Grid>
        </Flex>
      </Box>
      <Footer />
    </>
  );
}
