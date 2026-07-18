'use client';

import { createContext, useCallback, useContext, useState } from 'react';
import { BookingDialog } from '@/components/booking-dialog';

interface BookingCtx {
  openBooking: (preset?: string) => void;
}

const Ctx = createContext<BookingCtx | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState<string | undefined>(undefined);

  const openBooking = useCallback((p?: string) => {
    setPreset(p);
    setOpen(true);
  }, []);

  return (
    <Ctx.Provider value={{ openBooking }}>
      {children}
      <BookingDialog open={open} onOpenChange={setOpen} preset={preset} />
    </Ctx.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}
