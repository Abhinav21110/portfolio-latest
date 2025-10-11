'use client';

import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { TextEffect } from './text-effect';

type PresetType = 'blur' | 'shake' | 'scale' | 'fade' | 'slide';

type ScrollTextEffectProps = {
  children: string;
  per?: 'word' | 'char' | 'line';
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  preset?: PresetType;
  delay?: number;
  segmentWrapperClassName?: string;
};

export function ScrollTextEffect({
  children,
  per = 'word',
  as = 'p',
  className,
  preset = 'fade',
  delay = 0,
  segmentWrapperClassName,
}: ScrollTextEffectProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-50px' });

  return (
    <div ref={ref}>
      <TextEffect
        per={per}
        as={as}
        preset={preset}
        delay={delay}
        trigger={isInView}
        className={className}
        segmentWrapperClassName={segmentWrapperClassName}
      >
        {children}
      </TextEffect>
    </div>
  );
}
