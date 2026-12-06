import { Box, Flex, Grid, Image, Text, Wrap } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import Link from 'next/link';
import { BsGithub, BsLinkedin } from 'react-icons/bs';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import NewsletterSignup from '../components/NewsletterSignup';
import { FloatingPaths } from '../components/ui/floating-paths';
import { Meteors } from '../components/ui/meteors';
import { PAGE_HORIZONTAL_PADDING, PAGE_MAX_WIDTH } from '../config/layout';

const HeroBox3D = dynamic(() => import('../components/home/HeroBox3D'), { ssr: false });
const MotionBox = motion.create(Box);
const MotionFlex = motion.create(Flex);
const MotionText = motion.create(Text);

const TITLE = 'Saroj Rai | Solopreneur';
const DESCRIPTION = 'Solopreneur. Minimal, clinical, scalable design, working with multiple AI agents.';

const PROOF = [
  { value: '$100K', caption: 'E-commerce revenue from organic marketing' },
  { value: '30M', caption: 'Organic views across Instagram, YouTube and TikTok' },
  { value: '100K', caption: 'Followers across all platforms' },
];

const slideInUp = {
  initial: { y: 20 },
  animate: { y: 0 },
  transition: { duration: 0.5 },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function Home() {
  return (
    <Box position="relative" minHeight="100vh" isolation="isolate">
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta
          name="keywords"
          content="Solopreneur, AI Agents, Software Engineer, AI Developer, TypeScript, Python, LLM, Portfolio, Tech Stack, Software Development, Web Development, AI Solutions"
        />
        <meta name="author" content="Saroj Rai" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/assets/profile.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content="/assets/profile.png" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://raisaroj360.com.np" />
      </Head>

      <Navbar zIndex={3} />
      <HeroBox3D />

      <Box
        position="absolute"
        inset={0}
        width="100%"
        height="100%"
        zIndex={0}
        overflow="hidden"
        pointerEvents="none"
        contain="paint"
      >
        <Meteors number={200} />
        <FloatingPaths position={1} />
      </Box>

      <Flex
        as="main"
        position="relative"
        zIndex={2}
        minHeight="100vh"
        direction="column"
        maxWidth={PAGE_MAX_WIDTH}
        mx="auto"
        px={PAGE_HORIZONTAL_PADDING}
        pt={{ base: '6rem', md: '7rem' }}
      >
        <Flex flex={1}>
          <Box>
            <MotionFlex justifyContent="space-between" alignItems="center" {...slideInUp}>
              <Box>
                <MotionText
                  as="h1"
                  fontSize="clamp(3.5rem, 9vw, 6.5rem)"
                  fontWeight="800"
                  lineHeight="1"
                  letterSpacing="-0.05em"
                  pb="0.1em"
                  bgGradient="to-r"
                  gradientFrom="red.400"
                  gradientTo="red.700"
                  bgClip="text"
                  {...slideInUp}
                >
                  Saroj Rai
                </MotionText>
                <MotionText
                  fontSize={{ base: '2xl', md: '4xl' }}
                  fontWeight="300"
                  lineHeight="1.1"
                  letterSpacing="-0.03em"
                  color="fg.muted"
                  width="fit-content"
                  transitionProperty="font-weight, color"
                  transitionDuration="0.4s"
                  _hover={{ fontWeight: '800', color: 'fg' }}
                  {...slideInUp}
                >
                  Solopreneur
                </MotionText>
                <Wrap gap="4rem" marginTop="6" marginBottom="4">
                  <Link href="https://github.com/dioveath" target="_blank" rel="noreferrer" aria-label="GitHub profile">
                    <Box
                      as={BsGithub}
                      boxSize="30px"
                      transform="translateY(0)"
                      transition="transform 0.3s ease, color 0.3s ease"
                      _hover={{ transform: 'translateY(-2px)', color: 'red.400' }}
                    />
                  </Link>
                  <Link
                    href="https://www.linkedin.com/in/saroj-rai-11739a110/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                  >
                    <Box
                      as={BsLinkedin}
                      boxSize="30px"
                      transform="translateY(0)"
                      transition="transform 0.3s ease, color 0.3s ease"
                      _hover={{ transform: 'translateY(-2px)', color: 'blue.400' }}
                    />
                  </Link>
                </Wrap>
              </Box>
              <Image
                alt="Saroj Rai"
                src="/assets/profile.png"
                height={{ base: '160px', md: '200px' }}
                borderRadius="full"
                transform="scale(1)"
                transition="transform 0.3s ease"
                _hover={{ transform: 'scale(1.05)' }}
              />
            </MotionFlex>

            <NewsletterSignup />

            <Box
              height="1px"
              my="4"
              bgGradient="to-r"
              gradientFrom="transparent"
              gradientVia="gray.500"
              gradientTo="transparent"
            />

            <MotionBox {...stagger}>
              <MotionBox {...slideInUp}>
                <Text
                  fontSize={{ base: 'xl', md: '2xl' }}
                  lineHeight="1.4"
                  letterSpacing="-0.015em"
                  maxWidth="36rem"
                  textWrap="pretty"
                  color="fg.muted"
                  mb="12"
                >
                  <Text as="span" color="fg" fontWeight="700">
                    I build lean, robust, scalable systems
                  </Text>{' '}
                  merging technical system design expertise with AI innovation to deliver powerful solutions and
                  real-world results.
                </Text>

                <Grid
                  templateColumns={{ base: '1fr', sm: 'repeat(3, 1fr)' }}
                  gap="6"
                  maxWidth="36rem"
                  mb={{ base: '12', md: '16' }}
                >
                  {PROOF.map(({ value, caption }) => (
                    <Box
                      key={value}
                      position="relative"
                      borderTopWidth="1px"
                      borderColor="border"
                      pt="4"
                      _before={{
                        content: '""',
                        position: 'absolute',
                        top: '-1px',
                        left: 0,
                        width: '2rem',
                        height: '2px',
                        bg: 'red.500',
                      }}
                    >
                      <Text
                        fontSize="clamp(2.25rem, 3.6vw, 3.25rem)"
                        fontWeight="800"
                        lineHeight="1"
                        letterSpacing="-0.045em"
                        fontVariantNumeric="tabular-nums"
                      >
                        {value}
                        <Text as="span" color="red.500">
                          +
                        </Text>
                      </Text>
                      <Text mt="2" fontSize="sm" lineHeight="1.45" color="fg.muted" textWrap="pretty">
                        {caption}
                      </Text>
                    </Box>
                  ))}
                </Grid>
              </MotionBox>
            </MotionBox>
          </Box>
        </Flex>

        <Footer />
      </Flex>
    </Box>
  );
}
