'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useNumberCondition } from '../AppShell';

export default function Subtask3Page() {
  const { isOdd } = useNumberCondition();
  const router = useRouter();

  useEffect(() => {
    if (!isOdd) {
      router.replace('/');
    }
  }, [isOdd, router]);

  if (!isOdd) {
    return null;
  }

  return <div>Subtask3, protected information</div>;
}
