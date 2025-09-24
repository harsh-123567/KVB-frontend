import React, { useState } from "react";
import { useQuery } from "react-query";
import {
  Search,
  Filter,
  Grid,
  List,
  Eye,
  Package,
  DollarSign,
  Star,
} from "lucide-react";
import { productsAPI } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { Product } from "@/types";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";

const CRMPage: React.FC = () => {
  const { user, userType } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showModal, setShowModal] = useState(false);

  const isCustomer = userType === "customer";

  // Fetch products based on user type
  const {
    data: products,
    isLoading,
    error,
  } = useQuery<Product[]>(
    ["products", isCustomer],
    () =>
      isCustomer
        ? productsAPI.getCustomerProducts().then((res) => res.data)
        : productsAPI.getPublicProducts().then((res) => res.data),
    {
      refetchOnWindowFocus: false,
    }
  );

  // Filter products based on search term
  const filteredProducts =
    products?.filter(
      (product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  const handleProductClick = async (productId: string) => {
    try {
      const response = isCustomer
        ? await productsAPI.getCustomerProductById(productId)
        : await productsAPI.getPublicProductById(productId);
      setSelectedProduct(response.data);
      setShowModal(true);
    } catch (error) {
      console.error("Error fetching product details:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">
          <Package className="w-12 h-12 mx-auto mb-2" />
          <p className="text-lg font-semibold">Failed to load products</p>
        </div>
        <p className="text-gray-600">Please try again later</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {isCustomer ? "Product Catalog" : "Public Products"}
            </h1>
            <p className="text-gray-600 mt-2">
              {isCustomer
                ? "Browse our complete product catalog with detailed specifications and pricing"
                : "Discover our products. Sign in as a customer to see detailed information and pricing"}
            </p>
          </div>
          {!user && (
            <div className="mt-4 sm:mt-0">
              <a href="/login" className="btn btn-primary">
                Sign In for More Details
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Filters and Search */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
        </div>

        {/* View Toggle */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-md ${
              viewMode === "grid"
                ? "bg-primary-600 text-white"
                : "bg-gray-200 text-gray-600 hover:bg-gray-300"
            }`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-md ${
              viewMode === "list"
                ? "bg-primary-600 text-white"
                : "bg-gray-200 text-gray-600 hover:bg-gray-300"
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Products Grid/List */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No products found
          </h3>
          <p className="text-gray-600">
            {searchTerm
              ? "Try adjusting your search terms"
              : "No products available at the moment"}
          </p>
        </div>
      ) : (
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              : "space-y-4"
          }
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              isCustomer={isCustomer}
              viewMode={viewMode}
              onClick={() => handleProductClick(product._id)}
            />
          ))}
        </div>
      )}

      {/* Product Modal */}
      {showModal && selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isCustomer={isCustomer}
          onClose={() => {
            setShowModal(false);
            setSelectedProduct(null);
          }}
        />
      )}
    </div>
  );
};

export default CRMPage;
