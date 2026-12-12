import { Banknote, CreditCard, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { OnArrivalPaymentChoice } from '@/lib/onArrivalPayment';

interface PaymentMethodSelectorProps {
  value: OnArrivalPaymentChoice;
  onChange: (method: OnArrivalPaymentChoice) => void;
}

const choices: Array<{
  value: OnArrivalPaymentChoice;
  title: string;
  description: string;
  Icon: typeof Banknote;
}> = [
  {
    value: 'cash',
    title: 'Cash',
    description: 'Pay when your order arrives or when you collect it',
    Icon: Banknote,
  },
  {
    value: 'card',
    title: 'Card (swipe/tap)',
    description: 'Pay by card at delivery or collection',
    Icon: CreditCard,
  },
];

export function PaymentMethodSelector({ value, onChange }: PaymentMethodSelectorProps) {
  return (
    <div className="space-y-2" role="group" aria-label="Payment method">
      {choices.map(({ value: choice, title, description, Icon }) => {
        const selected = value === choice;
        return (
          <Button
            key={choice}
            type="button"
            variant="outline"
            aria-pressed={selected}
            onClick={() => onChange(choice)}
            className={cn(
              'h-auto min-h-20 w-full justify-start gap-3 p-4 text-left whitespace-normal',
              selected && 'border-primary bg-primary/5 ring-1 ring-primary/20',
            )}
          >
            <span className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
              selected ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground',
            )}>
              <Icon className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{title}</span>
              <span className="block text-sm font-normal text-muted-foreground">{description}</span>
            </span>
            {selected && <Check className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />}
          </Button>
        );
      })}
    </div>
  );
}