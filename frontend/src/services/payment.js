export const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export const displayRazorpay = async (amount, bookingId, onSuccess, onFailure) => {
  const res = await loadRazorpay();
  
  if (!res) {
    alert('Razorpay SDK failed to load');
    return;
  }

  const options = {
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
    amount: amount * 100, // Amount in paise
    currency: 'INR',
    name: 'Evenuo',
    description: 'Event Space Booking',
    order_id: bookingId,
    handler: function (response) {
      onSuccess(response);
    },
    prefill: {
      name: '',
      email: '',
      contact: '',
    },
    theme: {
      color: '#6366f1',
    },
  };

  const paymentObject = new window.Razorpay(options);
  paymentObject.on('payment.failed', function (response) {
    onFailure(response);
  });
  paymentObject.open();
};
