import { Box, Button, Dialog, Flex, IconButton, Input, Portal, Text } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { type FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { LuCircleCheck, LuX } from 'react-icons/lu';
import { NEWSLETTER_COPY as copy, isNewsletterConfigured, KIT_FORM_ACTION } from '../config/newsletter';
import { unlockAchievement } from './Achievements';

const MotionBox = motion.create(Box);

type Status = 'idle' | 'submitting' | 'success' | 'error';
type GuardOutcome = 'confirmed' | 'dismissed' | 'failed';

interface KitResponse {
  status?: string;
  url?: string;
  consent?: { enabled?: boolean; url?: string };
}

interface KitGuard {
  url: string;
  required: boolean;
}

export default function NewsletterSignup() {
  const [status, setStatus] = useState<Status>('idle');
  const [guard, setGuard] = useState<KitGuard | null>(null);

  const finishGuard = useCallback(
    (outcome: GuardOutcome) => {
      setGuard(null);
      if (outcome === 'confirmed' || !guard?.required) setStatus('success');
      else setStatus(outcome === 'failed' ? 'error' : 'idle');
    },
    [guard],
  );

  useEffect(() => {
    if (status === 'success') unlockAchievement('newsletter');
  }, [status]);

  if (!isNewsletterConfigured && process.env.NODE_ENV === 'production') return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isNewsletterConfigured || status === 'submitting') return;

    const form = event.currentTarget;
    const body = new FormData(form);
    body.append('referrer', document.referrer);
    body.append('host', window.location.href);

    setStatus('submitting');
    try {
      const response = await fetch(form.action, { method: 'POST', body, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(`Kit responded with ${response.status}`);
      const result: KitResponse = await response.json();

      if (result.status === 'success') {
        if (result.consent?.enabled && result.consent.url) setGuard({ url: result.consent.url, required: false });
        else setStatus('success');
      } else if (result.status === 'quarantined' && result.url) {
        setGuard({ url: result.url, required: true });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <MotionBox
      mt="4"
      mb="8"
      maxWidth={{ base: 'full', sm: '28rem' }}
      initial={{ y: 20 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Text fontSize={{ base: 'md', md: 'lg' }} fontWeight="500" mb="3">
        {copy.intro}
      </Text>

      {status !== 'success' && (
        <form action={KIT_FORM_ACTION} method="post" onSubmit={handleSubmit}>
          <Flex direction={{ base: 'column', sm: 'row' }} gap="2">
            <Input
              type="email"
              name="email_address"
              required
              autoComplete="email"
              placeholder={copy.emailPlaceholder}
              aria-label={copy.emailLabel}
              size="lg"
              flex={{ sm: '1' }}
              bg="bg"
              readOnly={status === 'submitting'}
              onChange={() => status === 'error' && setStatus('idle')}
            />
            <Button
              type="submit"
              size="lg"
              colorPalette="red"
              loading={status === 'submitting'}
              disabled={!isNewsletterConfigured}
            >
              {copy.submitLabel}
            </Button>
          </Flex>
        </form>
      )}

      <Box aria-live="polite" mt="2">
        {status === 'success' && (
          <Flex align="center" gap="2" color="fg.success">
            <LuCircleCheck aria-hidden />
            <Text color="fg">{copy.successMessage}</Text>
          </Flex>
        )}
        {status === 'error' && <Text color="fg.error">{copy.errorMessage}</Text>}
        {!isNewsletterConfigured && (
          <Text fontSize="sm" color="fg.muted">
            Dev only: set KIT_FORM_ID in config/newsletter.ts to enable signups.
          </Text>
        )}
      </Box>

      {guard && <KitGuardDialog key={guard.url} url={guard.url} required={guard.required} onFinish={finishGuard} />}
    </MotionBox>
  );
}

const GUARD_TIMEOUT_MS = 10_000;

interface KitGuardDialogProps {
  url: string;
  required: boolean;
  onFinish: (outcome: GuardOutcome) => void;
}

function KitGuardDialog({ url, required, onFinish }: KitGuardDialogProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [size, setSize] = useState<{ width?: number; height?: number }>({});

  useEffect(() => {
    const timer = required ? undefined : window.setTimeout(() => onFinish('failed'), GUARD_TIMEOUT_MS);

    const handleMessage = (event: MessageEvent) => {
      if (!frameRef.current || event.source !== frameRef.current.contentWindow) return;
      const data = event.data as { name?: string; width?: number; height?: number } | null;

      if (data?.name === 'ckjs:guard:size') {
        window.clearTimeout(timer);
        setSize({ width: data.width, height: data.height });
      } else if (data?.name === 'ckjs:guard:confirmed') {
        window.clearTimeout(timer);
        onFinish('confirmed');
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('message', handleMessage);
    };
  }, [required, onFinish]);

  return (
    <Dialog.Root open placement="center" onOpenChange={(details) => !details.open && onFinish('dismissed')}>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content width="auto" maxWidth="calc(100vw - 2rem)" overflow="hidden">
            <Dialog.Title srOnly>{copy.verifyTitle}</Dialog.Title>
            <iframe
              ref={frameRef}
              src={url}
              title={copy.verifyTitle}
              style={{
                display: 'block',
                border: 0,
                maxWidth: '100%',
                width: size.width ? `${size.width}px` : 'min(480px, calc(100vw - 2rem))',
                height: size.height ? `${size.height}px` : '480px',
              }}
            />
            <Dialog.CloseTrigger asChild>
              <IconButton variant="ghost" size="sm" aria-label="Close">
                <LuX />
              </IconButton>
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
