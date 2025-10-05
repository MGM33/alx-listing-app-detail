import { PropertyProps } from "@/interfaces";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div className="p-4">
      {/* Header */}
      <h1 className="text-3xl font-bold">{property.name}</h1>
      <div className="flex items-center text-gray-600 mt-2">
        <span className="text-yellow-500 mr-2">{property.rating} ★</span>
        <span>{property.address.city}, {property.address.country}</span>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        <img src={property.image} alt={property.name} className="col-span-2 w-full h-80 object-cover rounded-xl" />
        <img src={property.image} alt="" className="w-full h-40 object-cover rounded-lg" />
        <img src={property.image} alt="" className="w-full h-40 object-cover rounded-lg" />
      </div>

      {/* Description */}
      <div className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">Description</h2>
        <p className="text-gray-700">{property.description}</p>
      </div>

      {/* Amenities */}
      <div className="mt-6">
        <h2 className="text-2xl font-semibold mb-3">What this place offers</h2>
        <ul className="flex flex-wrap gap-3">
          {property.category.map((amenity, index) => (
            <li key={index} className="bg-gray-100 px-3 py-2 rounded-md text-gray-800">
              {amenity}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PropertyDetail;
