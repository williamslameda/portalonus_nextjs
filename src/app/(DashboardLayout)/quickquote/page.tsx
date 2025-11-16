// app/quickquote/page.tsx
import CardBox from '@/app/components/shared/CardBox'; // Ajusta path si es necesario
import Image from 'next/image';
import QuickQuoteForm from '../../components/QuickQuoteForm';

export default function QuickQuote() {
  const backgroundUrl = '/hero-bg.jpg'; 

  return (
    <CardBox>
      <h5 className="card-title">Quick Quote</h5>
      <div className="relative mb-4">
        <div className="absolute inset-0">
          <Image
            src={backgroundUrl}
            alt="Shipping containers"
            fill
            style={{ objectFit: 'cover' }}
            quality={100}
          />
          <div className="absolute inset-0 bg-black/30" /> {/* Overlay */}
        </div>
        <div className="relative z-10 p-4 text-white">
          <h3 className="text-2xl font-bold mb-2">Do you want to receive our business presentation?</h3>
          <p className="mb-4">
            Let our team of experts help you find the best solution
          </p>
          <a href="https://onusinsurance.com/contact/" target="_blank" className="bg-blue-600 text-white px-4 py-2 rounded">Contact Us</a>
        </div>
      </div>
      <QuickQuoteForm /> {/* El form dentro del card */}
    </CardBox>
  );
}