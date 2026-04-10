// import { useState, useEffect } from "react";
// import toast from "react-hot-toast";
// import Loader from "../components/Loader";

// export default function Checkout() {

//     const [cartItems, setCartItems] = useState([]);
//     const [cartTotal, setCartTotal] = useState(0);

//     useEffect(() => {
//         const storedCart = localStorage.getItem("cartItems");

//         if (storedCart) {
//             const parsedCart = JSON.parse(storedCart);
//             setCartItems(parsedCart);

//             const total = parsedCart.reduce(
//                 (sum, item) => sum + item.price * item.quantity,
//                 0
//             );
//             setCartTotal(total);
//         }
//     }, []);


//     const [loading, setLoading] = useState(false);

//     const placeOrder = () => {
//         setLoading(true);

//         setTimeout(() => {
//             setLoading(false);
//             toast.success("Order placed successfully");
//         }, 1500);

//         if (paymentMethod === "COD") {
//             toast.success("Cash on Delivery Selected");
//         } else {
//             toast.success("Redirecting to Razorpay (UI only)");
//         }
//     };

//     const [paymentMethod, setPaymentMethod] = useState("COD");
//     const [selectedAddress, setSelectedAddress] = useState(0);

//     // TEMP ADDRESSES
//     const [addresses, setAddresses] = useState([
//         {
//             id: 1,
//             name: "Home",
//             street: "123 Ring Road",
//             city: "Ahmedabad",
//             state: "Gujarat",
//             zip: "380015",
//             country: "India",
//         },
//         {
//             id: 2,
//             name: "Office",
//             street: "SG Highway",
//             city: "Ahmedabad",
//             state: "Gujarat",
//             zip: "380054",
//             country: "India",
//         },
//     ]);

//     const [showForm, setShowForm] = useState(false);
//     const [editAddress, setEditAddress] = useState(null);

//     const openAddForm = () => {
//         setEditAddress(null);
//         setShowForm(true);
//     };


//     const coupons = [
//         { code: "HARVON10", discount: 10 }, // 10%
//         { code: "WELCOME20", discount: 20 }, // 20%
//     ];

//     const [couponCode, setCouponCode] = useState("");
//     const [appliedCoupon, setAppliedCoupon] = useState(null);
//     const [discountAmount, setDiscountAmount] = useState(0);
//     const [error, setError] = useState("");

//     const applyCoupon = () => {
//         const coupon = coupons.find(
//             (c) => c.code === couponCode.toUpperCase()
//         );

//         if (!coupon) {
//             setError("Invalid coupon code");
//             setAppliedCoupon(null);
//             setDiscountAmount(0);
//             return;
//         }

//         const discount = Math.round(
//             (cartTotal * coupon.discount) / 100
//         );

//         setAppliedCoupon(coupon);
//         setDiscountAmount(discount);
//         setError("");


//     };

//     const removeCoupon = () => {
//         setAppliedCoupon(null);
//         setCouponCode("");
//         setDiscountAmount(0);

//     };




//     return (
//         <section className="py-10">
//             <div className="max-w-7xl mx-auto px-6"  >

//                 <h1 className="text-3xl font-heading font-bold mb-10 text-primary" data-aos="fade-up">
//                     Checkout
//                 </h1>

//                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

//                     {/* LEFT SIDE */}
//                     <div className="lg:col-span-2 space-y-10" data-aos="fade-up">

//                         {/* ADDRESS SELECTION */}
//                         <div className="bg-white p-6 rounded shadow border border-primary/30">
//                             <h3 className="font-heading font-semibold text-xl mb-4 text-primary">
//                                 Delivery Address
//                             </h3>

//                             <div className="space-y-4">
//                                 {addresses.map((addr, index) => (
//                                     <label
//                                         key={index}
//                                         className={`block border rounded p-4 cursor-pointer ${selectedAddress === index
//                                             ? "border-primary bg-blue-50"
//                                             : ""
//                                             }`}
//                                     >
//                                         <input
//                                             type="radio"
//                                             name="address"
//                                             checked={selectedAddress === index}
//                                             onChange={() => setSelectedAddress(index)}
//                                             className="mr-3"
//                                         />
//                                         <span className="font-semibold">{addr.name}</span>
//                                         <p className="text-sm text-gray-600">
//                                             {addr.street}, {addr.city},<br /> {addr.state} -{" "}
//                                             {addr.zip},<br /> {addr.country}
//                                         </p>
//                                     </label>
//                                 ))}
//                             </div>

//                             <button className="mt-4 text-primary font-semibold" onClick={openAddForm}>
//                                 + Add New Address
//                             </button>

                        

//                             {/* MODAL */}
//                             {showForm && (
//                                 <AddressForm
//                                     onClose={() => setShowForm(false)}
//                                 />
//                             )}
//                         </div>

//                         {/* PAYMENT METHOD */}
//                         <div className="bg-white p-6 rounded shadow">
//                             <h3 className="font-heading font-semibold text-xl mb-4">
//                                 Payment Method
//                             </h3>

//                             <div className="space-y-4">
//                                 <label className="flex items-center gap-3 cursor-pointer">
//                                     <input
//                                         type="radio"
//                                         checked={paymentMethod === "COD"}
//                                         onChange={() => setPaymentMethod("COD")}
//                                     />
//                                     Cash on Delivery
//                                 </label>

//                                 <label className="flex items-center gap-3 cursor-pointer">
//                                     <input
//                                         type="radio"
//                                         checked={paymentMethod === "RAZORPAY"}
//                                         onChange={() => setPaymentMethod("RAZORPAY")}
//                                     />
//                                     Razorpay (UPI / Card / Netbanking)
//                                 </label>
//                             </div>
//                         </div>
//                     </div>

//                     {/* ORDER SUMMARY */}
//                     <div className="bg-white p-6 rounded shadow h-fit border border-primary/30" data-aos="fade-up">
//                         <h3 className="font-heading font-semibold text-xl mb-6 text-primary">
//                             Order Summary
//                         </h3>

//                         <div className="space-y-4">
//                             {cartItems.map((item) => (
//                                 <div key={item.id} className="flex justify-between text-sm">
//                                     <span>
//                                         {item.name} × {item.quantity}
//                                     </span>
//                                     <span>₹{item.price * item.quantity}</span>
//                                 </div>
//                             ))}
//                         </div>

//                         <hr className="my-4" />

//                         <div className="flex justify-between mb-2">
//                             <span>Subtotal</span>
//                             <span>₹{cartTotal}</span>
//                         </div>

//                         {/* COUPON INPUT */}
//                         {!appliedCoupon && (
//                             <div className="mt-4">
//                                 <label className="text-sm font-semibold text-primary">
//                                     Apply Coupon
//                                 </label>

//                                 <div className="flex mt-2 gap-2">
//                                     <input
//                                         type="text"
//                                         value={couponCode}
//                                         onChange={(e) => setCouponCode(e.target.value)}
//                                         placeholder="Enter coupon code"
//                                         className="flex-1 border rounded px-3 py-2"
//                                     />
//                                     <button
//                                         onClick={applyCoupon}
//                                         className="bg-primary text-white px-4 rounded hover:bg-secondary transition"
//                                     >
//                                         Apply
//                                     </button>
//                                 </div>

//                                 {error && (
//                                     <p className="text-red-600 text-sm mt-2">
//                                         {error}
//                                     </p>
//                                 )}
//                             </div>
//                         )}

//                         {/* APPLIED COUPON */}
//                         {appliedCoupon && (
//                             <div className="mt-4 bg-green-50 border border-green-300 p-3 rounded">
//                                 <div className="flex justify-between items-center text-sm">
//                                     <span className="text-green-700 font-semibold">
//                                         Coupon Applied: {appliedCoupon.code}
//                                     </span>
//                                     <button
//                                         onClick={removeCoupon}
//                                         className="text-red-600 text-xs font-semibold"
//                                     >
//                                         Remove
//                                     </button>
//                                 </div>
//                             </div>
//                         )}

//                         {/* DISCOUNT */}
//                         {discountAmount > 0 && (
//                             <div className="flex justify-between mt-4 text-green-700">
//                                 <span>Discount</span>
//                                 <span>-₹{discountAmount}</span>
//                             </div>
//                         )}

//                         <div className="flex justify-between mb-2">
//                             <span>Shipping</span>
//                             <span className="text-green-600">Free</span>
//                         </div>

//                         {/* TOTAL */}
//                         <div className="flex justify-between font-bold text-lg mb-6">
//                             <span>Total</span>
//                             <span>₹{cartTotal - discountAmount}</span>
//                         </div>


//                         <button
//                             onClick={placeOrder}
//                             disabled={loading}
//                             className="w-full mt-6 bg-primary text-white py-3 rounded hover:bg-secondary transition"
//                         >
//                             {loading ? <Loader /> : "Place Order"}
//                         </button>

//                     </div>

//                 </div>
//             </div>
//         </section>
//     );
// }


// function AddressForm({ onClose, onSave, address }) {
//     const [form, setForm] = useState(
//         address || {
//             name: "",
//             street: "",
//             city: "",
//             state: "",
//             zip: "",
//             country: "",
//         }
//     );

//     const handleChange = (e) => {
//         setForm({ ...form, [e.target.name]: e.target.value });
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         onSave({ ...form, id: address?.id });
//     };

//     return (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
//             <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-lg">

//                 <h3 className="text-xl font-heading font-bold mb-6 text-primary">
//                     {address ? "Edit Address" : "Add New Address"}
//                 </h3>

//                 <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
//                     <input name="name" placeholder="Address Name" value={form.name} onChange={handleChange} className="border rounded px-3 py-2" required />
//                     <input name="street" placeholder="Street" value={form.street} onChange={handleChange} className="border rounded px-3 py-2 md:col-span-2" required />
//                     <input name="city" placeholder="City" value={form.city} onChange={handleChange} className="border rounded px-3 py-2" required />
//                     <input name="state" placeholder="State" value={form.state} onChange={handleChange} className="border rounded px-3 py-2" required />
//                     <input name="zip" placeholder="ZIP Code" value={form.zip} onChange={handleChange} className="border rounded px-3 py-2" required />
//                     <input name="country" placeholder="Country" value={form.country} onChange={handleChange} className="border rounded px-3 py-2" required />

//                     <div className="md:col-span-2 flex justify-end gap-3 mt-4">
//                         <button type="button" onClick={onClose} className="px-4 py-2 border rounded">
//                             Cancel
//                         </button>
//                         <button type="submit" className="px-6 py-2 bg-primary text-white rounded">
//                             Save Address
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// }

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import Loader from "../components/Loader";

export default function Checkout() {

    const [cartItems, setCartItems] = useState([]);
    const [cartTotal, setCartTotal] = useState(0);

    const [phone, setPhone] = useState("");
    const [showPhonePopup, setShowPhonePopup] = useState(true);

    const [loading, setLoading] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("COD");
    const [selectedAddress, setSelectedAddress] = useState(0);

    useEffect(() => {
        const storedCart = localStorage.getItem("cartItems");

        if (storedCart) {
            const parsedCart = JSON.parse(storedCart);
            setCartItems(parsedCart);

            const total = parsedCart.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            );
            setCartTotal(total);
        }
    }, []);

    // ADDRESS
    const [addresses] = useState([
        {
            id: 1,
            name: "Home",
            street: "123 Ring Road",
            city: "Ahmedabad",
            state: "Gujarat",
            zip: "380015",
        },
        {
            id: 2,
            name: "Office",
            street: "SG Highway",
            city: "Ahmedabad",
            state: "Gujarat",
            zip: "380054",
        },
    ]);

    // COUPON
    const coupons = [
        { code: "HARVON10", discount: 10 },
        { code: "WELCOME20", discount: 20 },
    ];

    const [couponCode, setCouponCode] = useState("");
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [discountAmount, setDiscountAmount] = useState(0);

    const applyCoupon = () => {
        const coupon = coupons.find(
            (c) => c.code === couponCode.toUpperCase()
        );

        if (!coupon) {
            toast.error("Invalid coupon");
            return;
        }

        const discount = Math.round((cartTotal * coupon.discount) / 100);
        setAppliedCoupon(coupon);
        setDiscountAmount(discount);
        toast.success(`Coupon applied! You saved ₹${discount}`);
    };

    const removeCoupon = () => {
        setAppliedCoupon(null);
        setDiscountAmount(0);
        setCouponCode("");
        toast.success("Coupon removed");
    };

    // ✅ PLACE ORDER — WhatsApp CUSTOMER ના NUMBER પર OPEN થશે
    const placeOrder = () => {

        if (!phone || phone.length < 10) {
            toast.error("Enter valid phone number");
            return;
        }

        if (cartItems.length === 0) {
            toast.error("Cart is empty");
            return;
        }

        setLoading(true);

        const selectedAddr = addresses[selectedAddress];
        const finalTotal = cartTotal - discountAmount;

        const itemLines = cartItems
            .map((item, index) =>
                `${index + 1}. ${item.name}\n   Qty: ${item.quantity} × ₹${item.price} = ₹${item.price * item.quantity}`
            )
            .join("\n");

        const couponLine = appliedCoupon
            ? `\n🎟 Coupon: ${appliedCoupon.code} (${appliedCoupon.discount}% off) = -₹${discountAmount}`
            : "";

        const message =
`*New Order Request*
━━━━━━━━━━━━━━━
*Products:*
${itemLines}
━━━━━━━━━━━━━━━
Subtotal: ₹${cartTotal}${couponLine}
*Total Payable: ₹${finalTotal}*
━━━━━━━━━━━━━━━
*Delivery Address:*
${selectedAddr.name}: ${selectedAddr.street}
${selectedAddr.city}, ${selectedAddr.state} - ${selectedAddr.zip}
━━━━━━━━━━━━━━━
Phone: ${phone}
Payment: ${paymentMethod}`;

        const encodedMessage = encodeURIComponent(message);

        // ✅ CUSTOMER ના NUMBER પર OPEN — +91 auto add થાય
        const businessNumber = "919726912218";
const url = `https://wa.me/${businessNumber}?text=${encodedMessage}`;

        setTimeout(() => {
            setLoading(false);
            window.location.href = url;
            toast.success("Opening WhatsApp...");
        }, 800);
    };

    return (
        <section className="py-10">

            {/* PHONE POPUP */}
            {showPhonePopup && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg w-[90%] max-w-md">
                        <h2 className="text-xl font-bold mb-4 text-primary">
                            Enter Your Phone Number
                        </h2>
                        <p className="text-sm text-gray-500 mb-3">
                            Order confirmation will be sent to this number on WhatsApp
                        </p>

                        <input
                            type="tel"
                            placeholder="Enter 10-digit mobile number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                            maxLength={10}
                            className="w-full border px-3 py-2 rounded mb-4 text-lg tracking-widest"
                        />

                        <button
                            onClick={() => {
                                if (!phone || phone.length < 10) {
                                    toast.error("Enter valid 10-digit phone number");
                                    return;
                                }
                                setShowPhonePopup(false);
                            }}
                            className="w-full bg-primary text-white py-2 rounded font-semibold"
                        >
                            Continue →
                        </button>
                    </div>
                </div>
            )}

            <div className="max-w-7xl mx-auto px-6">

                <h1 className="text-3xl font-bold mb-10 text-primary">
                    Checkout
                </h1>

                <div className="grid lg:grid-cols-3 gap-10">

                    {/* LEFT */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* ADDRESS */}
                        <div className="bg-white p-6 rounded shadow">
                            <h3 className="font-semibold mb-4">Delivery Address</h3>

                            {addresses.map((addr, index) => (
                                <label key={index} className="block border p-3 rounded mb-3 cursor-pointer">
                                    <input
                                        type="radio"
                                        checked={selectedAddress === index}
                                        onChange={() => setSelectedAddress(index)}
                                        className="mr-2"
                                    />
                                    <strong>{addr.name}</strong>
                                    <p className="text-sm text-gray-600">
                                        {addr.street}, {addr.city}, {addr.state} - {addr.zip}
                                    </p>
                                </label>
                            ))}
                        </div>

                        {/* PAYMENT */}
                        <div className="bg-white p-6 rounded shadow">
                            <h3 className="font-semibold mb-4">Payment Method</h3>

                            <label className="block">
                                <input
                                    type="radio"
                                    checked={paymentMethod === "COD"}
                                    onChange={() => setPaymentMethod("COD")}
                                    className="mr-2"
                                /> Cash on Delivery (COD)
                            </label>

                            <label className="block mt-2">
                                <input
                                    type="radio"
                                    checked={paymentMethod === "RAZORPAY"}
                                    onChange={() => setPaymentMethod("RAZORPAY")}
                                    className="mr-2"
                                /> Razorpay (Online)
                            </label>
                        </div>

                        {/* COUPON */}
                        <div className="bg-white p-6 rounded shadow">
                            <h3 className="font-semibold mb-4">Apply Coupon</h3>

                            {appliedCoupon ? (
                                <div className="flex items-center justify-between bg-green-50 border border-green-200 px-4 py-3 rounded">
                                    <div>
                                        <span className="font-semibold text-green-700">{appliedCoupon.code}</span>
                                        <span className="text-sm text-green-600 ml-2">
                                            {appliedCoupon.discount}% off — You save ₹{discountAmount}
                                        </span>
                                    </div>
                                    <button onClick={removeCoupon} className="text-sm text-red-500 hover:underline">
                                        Remove
                                    </button>
                                </div>
                            ) : (
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Enter coupon code"
                                        value={couponCode}
                                        onChange={(e) => setCouponCode(e.target.value)}
                                        className="flex-1 border px-3 py-2 rounded uppercase"
                                    />
                                    <button onClick={applyCoupon} className="bg-primary text-white px-4 py-2 rounded">
                                        Apply
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT — Order Summary */}
                    <div className="bg-white p-6 rounded shadow h-fit">
                        <h3 className="font-semibold mb-4">Order Summary</h3>

                        {cartItems.length === 0 ? (
                            <p className="text-sm text-gray-400">Your cart is empty.</p>
                        ) : (
                            cartItems.map((item) => (
                                <div key={item.id} className="flex justify-between text-sm mb-2">
                                    <span>
                                        {item.name}
                                        <span className="text-gray-400 ml-1">× {item.quantity}</span>
                                    </span>
                                    <span>₹{item.price * item.quantity}</span>
                                </div>
                            ))
                        )}

                        <hr className="my-4" />

                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Subtotal</span>
                            <span>₹{cartTotal}</span>
                        </div>

                        {appliedCoupon && (
                            <div className="flex justify-between text-sm text-green-600 mt-1">
                                <span>Coupon ({appliedCoupon.code})</span>
                                <span>−₹{discountAmount}</span>
                            </div>
                        )}

                        <div className="flex justify-between font-semibold text-base mt-3">
                            <span>Total</span>
                            <span>₹{cartTotal - discountAmount}</span>
                        </div>

                        {/* Show which number WhatsApp will open on */}
                        {phone && (
                            <p className="text-xs text-gray-400 mt-3 text-center">
                                WhatsApp will open on: <strong>+91 {phone}</strong>
                            </p>
                        )}

                        <button
                            onClick={placeOrder}
                            className="w-full mt-4 bg-primary text-white py-3 rounded font-semibold"
                        >
                            {loading ? <Loader /> : "Place Order via WhatsApp"}
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}