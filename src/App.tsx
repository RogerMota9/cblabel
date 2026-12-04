import { ShoppingBag } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CompanyFooter } from './components/CompanyFooter';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductConfigModal } from './components/ProductConfigModal';
import { CATEGORIES, PRODUCTS } from './data/catalog';
import {
  CartItem,
  CategoryId,
  CustomerCheckoutData,
  ProductDefinition,
} from './types/catalog';

const THEME_STORAGE_KEY = 'cblabel-theme';
const CART_STORAGE_KEY = 'cblabel-cart-v1';
const CUSTOMER_STORAGE_KEY = 'cblabel-customer-v1';

const INITIAL_CUSTOMER: CustomerCheckoutData = {
  fullName: '',
  companyName: '',
  whatsapp: '',
  cityState: '',
  purpose: '',
  eventDate: '',
  artStatus: 'ready',
  notes: '',
};

const CATEGORY_CONDITIONS: Record<Exclude<CategoryId, 'all'>, string[]> = {
  'copos-550ml': [
    'Tradicional: interior branco padrão (alteração a partir de 1.000 unid.).',
    'Tampa tradicional com canudo vendida somente com o copo de 550 ml.',
    'Metalizado: mínimo 100 unid. · Gancho para tirante: exclusivo 550 ml a partir de 500 unid.',
  ],
  'copos-400ml': [
    'Tradicional: interior branco padrão (alteração a partir de 1.000 unid.).',
    'Tampa bolha com canudo e Tampa Bucks vendidas somente com o copo de 400 ml.',
    'Modelo metalizado: pedido mínimo de 100 unidades.',
  ],
  transparente: [
    'Disponível nos tamanhos de 400 ml e 550 ml · Pedido mínimo: 200 unidades.',
  ],
  tirantes: [
    'Larguras de 15 mm e 20 mm com argola metálica · Pedido mínimo: 50 unidades.',
  ],
};

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [customer, setCustomer] = useState<CustomerCheckoutData>(() => {
    try {
      const raw = localStorage.getItem(CUSTOMER_STORAGE_KEY);
      if (!raw) return INITIAL_CUSTOMER;
      return { ...INITIAL_CUSTOMER, ...JSON.parse(raw) };
    } catch {
      return INITIAL_CUSTOMER;
    }
  });

  const [selectedProduct, setSelectedProduct] = useState<ProductDefinition | null>(null);
  const [editingItem, setEditingItem] = useState<CartItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write failure
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write failure
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customer));
    } catch {
      // Ignore storage write failure
    }
  }, [customer]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const totalUnits = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const productGroups = useMemo(
    () =>
      CATEGORIES.filter(
        (c): c is { id: Exclude<CategoryId, 'all'>; label: string; description: string } =>
          c.id !== 'all'
      ),
    []
  );

  const handleOpenProduct = (product: ProductDefinition) => {
    setEditingItem(null);
    setSelectedProduct(product);
  };

  const handleEditCartItem = (item: CartItem) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    if (!product) return;
    setIsCartOpen(false);
    setEditingItem(item);
    setSelectedProduct(product);
  };

  const handleSaveCartItem = (item: CartItem, isEdit: boolean) => {
    if (isEdit) {
      setCart((prev) => prev.map((existing) => (existing.uid === item.uid ? item : existing)));
      setToastMessage(`${item.productName} atualizado no pedido.`);
    } else {
      setCart((prev) => [...prev, item]);
      setToastMessage(`${item.productName} adicionado ao pedido.`);
    }
    setSelectedProduct(null);
    setEditingItem(null);
  };

  const handleUpdateQuantity = (uid: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.uid === uid ? { ...item, quantity: Math.max(item.minQty, quantity) } : item
      )
    );
  };

  const handleRemoveItem = (uid: string) => {
    setCart((prev) => prev.filter((item) => item.uid !== uid));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#110D16] text-[#181320] dark:text-[#F6F4FA]">
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        cartItemCount={cart.length}
        totalUnits={totalUnits}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <Hero />

        {/* Direct Catalog Grid */}
        <section id="catalogo" className="py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
            {productGroups.map((category) => {
              const categoryProducts = PRODUCTS.filter((p) => p.category === category.id);
              const conditions = CATEGORY_CONDITIONS[category.id];

              return (
                <div key={category.id} className="space-y-5">
                  <div className="border-b border-[#E8E4EE] dark:border-[#2D233B] pb-3.5">
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#181320] dark:text-[#F6F4FA]">
                      {category.label}
                    </h2>
                    {conditions && conditions.length > 0 && (
                      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#5A5266] dark:text-[#B3A8C4]">
                        {conditions.map((cond) => (
                          <li key={cond} className="flex items-start gap-1.5">
                            <span
                              aria-hidden="true"
                              className="text-[#8500A8] dark:text-[#C7E82B] font-bold"
                            >
                              ·
                            </span>
                            <span>{cond}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {categoryProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onSelect={handleOpenProduct}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <CompanyFooter />

      {/* Mobile Floating Cart Button (only when items exist, compact 48px height) */}
      {cart.length > 0 && !isCartOpen && !selectedProduct && (
        <div className="fixed bottom-4 right-4 z-30 md:hidden">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="h-12 px-4 inline-flex items-center gap-2.5 rounded-xl bg-[#8500A8] hover:bg-[#6E008C] text-white font-semibold text-sm shadow-lg cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Ver pedido</span>
            <span className="px-2 py-0.5 rounded-md bg-[#C7E82B] text-[#181320] text-xs font-bold tabular-nums">
              {totalUnits.toLocaleString('pt-BR')} unid.
            </span>
          </button>
        </div>
      )}

      {/* Subtle Add Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 md:max-w-sm z-40 rounded-xl bg-[#181320] dark:bg-[#F6F4FA] text-white dark:text-[#181320] px-4 py-3 shadow-xl flex items-center justify-between gap-3"
        >
          <span className="text-xs sm:text-sm font-medium">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="text-xs font-bold text-[#C7E82B] dark:text-[#8500A8] whitespace-nowrap cursor-pointer"
          >
            Ver pedido
          </button>
        </div>
      )}

      {/* Product Config Modal */}
      <ProductConfigModal
        product={selectedProduct}
        editingItem={editingItem}
        onClose={() => {
          setSelectedProduct(null);
          setEditingItem(null);
        }}
        onSaveItem={handleSaveCartItem}
      />

      {/* Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        customer={customer}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onEditItem={handleEditCartItem}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onUpdateCustomer={setCustomer}
      />
    </div>
  );
}
