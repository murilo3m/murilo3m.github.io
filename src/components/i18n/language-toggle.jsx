import React, { useEffect, useState } from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SUPPORTED_LANGUAGES, useTranslation } from '../../i18n';
import { cn } from '../../lib/utils';

export function LanguageToggle({ className }) {
  const { language, setLanguage, t } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={cn(
          'inline-flex h-9 w-[5.25rem] items-center justify-center rounded-md border border-border bg-background',
          className
        )}
      />
    );
  }

  const current =
    SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label={`${t.header.toggleLanguage}: ${current.name}`}
          className={cn(
            'group relative inline-flex h-9 items-center gap-1.5 overflow-hidden rounded-md border border-border bg-background px-2.5 text-xs font-medium text-foreground',
            'transition-all duration-300 hover:scale-105 hover:bg-accent hover:text-accent-foreground',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            'data-[state=open]:bg-accent data-[state=open]:text-accent-foreground data-[state=open]:scale-105',
            className
          )}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 opacity-0 transition-opacity duration-300 group-hover:opacity-20 group-data-[state=open]:opacity-20"
          />
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current.code}
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 text-base leading-none"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {current.flag}
            </motion.span>
          </AnimatePresence>
          <span className="relative z-10 tracking-wide">{current.label}</span>
          <ChevronDown
            className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-data-[state=open]:rotate-180"
            aria-hidden="true"
          />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className={cn(
            'z-50 min-w-[10rem] overflow-hidden rounded-md border border-border/60 bg-card/95 p-1 text-foreground shadow-xl backdrop-blur-md',
            'data-[state=open]:animate-in data-[state=closed]:animate-out',
            'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
            'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
            'data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2'
          )}
        >
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isActive = lang.code === language;
            return (
              <DropdownMenu.Item
                key={lang.code}
                onSelect={() => setLanguage(lang.code)}
                className={cn(
                  'group/item relative flex cursor-pointer select-none items-center gap-2.5 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors',
                  'focus:bg-accent focus:text-accent-foreground',
                  isActive && 'text-foreground'
                )}
              >
                <span className="text-base leading-none">{lang.flag}</span>
                <span className="flex-1">{lang.name}</span>
                <span className="ml-auto inline-flex h-4 w-4 items-center justify-center">
                  {isActive && (
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.18 }}
                      className="text-primary"
                    >
                      <Check className="h-4 w-4" />
                    </motion.span>
                  )}
                </span>
              </DropdownMenu.Item>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
