import { describe, expect, it } from 'vitest';
import { getOnArrivalPaymentConfirmationRequest } from './onArrivalPayment';

describe('on-arrival payment confirmation', () => {
  it('sends Cash through the existing cash confirmation and stores the legacy cash method', () => {
    expect(getOnArrivalPaymentConfirmationRequest('cash', 'order-123')).toEqual({
      rpc: 'confirm_cod_payment',
      args: { p_order_id: 'order-123' },
      storedMethod: 'cash',
      label: 'Cash',
    });
  });

  it('sends Card (swipe/tap) through the same cash confirmation and stores the legacy cash method', () => {
    expect(getOnArrivalPaymentConfirmationRequest('card', 'order-123')).toEqual({
      rpc: 'confirm_cod_payment',
      args: { p_order_id: 'order-123' },
      storedMethod: 'cash',
      label: 'Card (swipe/tap)',
    });
  });
});