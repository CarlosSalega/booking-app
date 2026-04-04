export interface EmailData {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail(data: EmailData) {
  console.log(`[EMAIL] To: ${data.to} | Subject: ${data.subject}`);
  console.log(`[EMAIL] Body: ${data.html}`);
  return { success: true };
}

export async function sendBookingConfirmation(
  email: string,
  bookingDetails: {
    serviceName: string;
    date: string;
    time: string;
    tenantName: string;
  },
) {
  return sendEmail({
    to: email,
    subject: `Turno confirmado - ${bookingDetails.tenantName}`,
    html: `
      <h1>Tu turno fue confirmado</h1>
      <p><strong>Servicio:</strong> ${bookingDetails.serviceName}</p>
      <p><strong>Fecha:</strong> ${bookingDetails.date}</p>
      <p><strong>Hora:</strong> ${bookingDetails.time}</p>
      <p><strong>Profesional:</strong> ${bookingDetails.tenantName}</p>
    `,
  });
}
