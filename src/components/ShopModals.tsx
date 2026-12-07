import React, { useState } from 'react';
import { useShop } from '@/context/useShop';
import { ShoppingBag, Heart, X, Trash2, Plus, Minus, CheckCircle, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export const ShopModals: React.FC = () => {
  const {
    cart,
    wishlist,
    isCartOpen,
    isWishlistOpen,
    isCheckoutOpen,
    activeDemoProduct,
    toastMessage,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsCheckoutOpen,
    openProductQuickView,
    removeFromCart,
    updateQuantity,
    clearCart,
    addToCart,
    toggleWishlist,
    isInWishlist,
    cartTotal,
    cartCount,
  } = useShop();

  const [checkoutStep, setCheckoutStep] = useState<'details' | 'payment' | 'success'>('details');
  const [formData, setFormData] = useState({
    name: 'Alex Vance',
    email: '',
    address: '742 Evergreen Terrace, Suite 400',
    city: 'San Francisco',
    cardNumber: '•••• •••• •••• 4242',
  });

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkoutStep === 'details') {
      setCheckoutStep('payment');
    } else if (checkoutStep === 'payment') {
      setCheckoutStep('success');
      clearCart();
    }
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    setCheckoutStep('details');
  };

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[100] flex items-center gap-3 bg-[#111316] border border-[#ACFFAC]/40 text-[#F5F5F7] px-5 py-3.5 shadow-2xl shadow-[#ACFFAC]/10 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ACFFAC] animate-pulse" />
          <span className="text-sm font-mono tracking-wide">{toastMessage}</span>
        </div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[90] flex justify-end">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          />

          <div className="relative z-10 w-full max-w-md bg-[#08090A] border-l border-[#22262B] text-[#F5F5F7] flex flex-col h-full shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#22262B]">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-[#ACFFAC]" />
                <h3 className="text-lg font-heading tracking-wider uppercase">Demo Cart ({cartCount})</h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                aria-label="Close Cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-4 text-gray-400">
                  <ShoppingBag className="w-12 h-12 mx-auto text-gray-600 stroke-[1]" />
                  <p className="font-mono text-sm">Your demo cart is empty.</p>
                  <p className="text-xs text-gray-500">Explore any of our 8 live functional demos to test e-commerce features.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.id}-${item.variant || 'default'}`}
                    className="flex gap-4 p-3 bg-[#111316] border border-[#22262B] items-center"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover bg-[#16181B] border border-[#22262B]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-mono text-[#ACFFAC] uppercase">{item.demoSource}</p>
                      <h4 className="text-sm font-semibold truncate text-white">{item.name}</h4>
                      <p className="text-xs font-mono text-gray-400 mt-1">${item.price.toLocaleString()}</p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="flex items-center border border-[#22262B] bg-[#08090A]">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 text-xs hover:bg-[#22262B]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-mono">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 text-xs hover:bg-[#22262B]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[#22262B] bg-[#111316]/50 space-y-4">
                <div className="flex justify-between items-center text-sm font-mono">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-lg text-[#ACFFAC] font-semibold">${cartTotal.toLocaleString()}</span>
                </div>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full bg-[#ACFFAC] text-[#08090A] py-3.5 text-xs font-mono uppercase font-bold tracking-widest hover:bg-[#99f899] transition-all flex items-center justify-center gap-2"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Wishlist Drawer */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-[90] flex justify-end">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setIsWishlistOpen(false)}
          />

          <div className="relative z-10 w-full max-w-md bg-[#08090A] border-l border-[#22262B] text-[#F5F5F7] flex flex-col h-full shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-[#22262B]">
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-red-400 fill-red-400" />
                <h3 className="text-lg font-heading tracking-wider uppercase">Saved Items ({wishlist.length})</h3>
              </div>
              <button
                onClick={() => setIsWishlistOpen(false)}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                aria-label="Close Wishlist"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {wishlist.length === 0 ? (
                <div className="text-center py-16 space-y-4 text-gray-400">
                  <Heart className="w-12 h-12 mx-auto text-gray-600 stroke-[1]" />
                  <p className="font-mono text-sm">No items saved in wishlist yet.</p>
                </div>
              ) : (
                wishlist.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-4 p-3 bg-[#111316] border border-[#22262B] items-center"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover bg-[#16181B] border border-[#22262B]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-mono text-[#ACFFAC] uppercase">{product.demoSource}</p>
                      <h4 className="text-sm font-semibold truncate text-white">{product.name}</h4>
                      <p className="text-xs font-mono text-gray-400 mt-1">${product.price.toLocaleString()}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          addToCart(product);
                        }}
                        className="px-3 py-1.5 bg-[#ACFFAC]/10 border border-[#ACFFAC]/40 text-[#ACFFAC] text-xs font-mono hover:bg-[#ACFFAC] hover:text-black transition-colors"
                      >
                        Add
                      </button>
                      <button
                        onClick={() => toggleWishlist(product)}
                        className="text-gray-500 hover:text-red-400 p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* QuickView Modal */}
      {activeDemoProduct && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            onClick={() => openProductQuickView(null)}
          />

          <div className="relative z-10 w-full max-w-2xl bg-[#08090A] border border-[#22262B] p-6 sm:p-8 text-[#F5F5F7] shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={() => openProductQuickView(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative aspect-square bg-[#111316] border border-[#22262B] overflow-hidden">
              <img
                src={activeDemoProduct.image}
                alt={activeDemoProduct.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#08090A]/80 border border-[#ACFFAC]/30 text-[#ACFFAC] text-[10px] font-mono uppercase tracking-widest">
                {activeDemoProduct.demoSource}
              </span>
            </div>

            <div className="flex flex-col justify-between space-y-4">
              <div>
                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">{activeDemoProduct.category}</span>
                <h3 className="text-xl font-heading uppercase text-white mt-1">{activeDemoProduct.name}</h3>
                <p className="text-lg font-mono text-[#ACFFAC] mt-2">${activeDemoProduct.price.toLocaleString()}</p>
                <p className="text-xs text-gray-300 mt-4 leading-relaxed">{activeDemoProduct.description}</p>

                {activeDemoProduct.tags && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {activeDemoProduct.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-[#16181B] border border-[#22262B] text-[10px] font-mono text-gray-400">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-4 border-t border-[#22262B]">
                <button
                  onClick={() => {
                    addToCart(activeDemoProduct);
                    openProductQuickView(null);
                  }}
                  className="w-full bg-[#ACFFAC] text-[#08090A] py-3 text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#99f899] transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Demo Cart
                </button>
                <button
                  onClick={() => toggleWishlist(activeDemoProduct)}
                  className="w-full bg-[#111316] border border-[#22262B] text-white py-3 text-xs font-mono uppercase tracking-wider hover:bg-[#16181B] transition-all flex items-center justify-center gap-2"
                >
                  <Heart className={`w-4 h-4 ${isInWishlist(activeDemoProduct.id) ? 'fill-red-400 text-red-400' : ''}`} />
                  {isInWishlist(activeDemoProduct.id) ? 'Saved to Wishlist' : 'Add to Wishlist'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/90 backdrop-blur-md"
            onClick={closeCheckout}
          />

          <div className="relative z-10 w-full max-w-xl bg-[#08090A] border border-[#22262B] p-6 sm:p-8 text-[#F5F5F7] shadow-2xl space-y-6">
            <div className="flex justify-between items-center border-b border-[#22262B] pb-4">
              <div className="flex items-center gap-2 text-[#ACFFAC]">
                <ShieldCheck className="w-5 h-5" />
                <h3 className="font-heading uppercase text-base tracking-wider">Interactive Checkout UI Demo</h3>
              </div>
              <button onClick={closeCheckout} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {checkoutStep === 'details' && (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <p className="text-xs font-mono text-gray-400">Step 1 of 2: Shipping & Contact Information</p>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-mono text-gray-400 uppercase mb-1">Full Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full bg-[#111316] border border-[#22262B] px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#ACFFAC]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-gray-400 uppercase mb-1">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full bg-[#111316] border border-[#22262B] px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#ACFFAC]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-gray-400 uppercase mb-1">Address</label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                      className="w-full bg-[#111316] border border-[#22262B] px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#ACFFAC]"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-[#22262B] flex justify-between items-center">
                  <span className="text-xs font-mono text-gray-400">Total: <strong className="text-[#ACFFAC]">${cartTotal.toLocaleString()}</strong></span>
                  <button
                    type="submit"
                    className="bg-[#ACFFAC] text-[#08090A] px-6 py-2.5 text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#99f899] transition-all flex items-center gap-2"
                  >
                    Continue to Payment <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {checkoutStep === 'payment' && (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <p className="text-xs font-mono text-gray-400">Step 2 of 2: Simulated Payment Processing</p>
                <div className="p-4 bg-[#111316] border border-[#22262B] space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-gray-300">Test Credit Card</span>
                    <Sparkles className="w-4 h-4 text-[#ACFFAC]" />
                  </div>
                  <input
                    type="text"
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                    className="w-full bg-[#08090A] border border-[#22262B] px-3 py-2 text-xs font-mono text-white"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" value="12/28" readOnly className="bg-[#08090A] border border-[#22262B] px-3 py-2 text-xs font-mono text-gray-400" />
                    <input type="text" value="888" readOnly className="bg-[#08090A] border border-[#22262B] px-3 py-2 text-xs font-mono text-gray-400" />
                  </div>
                </div>

                <div className="pt-4 border-t border-[#22262B] flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('details')}
                    className="text-xs font-mono text-gray-400 hover:text-white"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="bg-[#ACFFAC] text-[#08090A] px-6 py-2.5 text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#99f899] transition-all flex items-center gap-2"
                  >
                    Complete Test Order (${cartTotal.toLocaleString()})
                  </button>
                </div>
              </form>
            )}

            {checkoutStep === 'success' && (
              <div className="py-8 text-center space-y-4">
                <CheckCircle className="w-14 h-14 text-[#ACFFAC] mx-auto animate-bounce" />
                <h4 className="text-xl font-heading uppercase text-white">Order Simulation Successful!</h4>
                <p className="text-xs text-gray-400 font-mono max-w-md mx-auto">
                  Thank you for testing LAXY TECH's interactive e-commerce suite. This is a functional demo UI showcasing checkout flow responsiveness.
                </p>
                <div className="pt-4">
                  <button
                    onClick={closeCheckout}
                    className="bg-[#ACFFAC] text-[#08090A] px-8 py-3 text-xs font-mono font-bold uppercase tracking-widest hover:bg-[#99f899] transition-all"
                  >
                    Return to Experience
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ShopModals;

