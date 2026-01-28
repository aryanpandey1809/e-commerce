import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { X, Percent, Gift, Zap, Tag } from 'lucide-react';
import { promotionAPI } from '../api/api';
import { formatCurrency } from '../utils/helpers';

const PromotionalBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  
  const { data, isLoading, error } = useQuery({
    queryKey: ['active-promotions'],
    queryFn: () => promotionAPI.getActive(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });

  const promotions = data?.data?.data?.promotions || [];

  if (!isVisible || isLoading || error || promotions.length === 0) {
    return null;
  }

  const activePromotion = promotions[0]; // Show the highest priority promotion

  const getPromotionIcon = (type) => {
    switch (type) {
      case 'flash-sale':
        return <Zap className="h-5 w-5" />;
      case 'discount':
        return <Percent className="h-5 w-5" />;
      case 'free-shipping':
        return <Gift className="h-5 w-5" />;
      case 'buy-one-get-one':
        return <Tag className="h-5 w-5" />;
      default:
        return <Gift className="h-5 w-5" />;
    }
  };

  const getPromotionColor = (type) => {
    switch (type) {
      case 'flash-sale':
        return 'from-red-500 to-orange-500';
      case 'discount':
        return 'from-blue-500 to-purple-500';
      case 'free-shipping':
        return 'from-green-500 to-teal-500';
      case 'buy-one-get-one':
        return 'from-yellow-500 to-orange-500';
      default:
        return 'from-indigo-500 to-purple-500';
    }
  };

  return (
    <div className={`bg-gradient-to-r ${getPromotionColor(activePromotion.type)} text-white py-3 px-4`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-white bg-opacity-20 p-1 rounded-full">
            {getPromotionIcon(activePromotion.type)}
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-sm md:text-base">
              {activePromotion.title}
            </span>
            {activePromotion.discountValue && (
              <span className="bg-white text-gray-900 px-2 py-1 rounded-full text-xs font-bold">
                {activePromotion.discountValue}{activePromotion.discountType === 'percentage' ? '%' : formatCurrency(activePromotion.discountValue)} OFF
              </span>
            )}
          </div>
          <span className="text-xs opacity-90 hidden md:block">
            {activePromotion.description}
          </span>
        </div>
        
        <div className="flex items-center space-x-4">
          {activePromotion.endDate && (
            <div className="text-xs opacity-90">
              Ends: {new Date(activePromotion.endDate).toLocaleDateString()}
            </div>
          )}
          <button
            onClick={() => setIsVisible(false)}
            className="text-white hover:text-gray-200 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromotionalBanner;