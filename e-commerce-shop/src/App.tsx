import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '@app/Layout';
import { HomePage } from '@pages/home';
import { ProductsPage } from '@pages/products';
import { ProductDetailPage } from '@pages/product-detail';
import { ProductCreatePage } from '@pages/product-create';
import { ProductEditPage } from '@pages/product-edit';
import { CartPage } from '@pages/cart';
import NotFoundPage from '@pages/NotFoundPage';
import '@shared/styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:id" element={<ProductDetailPage />} />
          <Route path="products/create" element={<ProductCreatePage />} />
          <Route path="products/:id/edit" element={<ProductEditPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
