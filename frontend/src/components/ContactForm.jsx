"use client";
import React, { useState } from "react";

const ContactForm = () => {
    const [status, setStatus] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");
        const formData = new FormData(e.target);
        formData.append("access_key", "a90ad6f2-a2e3-4dec-a919-676511826c54");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });
            const data = await response.json();
            if (data.success) {
                setStatus("success");
                alert("Message sent successfully!");
                e.target.reset();
            } else {
                setStatus("error");
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            setStatus("error");
            alert("Something went wrong. Please try again.");
        }
    };

    return (
        <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-lightDimText dark:text-dimWhite mb-1">First Name</label>
                    <input id="firstName" name="firstName" type="text" required className="w-full px-4 py-3 bg-gray-50 dark:bg-transparent border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all text-lightText dark:text-white" placeholder="John" />
                </div>
                <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-lightDimText dark:text-dimWhite mb-1">Last Name</label>
                    <input id="lastName" name="lastName" type="text" required className="w-full px-4 py-3 bg-gray-50 dark:bg-transparent border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all text-lightText dark:text-white" placeholder="Doe" />
                </div>
            </div>
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-lightDimText dark:text-dimWhite mb-1">Email Address</label>
                <input id="email" name="email" type="email" required className="w-full px-4 py-3 bg-gray-50 dark:bg-transparent border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all text-lightText dark:text-white" placeholder="john@example.com" />
            </div>
            <div>
                <label htmlFor="message" className="block text-sm font-medium text-lightDimText dark:text-dimWhite mb-1">Message</label>
                <textarea id="message" name="message" required rows="4" className="w-full px-4 py-3 bg-gray-50 dark:bg-transparent border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all text-lightText dark:text-white resize-none" placeholder="How can we help your business?"></textarea>
            </div>
            <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50"
            >
                {status === "sending" ? "Sending Message..." : "Send Message"}
            </button>
        </form>
    );
};

export default ContactForm;