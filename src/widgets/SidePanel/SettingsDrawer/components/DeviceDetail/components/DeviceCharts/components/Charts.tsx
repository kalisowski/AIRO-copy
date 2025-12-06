import React from 'react';

export default function Charts({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-10 grid w-80 grid-cols-2 grid-rows-2 gap-2 place-self-center">
      {children}
    </div>
  );
}
