import "./PaymentSection.css";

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

    if (!/^[\w.\-]{2,}@[A-Za-z]{2,}$/.test(paymentState.upiId.trim())) {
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

export default function PaymentSection({ amount, paymentState, onChange }) {
  return (
    <div className="payment-card">
      <div className="payment-card-header">
        <div>
          <h3>Payment Module</h3>
          <p>Choose a payment method and complete your booking securely.</p>
        </div>
        <div className="payment-amount-pill">
          Pay Rs. {Number.isFinite(amount) ? amount.toFixed(2) : "0.00"}
        </div>
      </div>

      <div className="payment-method-grid">
        <label className={`payment-method-option ${paymentState.method === "upi" ? "active" : ""}`}>
          <input
            type="radio"
            name="paymentMethod"
            value="upi"
            checked={paymentState.method === "upi"}
            onChange={onChange}
          />
          <span>UPI</span>
        </label>

        <label className={`payment-method-option ${paymentState.method === "card" ? "active" : ""}`}>
          <input
            type="radio"
            name="paymentMethod"
            value="card"
            checked={paymentState.method === "card"}
            onChange={onChange}
          />
          <span>Card</span>
        </label>

        <label className={`payment-method-option ${paymentState.method === "wallet" ? "active" : ""}`}>
          <input
            type="radio"
            name="paymentMethod"
            value="wallet"
            checked={paymentState.method === "wallet"}
            onChange={onChange}
          />
          <span>Wallet</span>
        </label>
      </div>

      {paymentState.method === "upi" && (
        <div className="payment-fields">
          <input
            type="text"
            name="upiId"
            placeholder="example@upi"
            value={paymentState.upiId}
            onChange={onChange}
          />
        </div>
      )}

      {paymentState.method === "card" && (
        <div className="payment-fields">
          <div className="payment-field-grid two">
            <input
              type="text"
              name="cardName"
              placeholder="Card Holder Name"
              value={paymentState.cardName}
              onChange={onChange}
            />
            <input
              type="text"
              name="cardNumber"
              placeholder="1234123412341234"
              maxLength="16"
              value={paymentState.cardNumber}
              onChange={onChange}
            />
          </div>
          <div className="payment-field-grid two">
            <input
              type="text"
              name="expiry"
              placeholder="MM/YY"
              maxLength="5"
              value={paymentState.expiry}
              onChange={onChange}
            />
            <input
              type="password"
              name="cvv"
              placeholder="CVV"
              maxLength="3"
              value={paymentState.cvv}
              onChange={onChange}
            />
          </div>
        </div>
      )}

      {paymentState.method === "wallet" && (
        <div className="payment-fields">
          <input
            type="text"
            name="walletNumber"
            placeholder="Wallet mobile number"
            maxLength="10"
            value={paymentState.walletNumber}
            onChange={onChange}
          />
        </div>
      )}
    </div>
  );
}
