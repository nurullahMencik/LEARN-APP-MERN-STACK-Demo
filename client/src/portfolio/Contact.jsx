import React, { useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { FaEnvelope, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    recaptchaToken: null, // Changed from 'rerecaptcha' to 'recaptchaToken' for clarity and to store the actual token
  });

  const [formErrors, setFormErrors] = useState({}); // New state to manage validation errors
  const [isSubmitting, setIsSubmitting] = useState(false); // New state to prevent multiple submissions

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear the error for the field being typed into
    if (formErrors[e.target.name]) {
      setFormErrors({ ...formErrors, [e.target.name]: null });
    }
  };

  const handleRecaptchaChange = (token) => {
    setFormData({ ...formData, recaptchaToken: token });
    // Clear ReCAPTCHA error if a token is received
    if (formErrors.recaptchaToken) {
      setFormErrors({ ...formErrors, recaptchaToken: null });
    }
  };

  const validateForm = () => {
    let errors = {};
    if (!formData.name.trim()) {
      errors.name = 'Adınız boş bırakılamaz.';
    }
    if (!formData.email.trim()) {
      errors.email = 'E-posta adresiniz boş bırakılamaz.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Geçerli bir e-posta adresi giriniz.';
    }
    if (!formData.message.trim()) {
      errors.message = 'Mesajınız boş bırakılamaz.';
    }
    if (!formData.recaptchaToken) {
      errors.recaptchaToken = 'Lütfen robot olmadığınızı doğrulayın.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0; // Returns true if no errors
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return; // Prevent double submission

    const isValid = validateForm();
    if (!isValid) {
      alert('Lütfen tüm gerekli alanları doldurun ve robot olmadığınızı doğrulayın.');
      return;
    }

    setIsSubmitting(true); // Set submitting state to true

    const formspreeUrl = 'https://formspree.io/f/xgvzavna'; 

    try {
      const response = await fetch(formspreeUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        // Send the recaptchaToken along with other form data
        body: JSON.stringify({ ...formData, _captcha: formData.recaptchaToken ? 'true' : 'false' }) 
      });

      if (response.ok) {
        setFormData({ name: '', email: '', message: '', recaptchaToken: null }); 
        alert('Mesajınız başarıyla gönderildi! Teşekkür ederiz, en kısa sürede geri döneceğim.');
      } else {
        const data = await response.json();
        alert(`Mesaj gönderilirken bir sorun oluştu: ${data.error || 'Bilinmeyen Hata'}. Lütfen tekrar deneyin.`);
      }
    } catch (error) {
      console.error('Mesaj gönderme sırasında bir ağ hatası oluştu:', error);
      alert('Mesajınız gönderilemedi. Lütfen internet bağlantınızı kontrol edin veya daha sonra tekrar deneyin.');
    } finally {
      setIsSubmitting(false); // Reset submitting state
    }
  };

  return (
    <section id="contact" className="py-24 px-4 bg-gray-950 text-gray-300 animate-fadeIn">
      <div className="container mx-auto text-center max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-bold text-indigo-400 mb-12">İletişime Geçin</h2>
        
        <p className="text-lg md:text-xl mb-10 leading-relaxed">
          Proje fikirleriniz mi var? Ya da sadece merhaba mı demek istiyorsunuz? Benimle iletişime geçmekten çekinmeyin!
        </p>

        <div className="bg-gray-900 p-8 md:p-12 rounded-xl shadow-2xl border border-gray-800 animate-bounceIn">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
            <div>
              <label htmlFor="name" className="block text-left text-gray-200 text-lg font-semibold mb-2">Adınız</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full p-4 rounded-lg bg-gray-700 border ${formErrors.name ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:border-indigo-500 text-white placeholder-gray-400 text-lg`}
                placeholder="Adınız Soyadınız"
                required
              />
              {formErrors.name && <p className="text-red-500 text-sm mt-1 text-left">{formErrors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block text-left text-gray-200 text-lg font-semibold mb-2">E-posta</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full p-4 rounded-lg bg-gray-700 border ${formErrors.email ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:border-indigo-500 text-white placeholder-gray-400 text-lg`}
                placeholder="eposta@example.com"
                required
              />
              {formErrors.email && <p className="text-red-500 text-sm mt-1 text-left">{formErrors.email}</p>}
            </div>
            <div>
              <label htmlFor="message" className="block text-left text-gray-200 text-lg font-semibold mb-2">Mesajınız</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                className={`w-full p-4 rounded-lg bg-gray-700 border ${formErrors.message ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:border-indigo-500 text-white placeholder-gray-400 text-lg resize-y`}
                placeholder="Mesajınızı buraya yazın..."
                required
              ></textarea>
              {formErrors.message && <p className="text-red-500 text-sm mt-1 text-left">{formErrors.message}</p>}
            </div>
            <div className="relative"> {/* Added a div for positioning the recaptcha error */}
              <ReCAPTCHA
                sitekey="6LfUsY8rAAAAAALBuOqK18L6TEHw5EAz4SjZad4X"
                onChange={handleRecaptchaChange}
              />
              {formErrors.recaptchaToken && <p className="text-red-500 text-sm mt-1 absolute left-0">{formErrors.recaptchaToken}</p>}
            </div>
            <button
              type="submit"
              className="bg-gradient-to-r from-indigo-600 to-purple-700 hover:from-indigo-700 hover:to-purple-800 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 shadow-lg text-xl transform hover:-translate-y-1 mt-1"
              onClick={isSubmitting} // Disable button while submitting
            >
              {isSubmitting ? 'Gönderiliyor...' : 'Mesajı Gönder'}
            </button>
          </form>
        </div>
       
      </div>
    </section>
  );
};

export default Contact;