import { useState } from "react";
import emailjs from "@emailjs/browser";

// ✅ Paste your Google Apps Script Web App URL below
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxCOSbcdRJ50y3MQkoCJjHEiXOb5B9s-SuELALiUnBPJdF_QMMYFX_tOdQX-5-3dQh8/exec";

const OrderForm = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [product, setProduct] = useState("Coconut");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const orderData = {
      name,
      phone,
      email,
      address,
      product,
      quantity,
    };

    try {
      // ✅ 1️⃣ Save to Google Sheet
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(orderData),
      });

      // ✅ 2️⃣ Send Email
      await emailjs.send(
        "service_inbpr48",
        "template_mt7etoo",
        orderData,
        "Py0scZ9PqAtEG6tZ_"
      );

      // ✅ 3️⃣ Open WhatsApp
      const message = `🌿 New Order from Shanbog Organic Farms

Name: ${name}
Phone: ${phone}
Email: ${email}
Address: ${address}
Product: ${product}
Quantity: ${quantity}
Payment: Cash on Delivery`;

      const whatsappUrl = `https://wa.me/919380486370?text=${encodeURIComponent(
        message
      )}`;

      window.open(whatsappUrl, "_blank");

      alert("Order placed successfully!");

      // ✅ 4️⃣ Clear Form
      setName("");
      setPhone("");
      setEmail("");
      setAddress("");
      setProduct("Coconut");
      setQuantity("");
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Check console.");
    }
  };

  return (
    <section className="py-16 bg-green-50">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-6">
          Place Your Order 🌴
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border rounded-lg"
          />

          <textarea
            placeholder="Full Address"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full p-3 border rounded-lg"
          ></textarea>

          <select
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="w-full p-3 border rounded-lg"
          >
            <option value="Coconut">Coconut</option>
            <option value="Arecanut">Arecanut</option>
          </select>

          <input
            type="number"
            placeholder="Quantity"
            required
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full p-3 border rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
          >
            Submit Order (Cash on Delivery)
          </button>
        </form>
      </div>
    </section>
  );
};

export default OrderForm;