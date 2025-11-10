'use client';

import React, { useState, useEffect } from 'react';

interface ClientOnlyProps {
  children: React.ReactNode;
}

// This component only renders its children on the client side after mounting.
export default function ClientOnly({ children }: ClientOnlyProps): React.ReactNode {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    // Render nothing or a placeholder on the server and initial client render
    return null;
    // Or return a loading spinner/placeholder:
    // return <div>Loading...</div>;
  }

  return <>{children}</>;
}
