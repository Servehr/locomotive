'use client';
import { usePathname } from 'next/navigation';
import Header1 from '@/components/headers/Header1';

export default function ConditionalLayout({ children }) 
{
  const pathname = usePathname();
  const hideHeaderRoutes = ['/login', '/register'];


  return (
    <>
      {!hideHeaderRoutes.includes(pathname) && <Header1 />}
      {children}
    </>
  );
}
