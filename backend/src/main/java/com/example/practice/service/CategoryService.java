package com.example.practice.service;


import java.util.List;

import org.springframework.stereotype.Service;

import com.example.practice.dto.CategoryRequest;
import com.example.practice.dto.CategoryResponse;
import com.example.practice.entity.Category;
import com.example.practice.repository.CategoryRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;

    // ADD CATEGORY
    public CategoryResponse addCategory(CategoryRequest request) {

        Category category = Category.builder()
                .name(request.getName())
                .build();

        Category savedCategory = categoryRepository.save(category);

        return mapToResponse(savedCategory);
    }

    // GET ALL CATEGORIES
    public List<CategoryResponse> getAllCategories() {

        return categoryRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // ENTITY → RESPONSE DTO
    private CategoryResponse mapToResponse(Category category) {

        return CategoryResponse.builder()
                .id(category.getId())
                .name(category.getName())
                .build();
    }
}