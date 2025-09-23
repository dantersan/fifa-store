import { useState } from "react";
import { Header } from "./components/Header";
import { Navigation } from "./components/Navigation";
import { Sidebar } from "./components/Sidebar";
import { ProductCard } from "./components/ProductCard";
import { About } from "./components/About";
import { Footer } from "./components/Footer";
import trophy1 from "figma:asset/683e9d7f01ce41d046e771f8fc0a63e1095c3aab.png";
import product2 from "figma:asset/76e3c1de34d394bca2ee4e2e154e394aef5ecbc4.png";
import product3 from "figma:asset/ca29522c00bb5f3101fa6d27047e676048d79128.png";
import product4 from "figma:asset/41beec628e21bba96690cad89c31900b4e8a3a84.png";
import product5 from "figma:asset/774ccb19ad309a961fcb1965fb34fe41af52ae19.png";
import product6 from "figma:asset/b32613561228de3247522583e99ed4fe10fbe77b.png";

const products = [
  {
    id: "1",
    title: "Réplica autorizada del trofeo Jules Rimet de FIFA World Cup 2022 50 mm",
    price: "85.00 US$",
    image: trophy1
  },
  {
    id: "2", 
    title: "Réplica autorizada de la Copa Jules Rimet de FIFA World Cup 2022 185 mm",
    price: "185.00 US$",
    image: product2
  },
  {
    id: "3",
    title: "Llavero del emblema de la Copa Mundial 2026",
    price: "12.00 US$",
    image: product3
  },
  {
    id: "4",
    title: "adidas Camiseta México Gold - Hombre",
    price: "160.00 US$",
    image: product4
  },
  {
    id: "5",
    title: "Camiseta de manga larga réplica de local Nike blanco USMNT 2024 para hombre",
    price: "69.99 US$",
    image: product5
  },
  {
    id: "6",
    title: "Canadá 2024 Visitante Camiseta de fútbol Nike DH I-FIT para hombre",
    price: "68.97 US$",
    image: product6
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<'shop' | 'about'>('shop');

  const renderContent = () => {
    if (currentPage === 'about') {
      return <About />;
    }

    return (
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6">
          <div className="mb-4">
            <p className="text-sm text-gray-600">Examples/Shop</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </main>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      
      {renderContent()}
      
      <Footer />
    </div>
  );
}