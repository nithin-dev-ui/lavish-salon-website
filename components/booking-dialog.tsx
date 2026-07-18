'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { SALON, telLink, waLink } from '@/lib/site';
import { CalendarDays, Phone, MessageCircle, Check } from 'lucide-react';

interface BookingDialogProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  preset?: string;
}

export function BookingDialog({ open, onOpenChange, preset }: BookingDialogProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preset ?? '');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const summary = [
    `New Appointment Request — ${SALON.name}`,
    ``,
    `Name: ${name || '—'}`,
    `Phone: ${phone || '—'}`,
    `Service: ${service || '—'}`,
    `Preferred Date: ${date || '—'}`,
    `Preferred Time: ${time || '—'}`,
  ].join('\n');

  const handleWhatsApp = () => {
    window.open(waLink(summary), '_blank', 'noopener,noreferrer');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-2xl border border-gold/30 bg-white p-6 sm:p-8">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-ink">Book an Appointment</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Share a few details and we&apos;ll confirm your slot on WhatsApp.
          </DialogDescription>
        </DialogHeader>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            handleWhatsApp();
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="bk-name">Full Name</Label>
            <Input id="bk-name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Your name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bk-phone">Phone Number</Label>
            <Input id="bk-phone" value={phone} onChange={(e) => setPhone(e.target.value)} required inputMode="tel" placeholder="+91 …" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bk-service">Service</Label>
            <Input id="bk-service" value={service} onChange={(e) => setService(e.target.value)} placeholder="e.g. Saffron Glow Facial" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="bk-date">Preferred Date</Label>
              <Input id="bk-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bk-time">Preferred Time</Label>
              <Input id="bk-time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
          </div>

          <Button type="submit" className="w-full bg-ink text-white hover:bg-ink/90">
            <MessageCircle className="mr-2 h-4 w-4" /> Confirm on WhatsApp
          </Button>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Check className="h-3.5 w-3.5 text-gold" /> No spam — we only use your details to confirm the booking.
          </div>
          <div className="flex items-center justify-between pt-1 text-sm">
            <a href={telLink()} className="inline-flex items-center gap-1.5 text-ink hover:text-gold">
              <Phone className="h-4 w-4" /> Call instead
            </a>
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <CalendarDays className="h-4 w-4" /> Open 7 days
            </span>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
