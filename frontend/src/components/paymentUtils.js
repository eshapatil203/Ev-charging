export const initialPaymentState = {
  method: "upi",
  upiId: "",
  cardName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
  walletNumber: ""
};

export function validatePaymentDetails(paymentState, amount) {
  if (!Number.isFinite(amount) || amount <= 0) {
    return "Please select a valid booking time to calculate the payment amount.";
  }

  if (paymentState.method === "upi") {
    if (!paymentState.upiId.trim()) {
      return "Please enter your UPI ID.";
    }

    if (!/^[\w.-]{2,}@[A-Za-z]{2,}$/.test(paymentState.upiId.trim())) {
      return "Please enter a valid UPI ID.";
    }
  }

  if (paymentState.method === "card") {
    const digitsOnly = paymentState.cardNumber.replace(/\s+/g, "");

    if (!paymentState.cardName.trim()) {
      return "Please enter the card holder name.";
    }

    if (!/^\d{16}$/.test(digitsOnly)) {
      return "Please enter a valid 16-digit card number.";
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(paymentState.expiry.trim())) {
      return "Please enter card expiry in MM/YY format.";
    }

    if (!/^\d{3}$/.test(paymentState.cvv.trim())) {
      return "Please enter a valid 3-digit CVV.";
    }
  }

  if (paymentState.method === "wallet") {
    if (!/^\d{10}$/.test(paymentState.walletNumber.trim())) {
      return "Please enter a valid 10-digit wallet mobile number.";
    }
  }

  return "";
}
