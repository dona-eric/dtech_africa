import emailjs from '@emailjs/browser';

emailjs.init({
  publicKey: import.meta.env.VITE_PUBLIC_KEY,
});

export const sendEmail = async (userInfo, message, subject = 'Nouveau message depuis le site', recaptchaToken) => {
  try {
    const serviceId = import.meta.env.VITE_SERVICE_ID;
    const templateId = import.meta.env.VITE_TEMPLATE_ID;
    
    const templateParams = {
      from_name: userInfo.name,
      from_email: userInfo.email,
      to_email: import.meta.env.VITE_MAIL_TO,
      subject: subject || 'Nouveau message depuis le site',
      message: message,
      reply_to: userInfo.email,
      site_name: 'DTECH Africa',
      current_year: new Date().getFullYear(),
      'g-recaptcha-response': recaptchaToken
    };

    const response = await emailjs.send(
      serviceId,
      templateId,
      templateParams,
      import.meta.env.VITE_PUBLIC_KEY
    );
    
    return response;
  } catch (error) {
    console.error("Échec de l'envoi de l'email:", error);
    throw error;
  }
};
