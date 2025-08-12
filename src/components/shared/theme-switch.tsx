'use client';

import { Button } from '@heroui/button';
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from '@heroui/dropdown';
import { Icon } from '@iconify/react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export const ThemeSwitch = () => {
  const t = useTranslations('themes');
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isChanging, setIsChanging] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const themeOptions = [
    {
      value: 'light',
      label: t('light'),
      icon: (
        <Icon
          className="text-yellow-500"
          height={16}
          icon="lucide:sun"
          width={16}
        />
      ),
    },
    {
      value: 'dark',
      label: t('dark'),
      icon: (
        <Icon
          className="text-gray-400"
          height={16}
          icon="lucide:moon"
          width={16}
        />
      ),
    },
    {
      value: 'system',
      label: t('system'),
      icon: (
        <Icon
          className="text-blue-500"
          height={16}
          icon="lucide:monitor"
          width={16}
        />
      ),
    },
  ];

  const handleThemeChange = (newTheme: string) => {
    if (newTheme === theme) return;
    setIsChanging(true);
    setTheme(newTheme);
    setTimeout(() => setIsChanging(false), 150);
  };

  if (!mounted) {
    return (
      <Button className="capitalize min-w-[100px]" variant="bordered">
        <Icon height={20} icon="lucide:sun" width={20} />
        <span className="opacity-0">Loading</span>
      </Button>
    );
  }

  const currentOption = themeOptions.find((opt) => opt.value === theme);

  return (
    <Dropdown placement="bottom-end" radius="md">
      <DropdownTrigger>
        <Button
          className={`h-9 min-w-[100px] rounded-lg px-3 shadow transition-all duration-200 border bg-transparent backdrop-blur-sm ${
            isChanging ? 'opacity-70 pointer-events-none' : ''
          }`}
          disabled={isChanging}
          size="sm"
          variant="bordered"
        >
          <div className="flex select-none items-center gap-2">
            {currentOption?.icon}
            <span className="text-sm font-medium">{currentOption?.label}</span>
            <Icon
              className="h-3 w-3 flex-shrink-0 text-muted-foreground"
              icon="lucide:chevron-down"
            />
          </div>
        </Button>
      </DropdownTrigger>
      <DropdownMenu
        aria-label="Theme selection"
        className="w-48 rounded-md p-1"
        selectedKeys={[theme ?? 'light']}
        selectionMode="single"
        onAction={(key) => handleThemeChange(key as string)}
      >
        {themeOptions.map((opt) => (
          <DropdownItem
            key={opt.value}
            className={`flex items-center gap-2 rounded-md px-3 py-2 transition-all duration-150 ${
              theme === opt.value
                ? 'bg-primary/10 text-primary font-semibold'
                : 'hover:bg-accent text-foreground'
            } ${isChanging ? 'cursor-not-allowed opacity-50' : ''}`}
            isDisabled={isChanging}
            startContent={opt.icon}
          >
            <span className="flex-1 text-sm">{opt.label}</span>
          </DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  );
};
