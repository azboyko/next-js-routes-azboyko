'use client';

import { useParams } from 'next/navigation';

export default function Subtask1Page() {
  const params = useParams();
  return <div>Subtask1, parameter: {params.param}</div>;
}
