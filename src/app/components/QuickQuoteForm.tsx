import { useForm } from 'react-hook-form';
import { Select, TextInput, Button } from 'flowbite-react';

const QuickQuoteForm = () => {
  const { register, handleSubmit, reset } = useForm();
  const onSubmit = () => {
    console.log(); 
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Select {...register('categoryGood')}>
        <option value="">Category of goods being shipped...</option>
      </Select>
      <Select {...register('typeShipment')}>
        <option value="">Select Type Shipment</option>
      </Select>
      <Select {...register('shippingMethod')}>
        <option value="">Select Shipping Method</option>
      </Select>
      <Select {...register('available')}>
        <option value="">Select Insured Journey</option>
      </Select>
      <Select {...register('currency')}>
        <option value="">Select Currency for Invoice Value</option>
        <option value="1">Dollars</option>
      </Select>
      <div className="flex items-center space-x-2">
        <span>$</span>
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
      </Select>
      <Select {...register('countryShipCommence')}>
        <option value="">Select Country Shipment Commences</option>
      </Select>
      <Select {...register('countryDestination')}>
        <option value="">Select Country of Destination</option>
      </Select>
      <div className="flex justify-end space-x-4"> {/* Aquí el cambio: justify-end para derecha */}
        <Button type="submit">Calculate</Button>
        <Button onClick={reset} color="gray">Clear</Button>
      </div>
    </form>
  );
};

export default QuickQuoteForm;