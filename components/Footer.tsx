import { Flex, Link } from '@chakra-ui/react';
import { motion } from 'framer-motion';

const MotionFlex = motion.create(Flex);
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ padding: '1rem' }}>
      <Link href="https://raisaroj360.com.np">
        <MotionFlex direction="column" justifyContent="space-between" alignItems="center" {...fadeInUp}>
          <span>Copyright © 2022–{currentYear} Saroj Rai. All rights reserved.</span>
        </MotionFlex>
      </Link>
    </footer>
  );
}
