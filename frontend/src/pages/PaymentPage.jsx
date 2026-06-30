import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import PaymentSection from "../components/PaymentSection";
import {
  initialPaymentState,
  validatePaymentDetails
} from "../components/paymentUtils";
import "./PaymentPage.css";

export default function PaymentPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const paymentDetails = state || null;

  const [paymentForm, setPaymentForm] = useState(initialPaymentState);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentForm((prev) => ({
      ...prev,
      method: name === "paymentMethod" ? value : prev.method,
      [name === "paymentMethod" ? "method" : name]:
        name === "cardNumber" || name === "walletNumber" || name === "cvv"
          ? value.replace(/\D/g, "")
          : name === "expiry"
            ? value
                .replace(/[^\d]/g, "")
                .slice(0, 4)
                .replace(/(\d{2})(\d{0,2})/, (_, mm, yy) => (yy ? `${mm}/${yy}` : mm))
            : value
    }));
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const paymentError = validatePaymentDetails(paymentForm, paymentDetails?.totalAmount);
    if (paymentError) {
      setError(paymentError);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("http://localhost:8081/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(paymentDetails.bookingData),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Booking failed");
      }

      const result = await response.json();
      setMessage(result.message || "Payment successful and booking confirmed");
      setPaymentForm(initialPaymentState);

      setTimeout(() => {
        navigate("/my-bookings");
      }, 1500);
    } catch (err) {
      console.error(err);
      setError(err.message || "Booking failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!paymentDetails?.bookingData) {
    return (
      <div className="payment-page">
        <div className="payment-empty-card">
          <h2>No booking selected</h2>
          <p>Please choose a station and enter booking details before payment.</p>
          <Link to="/search-stations" className="payment-link-btn">
            Search Stations
          </Link>
        </div>
      </div>
    );
  }

  const { bookingData, station, totalAmount } = paymentDetails;

  return (
    <div className="payment-page">
      <div className="payment-container">
        <div className="payment-summary-card">
          <h2>Booking Summary</h2>
          <p><strong>Station:</strong> {station?.stationName}</p>
          <p><strong>Address:</strong> {station?.address}, {station?.city}, {station?.state}</p>
          <p><strong>Date:</strong> {bookingData.bookingDate}</p>
          <p><strong>Time:</strong> {bookingData.startTime} - {bookingData.endTime}</p>
          <p><strong>Vehicle:</strong> {bookingData.vehicleNumber}</p>
          <p><strong>Charger:</strong> {bookingData.chargerType}</p>
          <div className="payment-total">
            <span>Total Amount</span>
            <strong>Rs. {Number(totalAmount).toFixed(2)}</strong>
          </div>
        </div>

        <div className="payment-form-card">
          <h2>Complete Payment</h2>

          {message && <p className="success-msg">{message}</p>}
          {error && <p className="error-msg">{error}</p>}

          <form onSubmit={handlePaymentSubmit} className="payment-submit-form">
            <PaymentSection
              amount={totalAmount}
              paymentState={paymentForm}
              onChange={handlePaymentChange}
            />

            <button type="submit" className="payment-submit-btn" disabled={isSubmitting}>
              {isSubmitting ? "Confirming..." : "Pay & Confirm Booking"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
