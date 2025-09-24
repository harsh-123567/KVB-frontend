import React from "react";
import {
  X,
  Package,
  DollarSign,
  Calendar,
  Tag,
  Layers,
  Info,
} from "lucide-react";
import { Product } from "@/types";
import { format } from "date-fns";

interface ProductModalProps {
  product: Product;
  isCustomer: boolean;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({
  product,
  isCustomer,
  onClose,
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                {product.image || product.images?.[0] ? (
                  <img
                    src={product.image || product.images?.[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Package className="w-16 h-16 text-gray-400" />
                  </div>
                )}
              </div>

              {/* Additional Images (Customer only) */}
              {isCustomer && product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.slice(1, 5).map((image, index) => (
                    <div
                      key={index}
                      className="aspect-square bg-gray-200 rounded overflow-hidden"
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 2}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                  <Info className="w-5 h-5 mr-2" />
                  Description
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Customer-specific details */}
              {isCustomer && (
                <>
                  {/* Price */}
                  {product.price && (
                    <div className="border-t pt-4">
                      <div className="flex items-center mb-2">
                        <DollarSign className="w-5 h-5 mr-2 text-primary-600" />
                        <span className="text-lg font-semibold text-gray-900">
                          Price
                        </span>
                      </div>
                      <div className="text-3xl font-bold text-primary-600">
                        {formatPrice(product.price)}
                      </div>
                    </div>
                  )}

                  {/* Category and Stock */}
                  <div className="border-t pt-4 space-y-3">
                    {product.category && (
                      <div className="flex items-center">
                        <Tag className="w-5 h-5 mr-2 text-gray-400" />
                        <span className="text-gray-600">Category:</span>
                        <span className="ml-2 bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                          {product.category}
                        </span>
                      </div>
                    )}

                    {product.stock !== undefined && (
                      <div className="flex items-center">
                        <Layers className="w-5 h-5 mr-2 text-gray-400" />
                        <span className="text-gray-600">Stock:</span>
                        <span
                          className={`ml-2 px-3 py-1 rounded-full text-sm font-medium ${
                            product.stock > 0
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {product.stock > 0
                            ? `${product.stock} available`
                            : "Out of stock"}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Specifications */}
                  {product.specifications &&
                    Object.keys(product.specifications).length > 0 && (
                      <div className="border-t pt-4">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                          Specifications
                        </h3>
                        <div className="grid grid-cols-1 gap-2">
                          {Object.entries(product.specifications).map(
                            ([key, value]) => (
                              <div
                                key={key}
                                className="flex justify-between py-2 border-b border-gray-100 last:border-0"
                              >
                                <span className="text-gray-600 font-medium capitalize">
                                  {key.replace(/([A-Z])/g, " $1").trim()}:
                                </span>
                                <span className="text-gray-900">{value}</span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}

                  {/* Dates */}
                  <div className="border-t pt-4 text-sm text-gray-500 space-y-1">
                    {product.createdAt && (
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>
                          Added: {format(new Date(product.createdAt), "PPP")}
                        </span>
                      </div>
                    )}
                    {product.updatedAt &&
                      product.updatedAt !== product.createdAt && (
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>
                            Updated:{" "}
                            {format(new Date(product.updatedAt), "PPP")}
                          </span>
                        </div>
                      )}
                  </div>
                </>
              )}

              {/* Call to action for non-customers */}
              {!isCustomer && (
                <div className="border-t pt-4">
                  <div className="bg-primary-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-primary-900 mb-2">
                      Want to see more details?
                    </h4>
                    <p className="text-primary-700 text-sm mb-3">
                      Sign in as a customer to view pricing, specifications, and
                      availability.
                    </p>
                    <a href="/login" className="btn btn-primary btn-sm">
                      Sign In
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4">
          <div className="flex justify-end space-x-3">
            <button onClick={onClose} className="btn btn-secondary">
              Close
            </button>
            {isCustomer && (
              <button className="btn btn-primary">Contact Sales</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
