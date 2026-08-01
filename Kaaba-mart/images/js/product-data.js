const KKA_PRODUCTS = [
  { id: 1, name: "Classic Ribbed Knit Panjabi", nameBn: "ক্লাসিক রিবড নিট পাঞ্জাবি", price: 1290, oldPrice: 1610, sku: "KKA-PJ-104", sold: 184, stars: "★★★★★", rating: "৪.৯", reviews: 128 },
  { id: 2, name: "Comfort Fit Knit Kurti", nameBn: "কমফোর্ট ফিট নিট কুর্তি", price: 990, oldPrice: 1250, sku: "KKA-KU-201", sold: 96, stars: "★★★★★", rating: "৪.৮", reviews: 74 },
  { id: 3, name: "Everyday Knit Set", nameBn: "এভরিডে নিট সেট", price: 1450, oldPrice: 1800, sku: "KKA-SET-305", sold: 211, stars: "★★★★☆", rating: "৪.৬", reviews: 63 },
  { id: 4, name: "Winter Knit Abaya", nameBn: "উইন্টার নিট আবায়া", price: 1850, oldPrice: 2300, sku: "KKA-AB-410", sold: 152, stars: "★★★★★", rating: "৪.৯", reviews: 91 },
  { id: 5, name: "Soft Touch Knit Kurti", nameBn: "সফট টাচ নিট কুর্তি", price: 850, oldPrice: 1050, sku: "KKA-KU-207", sold: 67, stars: "★★★★☆", rating: "৪.৫", reviews: 41 },
  { id: 6, name: "Formal Knit Panjabi", nameBn: "ফরমাল নিট পাঞ্জাবি", price: 1590, oldPrice: 1990, sku: "KKA-PJ-112", sold: 58, stars: "★★★★★", rating: "৪.৯", reviews: 36 },
  { id: 7, name: "Two-Piece Knit Coord Set", nameBn: "টু-পিস নিট কো-অর্ড সেট", price: 1690, oldPrice: 2100, sku: "KKA-SET-318", sold: 103, stars: "★★★★★", rating: "৪.৮", reviews: 52 },
  { id: 8, name: "Premium Winter Abaya", nameBn: "প্রিমিয়াম উইন্টার আবায়া", price: 2150, oldPrice: 2650, sku: "KKA-AB-422", sold: 77, stars: "★★★★★", rating: "৪.৯", reviews: 49 }
];

function kkaGetProductFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'), 10);
  return KKA_PRODUCTS.find(p => p.id === id) || KKA_PRODUCTS[0];
}