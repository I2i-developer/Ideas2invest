import visibility from "@/config/siteFeatures.cjs";
export const homeFaqData = [
  {
    question: "What is Ideas2Invest?",
    answer:
      "Ideas2Invest is an AMFI-registered Mutual Fund & SIF Distributor providing mutual fund distribution, wealth management support, and financial planning guidance.",
  },
  {
    question: "Do you provide free consultations?",
    answer:
      "Yes, our initial consultation is completely free to help you understand your investment options.",
  },
  {
    question: "How can I start investing?",
    answer:
      "You can start by filling out the contact form, and our team will get back to you within 24 hours.",
  },
  {
    question: "Do you handle tax-saving investments?",
    answer: "Yes, we provide ELSS and other tax-saving investment solutions.",
  },
  {
    question: "What services do you offer?",
    answer:
      visibility.pmsCopy("We offer mutual fund investments, insurance solutions, portfolio management, and more tailored financial services.", "We offer mutual fund investments, insurance solutions, and more tailored financial services."),
  },
  {
    question: "Are you AMFI registered?",
    answer:
      "Yes, we are AMFI-registered Mutual Fund & SIF Distributor with ARN - 113588.",
  },
];
