import React from 'react';
import { ShoppingCart, ArrowDown, Instagram, Facebook } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Index = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  // Sample product data
  const casualWear = [
    {
      id: 1,
      name: "Iron Graphic Tee",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
      price: "₹1,299",
      description: "Premium cotton t-shirt with IRONMAN graphics",
      category: "Men's Casual"
    },
    {
      id: 2,
      name: "Power Hoodie",
      image: "https://images.unsplash.com/photo-1556821840-3a9c6dcb9d7e?w=400",
      price: "₹2,499",
      description: "Comfortable hoodie with bold IRONMAN design",
      category: "Unisex"
    },
    {
      id: 3,
      name: "Classic Denim",
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
      price: "₹3,299",
      description: "Premium denim jeans with perfect fit",
      category: "Men's Casual"
    },
    {
      id: 4,
      name: "Women's Casual Top",
      image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400",
      price: "₹1,799",
      description: "Stylish casual top for everyday wear",
      category: "Women's Casual"
    }
  ];

  const formalWear = [
    {
      id: 5,
      name: "Executive Blazer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      price: "₹5,999",
      description: "Premium blazer for professional look",
      category: "Men's Formal"
    },
    {
      id: 6,
      name: "Power Suit",
      image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400",
      price: "₹12,999",
      description: "Complete formal suit set",
      category: "Men's Formal"
    },
    {
      id: 7,
      name: "Elegant Saree",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
      price: "₹4,999",
      description: "Beautiful silk saree for special occasions",
      category: "Women's Formal"
    },
    {
      id: 8,
      name: "Business Shirt",
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400",
      price: "₹2,299",
      description: "Crisp formal shirt for office wear",
      category: "Men's Formal"
    }
  ];

  const traditionalWear = [
    {
      id: 9,
      name: "Royal Kurta Set",
      image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=400",
      price: "₹3,499",
      description: "Traditional kurta with churidar",
      category: "Men's Traditional"
    },
    {
      id: 10,
      name: "Designer Lehenga",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400",
      price: "₹15,999",
      description: "Exquisite lehenga for weddings",
      category: "Women's Traditional"
    },
    {
      id: 11,
      name: "Festive Sherwani",
      image: "https://images.unsplash.com/photo-1506629905607-cc070a3d2b8c?w=400",
      price: "₹8,999",
      description: "Elegant sherwani for special occasions",
      category: "Men's Traditional"
    },
    {
      id: 12,
      name: "Traditional Anarkali",
      image: "https://images.unsplash.com/photo-1594736797933-d0d83ba6c8e2?w=400",
      price: "₹4,799",
      description: "Beautiful anarkali suit",
      category: "Women's Traditional"
    }
  ];

  const accessories = [
    {
      id: 13,
      name: "Iron Time Watch",
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400",
      price: "₹7,999",
      description: "Premium stainless steel watch",
      category: "Watches"
    },
    {
      id: 14,
      name: "Power Sneakers",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
      price: "₹4,299",
      description: "Comfortable sports sneakers",
      category: "Shoes"
    },
    {
      id: 15,
      name: "Formal Leather Shoes",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400",
      price: "₹5,499",
      description: "Genuine leather formal shoes",
      category: "Shoes"
    },
    {
      id: 16,
      name: "Elite Women's Watch",
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400",
      price: "₹6,799",
      description: "Elegant women's timepiece",
      category: "Watches"
    }
  ];

  const ProductCard = ({ product }: { product: any }) => (
    <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <Badge className="absolute top-3 right-3 bg-red-600 text-white border-0">
          {product.category}
        </Badge>
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-600 mb-3 text-sm">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-red-600">
            {product.price}
          </span>
          <Button className="bg-black hover:bg-red-600 text-white transition-all duration-300 transform hover:scale-105">
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const SectionHeader = ({ title, subtitle }: { title: string; subtitle: string }) => (
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">{title}</h2>
      <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-black mx-auto mb-4"></div>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/95 backdrop-blur-sm text-white z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-red-500">IRONMAN</span>
              <span className="ml-2 text-white">Garments</span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button onClick={() => scrollToSection('home')} className="hover:text-red-500 transition-colors">Home</button>
                <button onClick={() => scrollToSection('casual')} className="hover:text-red-500 transition-colors">Casuals</button>
                <button onClick={() => scrollToSection('formal')} className="hover:text-red-500 transition-colors">Formals</button>
                <button onClick={() => scrollToSection('traditional')} className="hover:text-red-500 transition-colors">Traditionals</button>
                <button onClick={() => scrollToSection('accessories')} className="hover:text-red-500 transition-colors">Accessories</button>
                <button onClick={() => scrollToSection('contact')} className="hover:text-red-500 transition-colors">Contact</button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-red-900 to-black"></div>
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
            alt="Fashion background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in">
            <span className="bg-gradient-to-r from-red-500 via-red-400 to-orange-500 bg-clip-text text-transparent">IRONMAN</span>
            <br />
            <span className="text-4xl md:text-5xl">Garments</span>
          </h1>
          <p className="text-2xl md:text-3xl mb-8 text-gray-300 animate-fade-in">
            Unleash Your Style
          </p>
          <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto text-gray-400 animate-fade-in">
            Discover premium clothing that combines power, elegance, and style. From casual wear to traditional attire, we've got everything to make you look extraordinary.
          </p>
          <Button
            onClick={() => scrollToSection('casual')}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 animate-fade-in"
          >
            Shop Now
          </Button>
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ArrowDown className="w-8 h-8 text-white" />
          </div>
        </div>
      </section>

      {/* Casual Wear Section */}
      <section id="casual" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Casual Wear"
            subtitle="Comfortable and stylish clothing for your everyday adventures"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {casualWear.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Formal Wear Section */}
      <section id="formal" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Formal Wear"
            subtitle="Professional attire that commands respect and confidence"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {formalWear.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Traditional Wear Section */}
      <section id="traditional" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Traditional Dresses"
            subtitle="Embrace your heritage with our exquisite traditional collection"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {traditionalWear.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Accessories Section */}
      <section id="accessories" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Accessories"
            subtitle="Complete your look with our premium watches and shoes"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {accessories.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center mb-6">
                <span className="text-3xl font-bold text-red-500">IRONMAN</span>
                <span className="ml-2 text-white text-xl">Garments</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                IRONMAN Garments is your destination for premium fashion that combines power, elegance, and style. 
                We believe in empowering individuals through exceptional clothing that makes a statement.
              </p>
              <div className="flex space-x-4">
                <Button variant="outline" size="icon" className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white">
                  <Instagram className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white">
                  <Facebook className="w-5 h-5" />
                </Button>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4 text-red-500">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => scrollToSection('casual')} className="hover:text-white transition-colors">Casual Wear</button></li>
                <li><button onClick={() => scrollToSection('formal')} className="hover:text-white transition-colors">Formal Wear</button></li>
                <li><button onClick={() => scrollToSection('traditional')} className="hover:text-white transition-colors">Traditional Dresses</button></li>
                <li><button onClick={() => scrollToSection('accessories')} className="hover:text-white transition-colors">Accessories</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4 text-red-500">Contact Info</h3>
              <div className="space-y-2 text-gray-400">
                <p>📧 info@ironmanclothing.com</p>
                <p>📞 +91 98765 43210</p>
                <p>📍 Mumbai, Maharashtra, India</p>
                <p>🕒 Mon-Sat: 10AM-8PM</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 IRONMAN Garments. All rights reserved. Unleash Your Style.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
