// categoryService.js - add your own category (FR6)
import { categoryRepository } from '../repositories/categoryRepository';

export async function addCategory(uid, name, existing) {
  const clean = name.trim();
  if (!clean) throw new Error('Please enter a category name.');
  const taken = existing.some((c) => c.name.toLowerCase() === clean.toLowerCase());
  if (taken) throw new Error('You already have a category with that name.');
  await categoryRepository.add(uid, clean);
}
