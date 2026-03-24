import React, { useState, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2, AlertCircle, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { SERVICES } from '../constants';
import { QuoteFormData, FormState } from '../types';

// PRODUCTION NOTE: Replace this with your actual API endpoint
const API_ENDPOINT = '/api/quote-request';

export default function QuoteForm() {
  const [formData, setFormData] = useState<QuoteFormData>({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    message: '',
    services: []
  });

  const [formState, setFormState] = useState<FormState>({
    isLoading: false,
    isSuccess: false,
    error: null
  });

  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Partial<Record<keyof QuoteFormData, string>>>({});
  const successRef = useRef<HTMLDivElement>(null);

  const validateForm = () => {
    const errors: Partial<Record<keyof QuoteFormData, string>> = {};
    
    if (!formData.companyName.trim()) errors.companyName = 'Company name is required';
    if (!formData.contactPerson.trim()) errors.contactPerson = 'Contact person is required';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errors.email = 'Business email is required';
    } else if (!emailRegex.test(formData.email)) {
      errors.email = 'Invalid email format';
    }

    // Basic phone validation: allows +, spaces, and digits, min 8 chars
    const phoneRegex = /^[\d\s+]{8,20}$/;
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      errors.phone = 'Invalid phone format (e.g. +966 50 000 0000)';
    }

    if (formData.services.length === 0) {
      errors.services = 'Please select at least one service category';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Scroll to first error
      const firstError = Object.keys(validationErrors)[0];
      const element = document.getElementsByName(firstError)[0];
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setFormState({ isLoading: true, isSuccess: false, error: null });

    try {
      // PRODUCTION INTEGRATION:
      // In a real environment, we would use the API_ENDPOINT.
      // Example: await fetch(API_ENDPOINT, { method: 'POST', body: JSON.stringify(formData) });
      console.log(`Submitting Quote Request to ${API_ENDPOINT}:`, formData);

      // Simulate API call
      await new Promise((resolve) => {
        setTimeout(() => {
          resolve(true);
        }, 1500);
      });
      
      setFormState({ isLoading: false, isSuccess: true, error: null });
      setFormData({
        companyName: '',
        contactPerson: '',
        email: '',
        phone: '',
        message: '',
        services: []
      });
      
      // Scroll to success message
      setTimeout(() => {
        successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);

    } catch {
      setFormState({ 
        isLoading: false, 
        isSuccess: false, 
        error: 'We encountered an error processing your request. Please try again or contact us directly at info@speedupservices.com' 
      });
    }
  };

  const toggleService = useCallback((service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
    
    if (validationErrors.services) {
      setValidationErrors(prev => ({ ...prev, services: undefined }));
    }
  }, [validationErrors.services]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const fieldName = name as keyof QuoteFormData;
    
    setFormData(prev => ({ ...prev, [fieldName]: value }));
    
    if (validationErrors[fieldName]) {
      setValidationErrors(prev => ({ ...prev, [fieldName]: undefined }));
    }
  }, [validationErrors]);

  const renderedServices = useMemo(() => SERVICES.map((service) => (
    <div key={service.id} className="border border-gray-100 rounded-2xl overflow-hidden bg-gray-50/50">
      <button
        type="button"
        onClick={() => setExpandedCategory(expandedCategory === service.id ? null : service.id)}
        className={`w-full flex items-center justify-between p-4 transition-colors ${
          formData.services.some(s => s.startsWith(service.title)) 
            ? 'bg-primary-green/5' 
            : 'hover:bg-gray-100'
        }`}
      >
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={formData.services.includes(service.title)}
            onChange={(e) => {
              e.stopPropagation();
              toggleService(service.title);
            }}
            className="w-5 h-5 rounded border-gray-300 text-primary-green focus:ring-primary-green"
          />
          <span className={`font-bold text-sm ${formData.services.includes(service.title) ? 'text-primary-green' : 'text-primary-charcoal'}`}>
            {service.title}
          </span>
        </div>
        {expandedCategory === service.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>

      <AnimatePresence>
        {expandedCategory === service.id && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-100 bg-white"
          >
            <div className="p-4 space-y-4">
              {service.subcategories.map((sub) => (
                <div key={sub.id} className="space-y-2">
                  <h5 className="text-[10px] uppercase tracking-widest font-bold text-gray-400">{sub.name}</h5>
                  <div className="flex flex-wrap gap-2">
                    {sub.items.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleService(`${service.title}: ${item}`)}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all border-2 ${
                          formData.services.includes(`${service.title}: ${item}`)
                            ? 'bg-primary-green border-primary-green text-white shadow-sm'
                            : 'bg-gray-50 border-transparent text-gray-500 hover:border-primary-green/20'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )), [formData.services, expandedCategory, toggleService]);

  if (formState.isSuccess) {
    return (
      <section id="quote" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-3xl mx-auto px-6" ref={successRef}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-primary-green/5 border-2 border-primary-green/20 p-12 rounded-[40px] text-center space-y-6"
          >
            <div className="w-20 h-20 bg-primary-green rounded-full flex items-center justify-center mx-auto shadow-lg shadow-primary-green/20">
              <CheckCircle2 size={40} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-primary-charcoal">Inquiry Submitted!</h2>
            <p className="text-gray-600 text-lg">
              Thank you for your interest in Speedup Services. Our team has received your request and will provide a customized quotation within 24 business hours.
            </p>
            <div className="pt-4">
              <button 
                onClick={() => setFormState(prev => ({ ...prev, isSuccess: false }))}
                className="px-8 py-4 bg-primary-charcoal text-white rounded-full font-bold hover:bg-primary-green transition-all duration-300 shadow-lg hover:shadow-primary-green/20"
              >
                Send Another Inquiry
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="quote" className="py-24 bg-gray-50 scroll-mt-20">
      <div className="section-container">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Info Column */}
            <div className="lg:col-span-4 space-y-10">
              <div className="space-y-6">
                <div className="inline-block px-4 py-1.5 bg-primary-green/10 text-primary-green rounded-full text-sm font-bold tracking-wider uppercase">
                  Request a Quotation
                </div>
                <h2 className="text-4xl font-bold text-primary-charcoal leading-tight">
                  Partner with <span className="text-primary-green">Speedup</span> Today
                </h2>
                <p className="text-gray-500 leading-relaxed">
                  Provide your business details and service requirements. Our experts will analyze your needs and deliver a comprehensive, cost-effective proposal.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { title: 'Fast Response', desc: 'Detailed quotes within 24 hours', icon: <Loader2 className="animate-spin-slow" /> },
                  { title: 'Custom Solutions', desc: 'Tailored to your specific industry', icon: <CheckCircle2 /> },
                  { title: 'Expert Support', desc: 'Dedicated account managers', icon: <Info /> }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <div className="w-10 h-10 bg-primary-green/10 rounded-xl flex items-center justify-center text-primary-green flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-primary-charcoal text-sm">{item.title}</h4>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-8">
              <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-gray-100 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="companyName" className="text-sm font-bold text-gray-700 ml-1">Company Name *</label>
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      required
                      value={formData.companyName}
                      onChange={handleInputChange}
                      className={`w-full px-6 py-4 bg-gray-50 border-2 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-green/10 transition-all ${
                        validationErrors.companyName ? 'border-red-500' : 'border-transparent focus:border-primary-green'
                      }`}
                      placeholder="e.g. Speedup Services KSA"
                    />
                    {validationErrors.companyName && <p className="text-red-500 text-xs ml-1 font-medium">{validationErrors.companyName}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contactPerson" className="text-sm font-bold text-gray-700 ml-1">Contact Person *</label>
                    <input
                      type="text"
                      id="contactPerson"
                      name="contactPerson"
                      required
                      value={formData.contactPerson}
                      onChange={handleInputChange}
                      className={`w-full px-6 py-4 bg-gray-50 border-2 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-green/10 transition-all ${
                        validationErrors.contactPerson ? 'border-red-500' : 'border-transparent focus:border-primary-green'
                      }`}
                      placeholder="e.g. Ahmed Al-Farsi"
                    />
                    {validationErrors.contactPerson && <p className="text-red-500 text-xs ml-1 font-medium">{validationErrors.contactPerson}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-bold text-gray-700 ml-1">Business Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-6 py-4 bg-gray-50 border-2 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-green/10 transition-all ${
                        validationErrors.email ? 'border-red-500' : 'border-transparent focus:border-primary-green'
                      }`}
                      placeholder="name@company.com"
                    />
                    {validationErrors.email && <p className="text-red-500 text-xs ml-1 font-medium">{validationErrors.email}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-bold text-gray-700 ml-1">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full px-6 py-4 bg-gray-50 border-2 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-green/10 transition-all ${
                        validationErrors.phone ? 'border-red-500' : 'border-transparent focus:border-primary-green'
                      }`}
                      placeholder="+966 5X XXX XXXX"
                    />
                    {validationErrors.phone && <p className="text-red-500 text-xs ml-1 font-medium">{validationErrors.phone}</p>}
                  </div>
                </div>

                {/* Service Selection */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-bold text-gray-700 ml-1">Select Services Required *</label>
                    <span className="text-xs text-gray-400">Choose categories to see details</span>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-3">
                    {renderedServices}
                  </div>
                  {validationErrors.services && <p className="text-red-500 text-xs ml-1 font-medium">{validationErrors.services}</p>}
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-bold text-gray-700 ml-1">Project Details / Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-primary-green rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-green/10 transition-all resize-none"
                    placeholder="Briefly describe your requirements or specific project goals..."
                  />
                </div>

                {formState.error && (
                  <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm">
                    <AlertCircle size={18} />
                    {formState.error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formState.isLoading}
                  className="w-full py-5 bg-primary-charcoal text-white rounded-2xl font-bold text-lg hover:bg-primary-green transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed group shadow-xl hover:shadow-primary-green/20"
                >
                  {formState.isLoading ? (
                    <>
                      <Loader2 className="animate-spin" size={24} />
                      Processing Request...
                    </>
                  ) : (
                    <>
                      Submit Quote Request
                    </>
                  )}
                </button>
                
                <p className="text-center text-[10px] text-gray-400 leading-relaxed">
                  By submitting this request, you acknowledge that Speedup Services will process your data in accordance with our <a href="#" className="underline hover:text-primary-green">Privacy Policy</a>. We respect your privacy and will never share your details with third parties.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
