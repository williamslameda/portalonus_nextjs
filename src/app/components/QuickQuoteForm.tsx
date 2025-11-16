// src/components/QuickQuoteForm.tsx

import { useForm } from 'react-hook-form';
import { Select, TextInput, Button } from 'flowbite-react';

const QuickQuoteForm = () => {
  const { register, handleSubmit, reset } = useForm();
  const onSubmit = () => {
    console.log(); // Por ahora, solo log – después envía a API NestJS
  };

  const onReset = () => reset();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Select {...register('categoryGood')}>
        <option value="">Category of goods being shipped...</option>
        {/* Agrega options dinámicas aquí */}
      </Select>
      <Select {...register('typeShipment')}>
        <option value="">Select Type Shipment</option>
        {/* Options */}
      </Select>
      <Select {...register('shippingMethod')}>
        <option value="">Select Shipping Method</option>
        {/* Options */}
      </Select>
      <Select {...register('available')}>
        <option value="">Select Insured Journey</option>
        {/* Options */}
      </Select>
      <Select {...register('currency')}>
        <option value="">Select Currency for Invoice Value</option>
        <option value="1">Dollars</option>
      </Select>
      <div className="flex items-center space-x-2">
        <span>$</span> {/* Simula currentSymbol */}
        <TextInput {...register('merchandiseValue')} placeholder="Merchandise invoice value" />
      </div>
      <div className="flex items-center space-x-2">
        <span>$</span>
        <TextInput {...register('freightValue')} placeholder="Freight invoice value" />
      </div>
      <div className="flex items-center space-x-2">
        <span>$</span>
        <TextInput {...register('taxCptValue')} placeholder="Tax value" />
      </div>
      <Select {...register('insuranceLimit')}>
        <option value="">Select Insurance Limit</option>
        {/* Options */}
      </Select>
      <Select {...register('countryShipCommence')}>
        <option value="">Select Country Shipment Commences</option>
        {/* Options */}
      </Select>
      <Select {...register('countryDestination')}>
        <option value="">Select Country of Destination</option>
        {/* Options */}
      </Select>
      <div className="text-center space-x-4">
        <Button type="submit">Calculate</Button>
        <Button onClick={onReset} color="gray">Clear</Button>
      </div>
    </form>
  );
};

export default QuickQuoteForm;