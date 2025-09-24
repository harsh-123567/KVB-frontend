import React from "react";
import { Eye, Package, DollarSign, Star, Calendar } from "lucide-react";
import { Product } from "@/types";
import { format } from "date-fns";

interface ProductCardProps {
  product: Product;
  isCustomer: boolean;
  viewMode: "grid" | "list";
  onClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isCustomer,
  viewMode,
  onClick,
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  if (viewMode === "list") {
    return (
      <div
        className="card hover:shadow-md transition-shadow cursor-pointer"
        onClick={onClick}
      >
        <div className="card-content">
          <div className="flex items-center space-x-4">
            {/* Image */}
            <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
              {product.image || product.images?.[0] ? (
                <img
                  src={product.image || product.images?.[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Package className="w-8 h-8 text-gray-400" />
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                    {product.description}
                  </p>

                  {isCustomer && (
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      {product.category && (
                        <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                          {product.category}
                        </span>
                      )}
                      {product.stock !== undefined && (
                        <span
                          className={`px-2 py-1 rounded text-xs ${
                            product.stock > 0
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {product.stock > 0
                            ? `${product.stock} in stock`
                            : "Out of stock"}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-end space-y-2">
                  {isCustomer && product.price && (
                    <div className="text-lg font-bold text-primary-600">
                      {formatPrice(product.price)}
                    </div>
                  )}
                  <button className="btn btn-outline btn-sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="card hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      {/* Image */}
      <div className="aspect-square bg-gray-200 rounded-t-lg overflow-hidden">
        {product.image || product.images?.[0] ? (
          <img
            src={product.image || product.images?.[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package className="w-12 h-12 text-gray-400" />
          </div>
        )}
      </div>

      <div className="card-content">
        <div className="space-y-3">
          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-sm line-clamp-3">
            {product.description}
          </p>

          {/* Customer-specific information */}
          {isCustomer && (
            <div className="space-y-2">
              {/* Price */}
              {product.price && (
                <div className="text-xl font-bold text-primary-600">
                  {formatPrice(product.price)}
                </div>
              )}

              {/* Category and Stock */}
              <div className="flex items-center justify-between text-sm">
                {product.category && (
                  <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs">
                    {product.category}
                  </span>
                )}
                {product.stock !== undefined && (
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      product.stock > 0
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {product.stock > 0
                      ? `${product.stock} in stock`
                      : "Out of stock"}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* View Details Button */}
          <button className="w-full btn btn-outline btn-sm">
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </button>

          {/* Created Date (for logged users) */}
          {isCustomer && product.createdAt && (
            <div className="text-xs text-gray-500 flex items-center">
              <Calendar className="w-3 h-3 mr-1" />
              Added {format(new Date(product.createdAt), "MMM dd, yyyy")}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
