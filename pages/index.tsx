import { Box, Flex, Image, List, Text, useMediaQuery, Wrap } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import Link from 'next/link';
import { BsGithub, BsLinkedin } from 'react-icons/bs';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useColorModeValue } from '../components/ui/color-mode';
import { FloatingPaths } from '../components/ui/floating-paths';
import { Meteors } from '../components/ui/meteors';

const HeroBox3D = dynamic(() => import('../components/home/HeroBox3D'), { ssr: false });
const MotionBox = motion.create(Box);
const MotionFlex = motion.create(Flex);
const MotionText = motion.create(Text);

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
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
  const [isDesktop] = useMediaQuery(['(min-width: 1024px)'], { fallback: [false] });
  const subtitleColor = useColorModeValue('gray.600', 'gray.300');

  return (
    <>
      <Head>
        <title>Saroj Rai | Full Stack Engineer & AI Developer</title>
        <meta
          name="description"
          content="Full Stack Engineer specializing in AI-powered solutions, SaaS platforms, and scalable systems. Expert in TypeScript, Python, and LLM technologies. Available for hire."
        />
        <meta
          name="keywords"
          content="Full Stack Engineer, Software Engineer, AI Developer, TypeScript, Python, LLM, Portfolio, Tech Stack, For Hire, Software Development, Web Development, AI Solutions"
        />
        <meta name="author" content="Saroj Rai" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Saroj Rai | Full Stack Engineer & AI Developer" />
        <meta
          property="og:description"
          content="Full Stack Engineer specializing in AI-powered solutions, SaaS platforms, and scalable systems. Expert in TypeScript, Python, and LLM technologies."
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/assets/profile.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Saroj Rai | Full Stack Engineer & AI Developer" />
        <meta
          name="twitter:description"
          content="Full Stack Engineer specializing in AI-powered solutions and scalable systems. Available for hire."
        />
        <meta name="twitter:image" content="/assets/profile.png" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://raisaroj360.com.np" />
      </Head>

      <Navbar />
      {isDesktop && <HeroBox3D />}

      <Box position="absolute" inset={0} width="100%" height="100%" zIndex={0} overflow="hidden" pointerEvents="none">
        <Meteors number={200} />
        <FloatingPaths position={1} />
      </Box>

      <Flex
        as="main"
        minHeight="100vh"
        direction="column"
        padding={{ sm: '5rem 1rem 0', base: '5rem 2rem 0', md: '4rem 3rem 0', xl: '4rem 8rem 0' }}
        maxWidth="1280px"
        margin="auto"
      >
        <Flex flex={1}>
          <Box>
            <MotionFlex justifyContent="space-between" alignItems="center" {...fadeInUp}>
              <Box>
                <MotionText
                  fontSize="4xl"
                  fontWeight="700"
                  bgGradient="to-r"
                  gradientFrom="red.400"
                  gradientTo="red.700"
                  bgClip="text"
                  {...fadeInUp}
                >
                  Saroj Rai
                </MotionText>
                <MotionText fontSize="xl" fontWeight="500" color={subtitleColor} {...fadeInUp}>
                  Full Stack Engineer
                </MotionText>
                <Wrap gap="4rem" marginTop="1rem">
                  <Link href="https://github.com/dioveath" target="_blank" rel="noreferrer" aria-label="GitHub profile">
                    <Box
                      as={BsGithub}
                      boxSize="30px"
                      transition="all 0.3s ease"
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
                      transition="all 0.3s ease"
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
                transition="transform 0.3s ease"
                _hover={{ transform: 'scale(1.05)' }}
              />
            </MotionFlex>

            <Box
              height="1px"
              my="4"
              bgGradient="to-r"
              gradientFrom="transparent"
              gradientVia="gray.500"
              gradientTo="transparent"
            />

            <MotionBox {...stagger}>
              <MotionBox {...fadeInUp}>
                <Text fontSize={{ base: 'md', md: 'lg' }} letterSpacing="wide" mb="6" fontWeight="normal">
                  I build robust, scalable systems using modern tools (TypeScript/Python/LLMs), merging technical
                  expertise with AI innovation to deliver powerful solutions and real-world results.
                </Text>

                <Text fontWeight="500" mb="4">
                  I&apos;ve:
                </Text>
                <List.Root gap="0.5" listStylePosition="inside">
                  <List.Item>✔️ Shipped SaaS apps used by 1,000+ users</List.Item>
                  <List.Item>
                    ✔️ Designed enterprise SaaS solutions for businesses that manage 100k+ requests per month
                  </List.Item>
                  <List.Item>✔️ Built AI-powered tools for process automation, cutting operations time by 30%</List.Item>
                </List.Root>

                <Text fontWeight="500" mt="6" mb="4">
                  Why tech leaders choose me:
                </Text>
                <List.Root gap="0.5" listStylePosition="inside">
                  <List.Item>
                    🚀 Growth mindset: Launched 2 tech ventures while mastering full-stack development{' '}
                    <Text as="span" fontSize="sm" color="gray.500">
                      (self-funded)
                    </Text>
                  </List.Item>
                  <List.Item>
                    🤖 AI fluency: Design LLM-enhanced apps and RAG systems (LangChain/OpenAI/Pinecone)
                  </List.Item>
                  <List.Item>
                    ⚡ Rapid execution: Deliver MVP-to-scale solutions 40% faster than agency benchmarks
                  </List.Item>
                </List.Root>
              </MotionBox>
            </MotionBox>
          </Box>
        </Flex>

        <Footer />
      </Flex>
    </>
  );
}
