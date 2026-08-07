import { PRODUCTS, type Product } from "@/lib/products";

function getProducts(ids: number[]): Product[] {
  return ids.map((id) => {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) {
      throw new Error(`Product with id ${id} not found in PRODUCTS`);
    }
    return product;
  });
}

export const TermBook: Product[] = getProducts([
  1000, 1001, 1012, 1018, 1025, 1031, 1046, 1051, 1036, 1038, 1042, 1044,
]);

export const PreKG: Product[] = getProducts([
  1002, 1003, 1004, 1005, 1006, 1007, 1008,
]);

export const EnglishWriting: Product[] = getProducts([
  1050, 1059, 1057, 1058, 1060, 1061, 1062, 1063, 1064, 1065, 1066,
]);

export const TamilBooks: Product[] = getProducts([
  1011, 1009, 1010, 1052, 1053, 1054, 1055, 1056,
]);

export const TamilWriting: Product[] = getProducts([
  1069, 1070, 1067, 1068, 1071, 1072, 1073, 1074, 1075,
]);

export const GK: Product[] = getProducts([1112, 1113, 1114, 1115, 1116]);

export const Hindi: Product[] = getProducts([
  1097, 1098, 1099, 1100, 1101, 1102, 1103, 1104,
]);

export const HindiWriting: Product[] = getProducts([
  1105, 1106, 1107, 1108, 1109, 1110, 1111,
]);

export const ComputerScience: Product[] = getProducts([
  1076, 1077, 1078, 1079, 1080, 1081, 1082,
]);

export const Drawing: Product[] = getProducts([
  1085, 1086, 1087, 1088, 1089, 1090, 1091, 1092, 1093, 1094, 1095, 1096,
]);

export const NewArrivals: Product[] = getProducts([1000, 1001]);

export const BestSellers: Product[] = getProducts([
  1012, 1018, 1025, 1031, 1003,
]);

export const OtherBooks: Product[] = getProducts([1084, 1083, 1118, 1119, 1117, 1120]);

export const Registers: Product[] = getProducts([
  601, 602, 603, 604, 605, 606, 607, 608, 609, 610, 611, 612, 613, 614, 615,
  616, 617, 618, 619, 620, 621,
]);

export const CATEGORY_PRODUCTS: Record<string, Product[]> = {
  "prekg-books": PreKG,
  "lkg-ukg-term-books": TermBook,
  "english-writing": EnglishWriting,
  "tamil-series": TamilBooks,
  "tamil-writing": TamilWriting,
  "general-knowledge": GK,
  hindi: Hindi,
  "hindi-writing": HindiWriting,
  "computer-science": ComputerScience,
  drawing: Drawing,
  "other-books": OtherBooks,
  registers: Registers,
};
