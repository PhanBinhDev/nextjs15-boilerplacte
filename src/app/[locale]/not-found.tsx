'use client';

import '@/styles/globals.css';
import { Button } from '@heroui/button';
import { Card, CardBody, CardFooter, CardHeader } from '@heroui/card';
import { Icon } from '@iconify/react';
import { useLocale } from 'next-intl';
import React from 'react';

import { useRouter } from '@/i18n/navigation';

const messages = {
  en: {
    title: 'Page Not Found',
    message: 'The page you are looking for does not exist.',
    backToHome: 'Back to Home',
  },
  vi: {
    title: 'Không tìm thấy trang',
    message: 'Trang bạn đang tìm kiếm không tồn tại.',
    backToHome: 'Quay về trang chủ',
  },
};

const NotFound: React.FC = () => {
  const router = useRouter();
  const locale = useLocale() as keyof typeof messages;

  return (
    <div className="flex items-center justify-center min-h-[80vh] bg-background">
      <Card className="max-w-md w-full p-3">
        <CardHeader className="justify-center items-center">
          <h1 className="text-4xl font-bold text-danger">404</h1>
        </CardHeader>
        <CardBody className="space-y-4 flex items-center justify-center">
          <h2 className="text-2xl font-semibold">{messages[locale].title}</h2>
          <p className="text-foreground-500">{messages[locale].message}</p>
        </CardBody>
        <CardFooter className="justify-center">
          <Button
            color="primary"
            startContent={<Icon icon="lucide:home" />}
            variant="solid"
            onPress={() => router.push('/')}
          >
            {messages[locale].backToHome}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default NotFound;
