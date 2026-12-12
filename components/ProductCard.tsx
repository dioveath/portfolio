import { Dialog, Flex, IconButton, Image, Portal, Text } from '@chakra-ui/react';
import { LuArrowRight, LuArrowUpRight, LuMaximize2, LuX } from 'react-icons/lu';
import type { Product } from '@/data/products';
import styles from '@/styles/Products.module.css';

interface ProductCardProps {
  product: Product;
  isFeatured?: boolean;
  showScreenshot?: boolean;
}

export default function ProductCard({ product, isFeatured = false, showScreenshot = false }: ProductCardProps) {
  const assetPath = `/assets/products/${product.assetName}`;
  const screenshot = `${assetPath}_screenshot.webp`;
  const destinations = product.links.map(({ href, label }) => (
    <a
      key={href}
      href={href}
      target="_blank"
      rel="noreferrer"
      className={styles.destination}
      aria-label={`${label} for ${product.name}`}
    >
      {label} <LuArrowUpRight aria-hidden />
    </a>
  ));
  const statistics = product.statistics.length > 0 && (
    <dl className={styles.statistics}>
      {product.statistics.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );

  return (
    <Dialog.Root placement="center" size="lg" scrollBehavior="inside" lazyMount unmountOnExit>
      <article className={styles.productCard} data-featured={isFeatured || undefined}>
        <div className={styles.preview}>
          <Image
            src={showScreenshot ? screenshot : `${assetPath}_cover.webp`}
            alt={showScreenshot ? product.screenshotDescription : ''}
            loading={isFeatured ? 'eager' : 'lazy'}
            fit={showScreenshot ? 'contain' : 'cover'}
            className={showScreenshot ? undefined : styles.cover}
          />
        </div>
        <div className={styles.overview}>
          <div className={styles.metadata}>
            {isFeatured && (
              <span className={styles.featured}>
                <svg width="16" height="16" viewBox="0 0 11 11" fill="currentColor" aria-hidden="true">
                  <path d="M5 0h1v1h1v2h1v1h3v1h-1v1H9v1H8v2h1v2H7v-1H6V9H5v1H4v1H2V9h1V7H2V6H1V5H0V4h3V3h1V1h1z" />
                </svg>
                Featured
              </span>
            )}
            {product.timeline}
            {!isFeatured && statistics}
          </div>
          <h2 className={styles.productName}>
            <Image src={`${assetPath}_logo.png`} alt="" loading="lazy" />
            {product.name}
          </h2>
          <p className={styles.summary}>{product.summary}</p>
          {isFeatured && statistics}
          <div className={styles.actions}>
            <Dialog.Trigger className={styles.detailsButton} aria-label={`View details for ${product.name}`}>
              View details <LuArrowRight aria-hidden />
            </Dialog.Trigger>
            {destinations[0]}
          </div>
        </div>
      </article>
      <Portal>
        <Dialog.Backdrop backdropFilter="blur(4px)" />
        <Dialog.Positioner p={{ base: '3', md: '6' }}>
          <Dialog.Content maxHeight="full" className={styles.details}>
            <Dialog.Header py="3" alignItems="center" justifyContent="space-between" gap="3">
              <Dialog.Title fontSize={{ base: 'xl', md: '2xl' }} fontWeight="800" letterSpacing="-0.04em">
                {product.name}
              </Dialog.Title>
              <Dialog.CloseTrigger asChild position="static">
                <IconButton aria-label="Close product details" variant="ghost">
                  <LuX />
                </IconButton>
              </Dialog.CloseTrigger>
            </Dialog.Header>
            <Dialog.Body>
              <a
                className={styles.fullPreview}
                href={screenshot}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open full-size screenshot of ${product.name} in a new tab`}
              >
                <Image src={screenshot} fit="contain" alt={product.screenshotDescription} />
                <LuMaximize2 aria-hidden />
              </a>
              <Flex align="center" gap="4" wrap="wrap" mt="5">
                <Text color="fg.muted" fontSize="sm">
                  {product.timeline}
                </Text>
                {statistics}
              </Flex>
              <Dialog.Description mt="4" fontSize="md" lineHeight="1.7">
                {product.story}
              </Dialog.Description>
            </Dialog.Body>
            <Dialog.Footer borderTopWidth="1px" py="3" justifyContent="start" flexWrap="wrap" gap="1rem">
              {destinations}
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
