import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { COMPANY_INFO } from "../constants";

export const Contact: React.FC<{ dict: any }> = ({ dict }) => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      console.log("Form Submitted:", formState);
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-20 sm:pt-24 pb-20 min-h-screen bg-white dark:bg-navy-950 transition-colors">
      <div className="bg-gray-50 dark:bg-navy-950 text-navy-950 dark:text-white py-10 sm:py-16 mb-8 sm:mb-16 relative overflow-hidden transition-colors">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-serif font-bold mb-4 sm:mb-6 text-gold-500">
            {dict.contact.title}
          </h1>
          <p className="text-base sm:text-xl text-gray-500 dark:text-gray-300 max-w-2xl mx-auto">
            {dict.contact.desc}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-16">
          {/* Info Section */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-navy-900 dark:text-white mb-6">
                {dict.contact.channels}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                {dict.contact.channelsDesc}
              </p>

              <div className="space-y-6">
                <div className="flex items-start p-6 bg-gray-50 dark:bg-navy-900 rounded-lg border-l-4 border-gold-500">
                  <Phone className="h-6 w-6 text-gold-600 mt-1 mr-4" />
                  <div>
                    <h3 className="font-bold text-navy-900 dark:text-white">
                      {dict.contact.phone}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {COMPANY_INFO.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start p-6 bg-gray-50 dark:bg-navy-900 rounded-lg border-l-4 border-gold-500">
                  <MapPin className="h-6 w-6 text-gold-600 mt-1 mr-4" />
                  <div>
                    <h3 className="font-bold text-navy-900 dark:text-white">
                      {dict.contact.address}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-xl p-5 sm:p-8 border border-gray-100 dark:border-navy-800 relative">
            {isSuccess ? (
              <div className="absolute inset-0 bg-white dark:bg-navy-900 rounded-2xl flex flex-col items-center justify-center p-8 text-center animate-in fade-in">
                <CheckCircle className="h-20 w-20 text-green-500 mb-6" />
                <h3 className="text-2xl font-serif font-bold text-navy-900 dark:text-white mb-2">
                  {dict.contact.successTitle}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  {dict.contact.successDesc}
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-2 bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-950 rounded-lg hover:bg-navy-800 dark:hover:bg-gold-400 transition-colors font-bold"
                >
                  {dict.contact.newMsg}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-2xl font-serif font-bold text-navy-900 dark:text-white mb-6">
                  {dict.contact.formTitle}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                      {dict.contact.name}
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-navy-700 dark:bg-navy-800 dark:text-white rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                      {dict.contact.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formState.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-navy-700 dark:bg-navy-800 dark:text-white rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                    {dict.contact.email}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-navy-700 dark:bg-navy-800 dark:text-white rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                    {dict.contact.subject}
                  </label>
                  <select
                    name="subject"
                    required
                    value={formState.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-navy-700 dark:bg-navy-800 dark:text-white rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all bg-white"
                  >
                    <option value="">{dict.contact.subjects.select}</option>
                    <option value="Compra">{dict.contact.subjects.buy}</option>
                    <option value="Venda">{dict.contact.subjects.sell}</option>
                    <option value="Duvida">
                      {dict.contact.subjects.doubt}
                    </option>
                    <option value="Parceria">
                      {dict.contact.subjects.partnership}
                    </option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                    {dict.contact.message}
                  </label>
                  <textarea
                    name="message"
                    required
                    value={formState.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-navy-700 dark:bg-navy-800 dark:text-white rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-gold-600 to-gold-500 text-white font-bold rounded-lg shadow-lg hover:shadow-gold-500/30 transition-all duration-300 flex items-center justify-center disabled:opacity-70 dark:text-navy-950"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">
                      {dict.contact.sending}
                    </span>
                  ) : (
                    <>
                      {dict.contact.send}{" "}
                      <Send className="ml-2 h-4 w-4 rtl:mr-2 rtl:ml-0" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
