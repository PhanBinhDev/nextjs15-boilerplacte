'use client';

import { Button } from '@heroui/button';
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from '@heroui/dropdown';
import { Icon } from '@iconify/react';
import { useLocale } from 'next-intl';
import Image from 'next/image';
import { useState, useTransition } from 'react';

import { usePathname, useRouter } from '@/i18n/navigation';

const languages = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flagUrl: '/images/flags/en.png',
    shortCode: 'EN',
  },
  {
    code: 'vi',
    name: 'Vietnamese',
    nativeName: 'Tiếng Việt',
    flagUrl: '/images/flags/vi.png',
    shortCode: 'VI',
  },
];

const LanguageSwitch = () => {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleLanguageChange = (newLocale: string) => {
    if (newLocale === locale) {
      setIsOpen(false);

      return;
    }
    setIsOpen(false);
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  const currentLanguage = languages.find((lang) => lang.code === locale);

  return (
    <Dropdown isOpen={isOpen} placement="bottom-end" onOpenChange={setIsOpen}>
      <DropdownTrigger>
        <Button
          className={`h-9 min-w-[64px] rounded-lg px-3 shadow transition-all duration-200 border backdrop-blur-sm ${
            isPending ? 'opacity-70 pointer-events-none' : ''
          }`}
          disabled={isPending}
          size="sm"
          variant="bordered"
        >
          <div className="flex select-none items-center gap-2">
            {isPending ? (
              <>
                <Icon
                  className="h-4 w-4 animate-spin text-muted-foreground"
                  icon="lucide:loader-2"
                />
                <span className="inline-block h-5 w-[24px] bg-muted-foreground/20 rounded" />
              </>
            ) : (
              <>
                {currentLanguage?.flagUrl && (
                  <Image
                    alt={`${currentLanguage.name} flag`}
                    className="flex-shrink-0 rounded-sm object-cover"
                    height={12}
                    src={currentLanguage.flagUrl}
                    width={16}
                  />
                )}
                <span className="hidden min-w-[24px] text-center text-sm font-medium text-foreground md:block">
                  {currentLanguage?.shortCode}
                </span>
              </>
            )}
            <Icon
              className="h-3 w-3 flex-shrink-0 text-muted-foreground"
              icon="lucide:chevron-down"
            />
          </div>
        </Button>
      </DropdownTrigger>
      <DropdownMenu
        aria-label="Language selection"
        className="w-48 rounded-md p-1"
        selectedKeys={[locale]}
        selectionMode="single"
        onAction={(key) => handleLanguageChange(key as string)}
      >
        {languages.map((language) => (
          <DropdownItem
            key={language.code}
            className={`flex items-center gap-2 rounded-md px-3 py-2 transition-all duration-150 ${
              locale === language.code
                ? 'bg-primary/10 text-primary font-semibold'
                : 'hover:bg-accent text-foreground'
            } ${isPending ? 'cursor-not-allowed opacity-50' : ''}`}
            isDisabled={isPending}
            startContent={
              <Image
                alt={`${language.name} flag`}
                className="rounded-sm object-cover shadow-sm"
                height={14}
                src={language.flagUrl}
                width={20}
              />
            }
            onClick={() => handleLanguageChange(language.code)}
          >
            <span className="flex-1 text-sm">{language.name}</span>
          </DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  );
};

export default LanguageSwitch;
