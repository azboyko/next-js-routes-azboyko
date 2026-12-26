'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function Subtask2Content() {
  const searchParams = useSearchParams();
  const formatted = Array.from(searchParams.entries())
    .map(([key, value]) => `${key}=${value}`)
    .join(', ');

  return <div>Subtask2, query parameters: {formatted}</div>;
}

export default function Subtask2Page() {
  return (
    <Suspense fallback={null}>
      <Subtask2Content />
    </Suspense>
  );
}
