import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Branding */}
        <div>
          <h2 className="text-white text-xl font-bold mb-3">ManagerApp</h2>
          <p className="text-gray-400 text-sm">
            Secure Finance Manager to track your transactions, budgets, and detect anomalies in real-time.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/dashboard" className="hover:text-white">Dashboard</a></li>
            <li><a href="/transactions" className="hover:text-white">Transactions</a></li>
            <li><a href="/budgets" className="hover:text-white">Budgets</a></li>
            <li><a href="/add-budget" className="hover:text-white">Add Budget</a></li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div>
          <h3 className="text-white font-semibold mb-3">Contact Us</h3>
          <p>Email: <a href="mailto:support@managerapp.com" className="hover:text-white">support@managerapp.com</a></p>
          <p className="mt-2">Follow us:</p>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-white">🐦 Twitter</a>
            <a href="#" className="hover:text-white">📘 Facebook</a>
            <a href="#" className="hover:text-white">💼 LinkedIn</a>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-6 pt-4 text-center text-gray-500 text-sm">
        &copy; 2025 ManagerApp. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
