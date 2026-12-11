export type OnArrivalPaymentChoice = 'cash' | 'card';

export interface OnArrivalPaymentConfirmationRequest {
  rpc: 'confirm_cod_payment';
  args: { p_order_id: string };
  storedMethod: 'cash';
  label: string;
}

export function getOnArrivalPaymentConfirmationRequest(
  choice: OnArrivalPaymentChoice,
  orderId: string,
): OnArrivalPaymentConfirmationRequest {
  return {
    rpc: 'confirm_cod_payment',
    args: { p_order_id: orderId },
    storedMethod: 'cash',
    label: choice === 'card' ? 'Card (swipe/tap)' : 'Cash',
  };
}