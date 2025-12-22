export default interface Product{
  id: number;
  title: string;
  price: number;
  avatar: string;
  inStock: boolean;
  sale: boolean;
}

export const products: Product[] = [
  {id: 1, avatar: "https://prod-cdn.prod.asbis.io/s3size/el:t/rt:fill/plain/s3://cms/product/96/7f/967fd5b0b3f91e0c7f61e79d7b6c0499/250528160040098886.webp",  title: "MacBook Air M2", price: 999, inStock: true, sale: false},
  {id: 2, avatar: "https://toppng.com/uploads/preview/hd-apple-iphone-15-plus-blue-front-and-back-view-png-image-11695041100rehlukffig.png", title: "Iphone 15", price: 899, inStock: true, sale: true},
  {id: 3, avatar: "https://png.pngtree.com/png-vector/20231104/ourmid/pngtree-apple-airpods-pro-png-image_10477533.png", title: "AirPods Pro", price: 249, inStock: false, sale: false},
  {id: 4, avatar: "https://www.vhv.rs/dpng/d/459-4597581_ipad-pro-12-9-hd-png-download.png", title: "Ipad", price: 499, inStock: true, sale: true},
]