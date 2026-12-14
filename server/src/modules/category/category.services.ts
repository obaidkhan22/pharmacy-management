import { prisma } from "../../config/prisma";

interface Category {
  name: string;
  description: string;
  isActive: boolean;
}
export const createCategory = async (categoryData: Category) => {
  try {
    const category = await prisma.category.create({ data: categoryData });
    return category;
  } catch (error) {
    throw error;
  }
};
