/** Contact details used across the site (header, footer, contact page, CTAs). */
export const contact = {
  phoneDisplay: "+91 88663 75633",
  phoneHref: "tel:+918866375633",
  whatsappHref: "https://wa.me/918866375633",
  email: "nixafinpayments@gmail.com",
  emailHref: "mailto:nixafinpayments@gmail.com",
  hours: "Monday to Saturday, 9:00 to 21:00 IST",
  offices: [
    {
      city: "GIFT City, Gandhinagar",
      entity: "Nixafin Global Payments IFSC Private Limited",
      address:
        "Unit A-140, Shilp Incubation, GIFT SEZ, Gandhinagar, Gujarat 382050",
    },
    {
      city: "Vadodara",
      entity: "Nixasoft Fintech Private Limited",
      address:
        "Offices 19–21, Shree Siddheshwar Plaza, Waghodia Road, Vadodara, Gujarat 390025",
    },
  ],
} as const;
