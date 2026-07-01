export const logBookingEvent = (name: string, phone: string, service: string) => {
  const maskedName = name.charAt(0) + "***";
  const maskedPhone = phone.slice(0, 2) + "******" + phone.slice(-2);
  console.log(`[Telemetry] Booking initiated | Service: ${service} | User: ${maskedName} | Phone: ${maskedPhone}`);
};
