import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import Head from 'next/head';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import WorkCard from '../components/WorkCard';
import games from '../data/games_data';

export default function Works() {
  return (
    <>
      <Head>
        <title>Saroj Rai | Games</title>
        <meta name="description" content="Games created by Saroj Rai." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar path="/games" />

      <Box minHeight="100vh" padding={{ base: '8rem 2rem', md: '8rem 4rem', xl: '8rem 20rem' }}>
        <Text fontSize="2xl" fontWeight="500">
          Game Development
        </Text>
        <Flex flexDirection="column" justifyContent="center" alignItems="center" padding="2rem 0" minHeight="100vh">
          <Grid templateColumns={{ sm: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }} gap="2rem 5rem">
            {games.map((game) => (
              <WorkCard key={game.name} work={game} />
            ))}
          </Grid>
        </Flex>
      </Box>
      <Footer />
    </>
  );
}
