import { useState } from "react";

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const total = price * calculateNights();

  return (
    <div className="sticky top-20 bg-white p-6 shadow-md rounded-lg border">
      <h3 className="text-2xl font-semibold">${price}/night</h3>

      <div className="mt-4">
        <label className="block text-gray-600">Check-in</label>
        <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="border p-2 w-full rounded-md" />
      </div>

      <div className="mt-4">
        <label className="block text-gray-600">Check-out</label>
        <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="border p-2 w-full rounded-md" />
      </div>

      <div className="mt-4 text-gray-700">
        <p>Total payment: <strong>${total}</strong></p>
      </div>

      <button className="mt-5 w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700">
        Reserve now
      </button>
    </div>
  );
};

export default BookingSection;
