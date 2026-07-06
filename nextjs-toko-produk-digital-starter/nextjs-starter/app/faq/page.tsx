import Navbar from "@/components/Navbar";
import { getFAQs } from "@/lib/googleSheets";

export const revalidate = 60;

export default async function FAQPage() {
  const faqs = await getFAQs();

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 max-w-3xl mx-auto px-margin-mobile md:px-0">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary text-center mb-12">
          FAQ Lengkap
        </h1>
        <div className="space-y-4">
          {faqs.length === 0 ? (
            <p className="text-center text-on-surface-variant font-body-md">Tidak ada FAQ yang tersedia saat ini.</p>
          ) : (
            faqs.map((faq) => (
              <div key={faq.id} className="p-6 border border-outline-variant/30 rounded-xl bg-white">
                <h3 className="font-body-lg font-bold text-primary mb-3">{faq.question}</h3>
                <p className="text-on-surface-variant font-body-md leading-relaxed whitespace-pre-line">
                  {faq.answer}
                </p>
              </div>
            ))
          )}
        </div>
      </main>
    </>
  );
}
